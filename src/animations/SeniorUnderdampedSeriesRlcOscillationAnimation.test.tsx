import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Animation from './SeniorUnderdampedSeriesRlcOscillationAnimation';
import type { AnimationProps } from './types';
import '../styles.css';

const base: AnimationProps = { params: { inductanceH: 0.01, capacitanceF: 0.0001, resistanceOhm: 2, initialChargeC: 0.005 }, progress: 0, quality: 'medium' };
const line = (testId: string) => screen.getByTestId(testId);

describe('高级物理：欠阻尼串联 RLC 自由振荡动画', () => {
  it('初态电容带电、电流为零且储能等于初始能量', () => {
    render(<Animation {...base} />);
    expect(screen.getByTestId('senior-underdamped-series-rlc-oscillation-2d')).toHaveAccessibleName(/欠阻尼串联 RLC 自由振荡图/);
    expect(screen.getByTestId('rlc-time').parentElement?.parentElement).not.toHaveAttribute('aria-live');
    expect(screen.getByRole('img')).toHaveAccessibleName(/模型时间 0 秒.*电荷 5\.000 mC，电流 0 A.*电容能量 0\.125000 J，电感能量 0 J，电阻累计耗散 0 J/);
    expect(line('senior-underdamped-series-rlc-oscillation-2d')).toHaveAttribute('data-time-s', '0.000000000');
    expect(line('senior-underdamped-series-rlc-oscillation-2d')).toHaveAttribute('data-period-s', '0.006314839');
    expect(line('rlc-time')).toHaveTextContent('0 s / 0.006315 s');
    expect(line('rlc-charge')).toHaveTextContent('5.000 mC');
    expect(line('rlc-current')).toHaveTextContent('0 A');
    expect(line('rlc-capacitor-energy')).toHaveTextContent('0.125000 J');
    expect(line('rlc-inductor-energy')).toHaveTextContent('0 J');
    expect(line('rlc-dissipated-energy')).toHaveTextContent('0 J');
  });

  it('首个四分之一阻尼周期电荷仍为正、电流为负且能量已耗散', () => {
    render(<Animation {...base} progress={0.05} />);
    expect(line('rlc-time')).toHaveTextContent('0.001579 s / 0.006315 s');
    expect(line('rlc-charge')).toHaveTextContent('0.429 mC');
    expect(line('rlc-current')).toHaveTextContent('−4.291 A');
    expect(line('rlc-capacitor-energy')).toHaveTextContent('0.000921 J');
    expect(line('rlc-inductor-energy')).toHaveTextContent('0.092077 J');
    expect(line('rlc-dissipated-energy')).toHaveTextContent('0.032003 J');
    expect(line('senior-underdamped-series-rlc-oscillation-2d')).toHaveAttribute('data-energy-balance-error-j', '0.000000000000');
    expect(screen.getByRole('img')).toHaveAccessibleName(/电流 −4\.291 A.*电阻累计耗散 0\.032003 J/);
  });

  it('完成五个阻尼周期后存储能下降、累计耗散增加但有限时间仍有尾项', () => {
    const { rerender } = render(<Animation {...base} progress={0.1} />);
    expect(line('rlc-charge')).toHaveTextContent('−3.646 mC');
    expect(line('rlc-current')).toHaveTextContent('0 A');
    expect(line('rlc-dissipated-energy')).toHaveTextContent('0.058525 J');
    rerender(<Animation {...base} progress={1} />);
    expect(line('rlc-time')).toHaveTextContent('0.031574 s / 0.006315 s');
    const stage = line('senior-underdamped-series-rlc-oscillation-2d');
    expect(Number(stage.getAttribute('data-stored-energy-j'))).toBeGreaterThan(0);
    expect(Number(stage.getAttribute('data-stored-energy-j'))).toBeLessThan(0.001);
    expect(Number(stage.getAttribute('data-capacitor-energy-j'))).toBeGreaterThan(0);
    expect(Number(stage.getAttribute('data-dissipated-energy-j'))).toBeLessThan(0.125);
    expect(Number(stage.getAttribute('data-dissipated-energy-j'))).toBeGreaterThan(0.12);
    expect(Number(line('rlc-dissipated-energy').textContent?.replace(' J', ''))).toBeLessThan(0.125);
  });

  it('波形和能量曲线随进度移动，显示累计热量而不误称瞬时功率', () => {
    render(<Animation {...base} progress={0.5} />);
    expect(line('rlc-charge-curve').getAttribute('d')).toContain('L');
    expect(line('rlc-current-curve').getAttribute('d')).toContain('L');
    expect(line('rlc-capacitor-energy-curve').getAttribute('d')).toContain('L');
    expect(line('rlc-inductor-energy-curve').getAttribute('d')).toContain('L');
    expect(line('rlc-dissipated-energy-curve').getAttribute('d')).toContain('L');
    expect(line('rlc-wave-cursor')).toHaveAttribute('x1', '490');
    expect(line('rlc-energy-cursor')).toHaveAttribute('x1', '490');
    expect(document.querySelector('.senior-underdamped-rlc-note')?.textContent).toContain('为累计耗散，不是瞬时功率');
  });

  it('缺失参数与越界进度使用安全默认值和夹取后的演示区间', () => {
    const { rerender } = render(<Animation {...base} params={{}} progress={-0.1} />);
    expect(line('rlc-time')).toHaveTextContent('0 s / 0.006315 s');
    rerender(<Animation {...base} params={{}} progress={1.1} />);
    expect(line('rlc-time')).toHaveTextContent('0.031574 s / 0.006315 s');
    expect(line('rlc-dissipated-energy')).toHaveTextContent('0.124774 J');
  });
});
