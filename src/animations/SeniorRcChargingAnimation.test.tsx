import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Animation from './SeniorRcChargingAnimation';
import type { AnimationProps } from './types';
import '../styles.css';

const base: AnimationProps = { params: { resistanceOhm: 1000, capacitanceF: 0.001, sourceVoltageV: 10 }, progress: 0, quality: 'medium' };

const line = (testId: string) => screen.getByTestId(testId);

describe('高级物理：RC 充电', () => {
  it('t=0 显示零电容电压、初始电流和电源全落在电阻上', () => {
    render(<Animation {...base} progress={0} />);
    expect(screen.getByTestId('senior-rc-charging-2d')).toBeInTheDocument();
    expect(screen.getByTestId('rc-time')).toHaveTextContent('0 s = 0τ');
    expect(screen.getByTestId('rc-capacitor-voltage')).toHaveTextContent('0 V');
    expect(screen.getByTestId('rc-charge')).toHaveTextContent('0 mC');
    expect(screen.getByTestId('rc-current')).toHaveTextContent('10.000 mA');
    expect(screen.getByTestId('rc-resistor-voltage')).toHaveTextContent('10.000 V');
  });

  it('图形拓扑是电源正端→电阻→电容上极板、下极板→电源负端的单一串联回路', () => {
    render(<Animation {...base} progress={0} />);
    const stage = screen.getByTestId('senior-rc-charging-2d');
    expect(stage.querySelectorAll('[data-testid^="rc-wire-"]').length).toBe(7);
    expect(line('rc-wire-top-left')).toHaveAttribute('x1', '120');
    expect(line('rc-wire-top-left')).toHaveAttribute('x2', '260');
    expect(line('rc-wire-top-right')).toHaveAttribute('x1', '440');
    expect(line('rc-wire-top-right')).toHaveAttribute('x2', '550');
    expect(line('rc-wire-bottom')).toHaveAttribute('x1', '120');
    expect(line('rc-wire-bottom')).toHaveAttribute('x2', '550');
    expect(stage.querySelector('[data-testid="rc-wire-bypass"]')).toBeNull();
    expect(stage.querySelector('[x1="640"], [x2="640"]')).toBeNull();
    expect(line('rc-current-arrow')).toHaveAttribute('marker-end', 'url(#rc-arrow)');
    expect(line('rc-current-arrow')).toHaveAttribute('x1', '160');
    expect(line('rc-current-arrow')).toHaveAttribute('x2', '240');
  });

  it('绿色充电填充严格位于两块电容极板之间', () => {
    render(<Animation {...base} progress={1} />);
    const fill = line('rc-charge-fill');
    const upper = line('rc-capacitor-upper-plate');
    const lower = line('rc-capacitor-lower-plate');
    const fillX = Number(fill.getAttribute('x'));
    const fillY = Number(fill.getAttribute('y'));
    const fillWidth = Number(fill.getAttribute('width'));
    const fillHeight = Number(fill.getAttribute('height'));
    expect(fillX).toBeGreaterThanOrEqual(515);
    expect(fillX + fillWidth).toBeLessThanOrEqual(585);
    expect(fillY).toBeGreaterThanOrEqual(Number(upper.getAttribute('y1')));
    expect(fillY + fillHeight).toBeLessThanOrEqual(Number(lower.getAttribute('y1')));
    expect(fill).toHaveAttribute('fill', '#70d8c0');
  });

  it('progress=0.2 映射为 1τ，且 Vc+Vr=ε', () => {
    render(<Animation {...base} progress={0.2} />);
    expect(screen.getByTestId('rc-time')).toHaveTextContent('1.000 s = 1.00τ');
    expect(screen.getByTestId('rc-capacitor-voltage')).toHaveTextContent('6.321 V');
    expect(screen.getByTestId('rc-resistor-voltage')).toHaveTextContent('3.679 V');
    expect(screen.getByTestId('rc-current')).toHaveTextContent('3.679 mA');
  });

  it('progress=1 显示 5τ 的约 99.326%，并明确不是完全充满', () => {
    render(<Animation {...base} progress={1} />);
    expect(screen.getByTestId('rc-time')).toHaveTextContent('5.000 s = 5.00τ');
    expect(screen.getByTestId('rc-capacitor-voltage')).toHaveTextContent('9.933 V');
    expect(screen.getByTestId('rc-resistor-voltage')).toHaveTextContent('0.067 V');
    expect(screen.getByText(/5τ 时约充至 99.326%/)).toBeInTheDocument();
    expect(screen.getByRole('img')).toHaveAccessibleName(/时间 5.000 s = 5.00τ/);
  });

  it('R/C 改变会联动 τ、时间与读数，参数缺失则用默认值', () => {
    render(<Animation {...base} params={{ resistanceOhm: 2000, capacitanceF: 0.002, sourceVoltageV: 12 }} progress={0.2} />);
    expect(screen.getByTestId('rc-time-constant')).toHaveTextContent('4.000 s');
    expect(screen.getByTestId('rc-time')).toHaveTextContent('4.000 s = 1.00τ');
    expect(screen.getByTestId('rc-capacitor-voltage')).toHaveTextContent('7.585 V');
    expect(screen.getByTestId('rc-current')).toHaveTextContent('2.207 mA');
  });
});
