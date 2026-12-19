import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import Animation from './SeniorIdealLcOscillationAnimation';
import type { AnimationProps } from './types';
import '../styles.css';

const base: AnimationProps = { params: { inductanceH: 2, capacitanceF: 0.005, initialChargeC: 0.02 }, progress: 0, quality: 'medium' };
const line = (testId: string) => screen.getByTestId(testId);

describe('高级物理：理想 LC 振荡动画', () => {
  it('初始时上极板带正电、电流为零且电容能量最大', () => {
    render(<Animation {...base} progress={0} />);
    expect(screen.getByTestId('senior-ideal-lc-oscillation-2d')).toHaveAccessibleName(/一个周期的电荷、电流与能量振荡/);
    expect(screen.getByTestId('lc-time').parentElement?.parentElement).not.toHaveAttribute('aria-live');
    expect(screen.getByRole('img')).toHaveAccessibleName(/时间 0 s \/ 0\.628 s.*电荷 20\.000 mC，电流 0 A.*电容能量 0\.040 J，电感能量 0 J/);
    expect(screen.getByTestId('lc-time')).toHaveTextContent('0 s / 0.628 s');
    expect(screen.getByTestId('lc-charge')).toHaveTextContent('20.000 mC');
    expect(screen.getByTestId('lc-current')).toHaveTextContent('0 A');
    expect(screen.getByTestId('lc-capacitor-energy')).toHaveTextContent('0.040 J（100.0%）');
    expect(screen.getByTestId('lc-inductor-energy')).toHaveTextContent('0 J（0%）');
    expect(screen.getByTestId('lc-top-plate-sign')).toHaveTextContent('+');
    expect(screen.getByTestId('lc-bottom-plate-sign')).toHaveTextContent('−');
    expect(line('lc-charge-fill')).toHaveAttribute('opacity', '0.48');
    expect(screen.queryByTestId('lc-current-arrow')).not.toBeInTheDocument();
  });

  it('四分之一周期电流为负，表示其与“流入正极板”参考方向相反', () => {
    render(<Animation {...base} progress={0.25} />);
    expect(screen.getByTestId('lc-time')).toHaveTextContent('0.157 s / 0.628 s');
    expect(screen.getByTestId('lc-phase')).toHaveTextContent('0.50π');
    expect(screen.getByTestId('lc-charge')).toHaveTextContent('0 mC');
    expect(screen.getByTestId('lc-current')).toHaveTextContent('−0.200 A');
    expect(screen.getByTestId('lc-capacitor-energy')).toHaveTextContent('0 J（0%）');
    expect(screen.getByTestId('lc-inductor-energy')).toHaveTextContent('0.040 J（100.0%）');
    expect(screen.getByTestId('lc-top-plate-sign')).toHaveTextContent('0');
    expect(screen.getByTestId('lc-bottom-plate-sign')).toHaveTextContent('0');
    expect(line('lc-charge-fill')).toHaveAttribute('opacity', '0');
    expect(line('lc-current-arrow')).toHaveAttribute('x1', '335');
    expect(line('lc-current-arrow')).toHaveAttribute('x2', '485');
    expect(screen.getByRole('img')).toHaveAccessibleName(/相位 0\.50π.*电流 −0\.200 A.*电容能量 0 J，电感能量 0\.040 J/);
  });

  it('半周期后电荷极性反转而电容储能仍为正', () => {
    render(<Animation {...base} progress={0.5} />);
    expect(screen.getByTestId('lc-charge')).toHaveTextContent('−20.000 mC');
    expect(screen.getByTestId('lc-current')).toHaveTextContent('0 A');
    expect(screen.getByTestId('lc-top-plate-sign')).toHaveTextContent('−');
    expect(screen.getByTestId('lc-bottom-plate-sign')).toHaveTextContent('+');
    expect(screen.getByTestId('lc-capacitor-energy')).toHaveTextContent('0.040 J（100.0%）');
    expect(screen.getByTestId('lc-inductor-energy')).toHaveTextContent('0 J（0%）');
    expect(screen.getByTestId('lc-energy-error')).toHaveTextContent('0 J');
  });

  it('四分之三周期瞬时电流转为正方向，完整周期回到初态', () => {
    const { rerender } = render(<Animation {...base} progress={0.75} />);
    expect(screen.getByTestId('lc-current')).toHaveTextContent('0.200 A');
    expect(line('lc-current-arrow')).toHaveAttribute('x1', '485');
    expect(line('lc-current-arrow')).toHaveAttribute('x2', '335');
    rerender(<Animation {...base} progress={1} />);
    expect(screen.getByTestId('lc-time')).toHaveTextContent('0.628 s / 0.628 s');
    expect(screen.getByTestId('lc-phase')).toHaveTextContent('2.00π');
    expect(screen.getByTestId('lc-charge')).toHaveTextContent('20.000 mC');
    expect(screen.getByTestId('lc-current')).toHaveTextContent('0 A');
    expect(screen.getByTestId('lc-total-energy')).toHaveTextContent('0.040 J');
  });

  it('LC 与初始电荷参数联动更新频率、周期、峰值电流和总能量', () => {
    render(<Animation {...base} params={{ inductanceH: 4, capacitanceF: 0.0025, initialChargeC: 0.04 }} progress={0.25} />);
    expect(screen.getByTestId('lc-time')).toHaveTextContent('0.157 s / 0.628 s');
    expect(screen.getByTestId('lc-charge')).toHaveTextContent('0 mC');
    expect(screen.getByTestId('lc-current')).toHaveTextContent('−0.400 A');
    expect(screen.getByTestId('lc-total-energy')).toHaveTextContent('0.320 J');
    expect(screen.getByTestId('lc-inductor-energy')).toHaveTextContent('0.320 J（100.0%）');
  });

  it('曲线与游标联动，标明坐标属于一个周期而非实际播放时钟', () => {
    render(<Animation {...base} progress={0.5} />);
    expect(line('lc-capacitor-energy-curve').getAttribute('d')).toContain('L');
    expect(line('lc-inductor-energy-curve').getAttribute('d')).toContain('L');
    expect(line('lc-energy-cursor')).toHaveAttribute('x1', '490');
    expect(screen.getByText(/进度 0–100% 映射模型时间 t=0–T/)).toBeInTheDocument();
    expect(screen.getByTestId('lc-energy-error')).toHaveTextContent('0 J');
  });

  it('缺失参数和越界进度采用安全默认或夹取到一个周期范围内', () => {
    const { rerender } = render(<Animation {...base} params={{}} progress={-0.1} />);
    expect(screen.getByTestId('lc-time')).toHaveTextContent('0 s / 0.628 s');
    rerender(<Animation {...base} params={{}} progress={1.1} />);
    expect(screen.getByTestId('lc-time')).toHaveTextContent('0.628 s / 0.628 s');
    expect(screen.getByTestId('lc-total-energy')).toHaveTextContent('0.040 J');
  });
});
