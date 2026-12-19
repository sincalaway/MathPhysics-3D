import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Animation from './SeniorCriticalOverdampedSeriesRlcAnimation';
import type { AnimationProps } from './types';
import '../styles.css';

const base: AnimationProps = { params: { inductanceH: 0.01, capacitanceF: 0.0001, dampingRatio: 1, initialChargeC: 0.005 }, progress: 0, quality: 'medium' };
const line = (testId: string) => screen.getByTestId(testId);

describe('高级物理：临界与过阻尼串联 RLC 自由响应动画', () => {
  it('临界初态展示电容正电荷、零电流与对应初始能量', () => {
    render(<Animation {...base} />);
    expect(line('senior-critical-overdamped-series-rlc-response-2d')).toHaveAccessibleName(/临界与过阻尼串联 RLC 自由响应图/);
    expect(line('senior-critical-overdamped-series-rlc-response-2d')).toHaveAttribute('data-regime', 'critical');
    expect(line('senior-critical-overdamped-series-rlc-response-2d')).toHaveAttribute('data-time-s', '0.000000000');
    expect(line('senior-critical-overdamped-series-rlc-response-2d')).toHaveAttribute('data-resistance-ohm', '20.000000000');
    expect(line('critical-rlc-regime')).toHaveTextContent('临界阻尼');
    expect(line('critical-rlc-resistance')).toHaveTextContent('20.000 / 20.000 Ω');
    expect(line('critical-rlc-charge')).toHaveTextContent('5.000 mC');
    expect(line('critical-rlc-current')).toHaveTextContent('0 A');
    expect(line('critical-rlc-stored-energy')).toHaveTextContent('0.125000 J');
    expect(line('critical-rlc-dissipated-energy')).toHaveTextContent('0 J');
    expect(screen.getByRole('img')).toHaveAccessibleName(/临界阻尼，模型时间 0 秒/);
    expect(screen.getByText(/临界 ζ=1/)).toBeInTheDocument();
    expect(screen.getByText(/过阻尼 ζ>1/)).toBeInTheDocument();
  });

  it('临界响应在一个慢时间常数时按解析解变化且能量平衡', () => {
    render(<Animation {...base} progress={0.2} />);
    const stage = line('senior-critical-overdamped-series-rlc-response-2d');
    expect(stage).toHaveAttribute('data-time-s', '0.001000000');
    expect(line('critical-rlc-charge')).toHaveTextContent('3.679 mC');
    expect(line('critical-rlc-current')).toHaveTextContent('−1.839 A');
    expect(stage).toHaveAttribute('data-energy-balance-error-j', '0.000000000000');
    expect(stage).toHaveAttribute('data-power-balance-error-w', '0.000000000');
  });

  it('阻尼比超过一时切换为过阻尼并保持单调衰减，不跨过零', () => {
    const { rerender } = render(<Animation {...base} params={{ ...base.params, dampingRatio: 2 }} progress={0.2} />);
    const stage = line('senior-critical-overdamped-series-rlc-response-2d');
    expect(stage).toHaveAttribute('data-regime', 'overdamped');
    expect(line('critical-rlc-regime')).toHaveTextContent('过阻尼');
    expect(line('critical-rlc-resistance')).toHaveTextContent('40.000 / 20.000 Ω');
    expect(line('critical-rlc-time')).toHaveTextContent('0.003732 / 0.003732 s');
    expect(line('critical-rlc-charge')).toHaveTextContent('1.982 mC');
    expect(line('critical-rlc-current')).toHaveTextContent('−0.531 A');
    expect(screen.getByRole('img')).toHaveAccessibleName(/过阻尼，模型时间 0\.003732 秒/);
    const chargeAtSlowTau = Number(stage.getAttribute('data-charge-c'));
    rerender(<Animation {...base} params={{ ...base.params, dampingRatio: 2 }} progress={1} />);
    expect(Number(stage.getAttribute('data-charge-c'))).toBeGreaterThan(0);
    expect(Number(stage.getAttribute('data-charge-c'))).toBeLessThan(chargeAtSlowTau);
    expect(Number(stage.getAttribute('data-stored-energy-j'))).toBeGreaterThan(0);
    expect(Number(stage.getAttribute('data-dissipated-energy-j'))).toBeLessThan(0.125);
  });

  it('曲线随参数和进度更新，并将进度显示为物理时间而非振荡相位', () => {
    const { rerender } = render(<Animation {...base} progress={0.5} />);
    expect(line('critical-rlc-charge-curve').getAttribute('d')).toContain('L');
    expect(line('critical-rlc-current-curve').getAttribute('d')).toContain('L');
    expect(line('critical-rlc-capacitor-energy-curve').getAttribute('d')).toContain('L');
    expect(line('critical-rlc-inductor-energy-curve').getAttribute('d')).toContain('L');
    expect(line('critical-rlc-dissipated-energy-curve').getAttribute('d')).toContain('L');
    expect(line('critical-rlc-wave-cursor')).toHaveAttribute('x1', '490');
    expect(line('critical-rlc-energy-cursor')).toHaveAttribute('x1', '490');
    rerender(<Animation {...base} params={{ ...base.params, inductanceH: 0.02, capacitanceF: 0.00005, initialChargeC: 0.01 }} progress={0.5} />);
    expect(line('senior-critical-overdamped-series-rlc-response-2d')).toHaveAttribute('data-time-s', '0.002500000');
    expect(line('senior-critical-overdamped-series-rlc-response-2d')).toHaveAttribute('data-resistance-ohm', '40.000000000');
    expect(line('critical-rlc-stored-energy')).not.toHaveTextContent('0.015582 J');
  });

  it('有限五个慢时间常数后仍有正的电荷与储能尾项', () => {
    render(<Animation {...base} progress={1} />);
    const stage = line('senior-critical-overdamped-series-rlc-response-2d');
    expect(stage).toHaveAttribute('data-time-s', '0.005000000');
    expect(Number(stage.getAttribute('data-charge-c'))).toBeGreaterThan(0);
    expect(Number(stage.getAttribute('data-stored-energy-j'))).toBeGreaterThan(0);
    expect(Number(stage.getAttribute('data-dissipated-energy-j'))).toBeLessThan(0.125);
    expect(screen.getByText(/有限终点仍有非零尾项/)).toBeInTheDocument();
  });

  it('缺省参数与超出进度边界时使用安全值', () => {
    const { rerender } = render(<Animation {...base} params={{}} progress={-0.1} />);
    expect(line('senior-critical-overdamped-series-rlc-response-2d')).toHaveAttribute('data-regime', 'critical');
    expect(line('critical-rlc-time')).toHaveTextContent('0 / 0.001000 s');
    rerender(<Animation {...base} params={{}} progress={1.1} />);
    expect(line('critical-rlc-time')).toHaveTextContent('0.005000 / 0.001000 s');
  });
});
