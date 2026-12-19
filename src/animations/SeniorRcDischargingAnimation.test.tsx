import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Animation from './SeniorRcDischargingAnimation';
import type { AnimationProps } from './types';
import '../styles.css';

const base: AnimationProps = { params: { resistanceOhm: 1000, capacitanceF: 0.001, initialVoltageV: 10 }, progress: 0, quality: 'medium' };
const line = (testId: string) => screen.getByTestId(testId);

describe('高级物理：RC 电容放电', () => {
  it('t=0 显示初始电荷、初始储能和沿放电方向为正的电流', () => {
    render(<Animation {...base} progress={0} />);
    expect(screen.getByTestId('senior-rc-discharging-2d')).toBeInTheDocument();
    expect(screen.getByTestId('rc-discharge-time')).toHaveTextContent('0 s = 0τ');
    expect(screen.getByTestId('rc-discharge-charge')).toHaveTextContent('10.000 mC');
    expect(screen.getByTestId('rc-discharge-capacitor-voltage')).toHaveTextContent('10.000 V');
    expect(screen.getByTestId('rc-discharge-current')).toHaveTextContent('10.000 mA');
    expect(screen.getByTestId('rc-discharge-stored-energy')).toHaveTextContent('50.000 mJ');
    expect(screen.getByTestId('rc-discharge-dissipated-energy')).toHaveTextContent('0 mJ');
    expect(screen.getByTestId('rc-discharge-resistor-power')).toHaveTextContent('100.000 mW');
  });

  it('显示没有电源的单 R、单 C 闭合回路，且放电箭头从正极指向电阻', () => {
    render(<Animation {...base} progress={0} />);
    const stage = screen.getByTestId('senior-rc-discharging-2d');
    expect(stage.querySelectorAll('[data-testid^="rc-discharge-wire-"]').length).toBe(6);
    expect(line('rc-discharge-current-arrow')).toHaveAttribute('marker-end', 'url(#rc-discharge-arrow)');
    expect(line('rc-discharge-current-arrow')).toHaveAttribute('x1', '250');
    expect(line('rc-discharge-current-arrow')).toHaveAttribute('x2', '150');
    expect(stage).toHaveTextContent('无电源；+→R→− 为正放电电流');
    expect(stage.querySelector('[data-testid*="source"]')).toBeNull();
    expect(stage.querySelector('[data-testid="rc-discharge-capacitor-upper-plate"]')).toBeInTheDocument();
    expect(stage.querySelector('[data-testid="rc-discharge-capacitor-lower-plate"]')).toBeInTheDocument();
  });

  it('progress=0.2 映射为 1τ，并同时满足电压、电流与能量平衡', () => {
    render(<Animation {...base} progress={0.2} />);
    expect(screen.getByTestId('rc-discharge-time')).toHaveTextContent('1.000 s = 1.00τ');
    expect(screen.getByTestId('rc-discharge-capacitor-voltage')).toHaveTextContent('3.679 V');
    expect(screen.getByTestId('rc-discharge-current')).toHaveTextContent('3.679 mA');
    expect(screen.getByTestId('rc-discharge-charge')).toHaveTextContent('3.679 mC');
    expect(screen.getByTestId('rc-discharge-stored-energy')).toHaveTextContent('6.767 mJ');
    expect(screen.getByTestId('rc-discharge-dissipated-energy')).toHaveTextContent('43.233 mJ');
    expect(screen.getByTestId('rc-discharge-resistor-power')).toHaveTextContent('13.534 mW');
  });

  it('progress=1 保留 5τ 的非零尾项并明确未完全放电', () => {
    render(<Animation {...base} progress={1} />);
    expect(screen.getByTestId('rc-discharge-time')).toHaveTextContent('5.000 s = 5.00τ');
    expect(screen.getByTestId('rc-discharge-capacitor-voltage')).toHaveTextContent('0.067 V');
    expect(screen.getByTestId('rc-discharge-current')).toHaveTextContent('0.067 mA');
    expect(screen.getByTestId('rc-discharge-charge')).toHaveTextContent('0.067 mC');
    expect(screen.getByTestId('rc-discharge-stored-energy')).not.toHaveTextContent('0 mJ');
    expect(screen.getByTestId('rc-discharge-dissipated-energy')).toHaveTextContent('49.998 mJ');
    expect(screen.getByText(/5τ 时仍余约 0\.674%/)).toBeInTheDocument();
    expect(screen.getByRole('img')).toHaveAccessibleName(/时间 5.000 s = 5.00τ/);
    expect(line('rc-discharge-cursor-charge')).toHaveAttribute('x1', '735');
    expect(line('rc-discharge-cursor-energy')).toHaveAttribute('x1', '735');
  });

  it('改变 R、C、V₀ 会联动时间和读数，非有限参数回退且有限越界值钳制到边界', () => {
    const { rerender } = render(<Animation {...base} params={{ resistanceOhm: 2000, capacitanceF: 0.002, initialVoltageV: 12 }} progress={0.2} />);
    expect(screen.getByTestId('rc-discharge-time-constant')).toHaveTextContent('4.000 s');
    expect(screen.getByTestId('rc-discharge-time')).toHaveTextContent('4.000 s = 1.00τ');
    expect(screen.getByTestId('rc-discharge-capacitor-voltage')).toHaveTextContent('4.415 V');
    expect(screen.getByTestId('rc-discharge-current')).toHaveTextContent('2.207 mA');
    expect(Number(screen.getByTestId('senior-rc-discharging-2d').getAttribute('data-energy-balance-error-j'))).toBeCloseTo(0, 11);

    rerender(<Animation {...base} params={{ resistanceOhm: Number.NaN, capacitanceF: Number.POSITIVE_INFINITY, initialVoltageV: 0 }} progress={0.2} />);
    expect(screen.getByTestId('rc-discharge-time-constant')).toHaveTextContent('1.000 s');
    expect(screen.getByTestId('rc-discharge-capacitor-voltage')).toHaveTextContent('0.368 V');
  });
});
