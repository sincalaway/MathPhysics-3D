import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import MixedSeriesParallelCircuitAnimation from './MixedSeriesParallelCircuitAnimation';
import type { AnimationProps } from './types';

const baseProps: AnimationProps = { params: {}, progress: 1, quality: 'medium' };

describe('R₁+(R₂∥R₃) 混联电路专属 SVG 动画', () => {
  it('默认值显示等效电阻、分流电流与电压降关系', () => {
    render(<MixedSeriesParallelCircuitAnimation {...baseProps} params={{ voltage: 12, resistance1: 20, resistance2: 30, resistance3: 60 }} />);
    expect(screen.getByRole('img', { name: /R1 串联 R2 与 R3 并联.*并联等效电阻 20\.00 欧姆.*总等效电阻 40\.00 欧姆.*总电流和 R1 电流 0\.30 安培.*R2 支路电流 0\.20 安培.*R3 支路电流 0\.10 安培/ })).toBeInTheDocument();
    const readout = screen.getByTestId('mixed-series-parallel-readout');
    expect(readout).toHaveTextContent('20.00 Ω');
    expect(readout).toHaveTextContent('40.00 Ω');
    expect(readout).toHaveTextContent('6.00 V / 0.30 A');
    expect(readout).toHaveTextContent('6.00 V / 0.20 A');
    expect(readout).toHaveTextContent('6.00 V / 0.10 A');
    expect(screen.getByText(/分流节点：I=I₂\+I₃；串联回路：U=U₁\+U₂₃/)).toBeInTheDocument();
  });

  it('图中只把 R₂ 与 R₃ 作为并联元件并由 R₁ 串联供电', () => {
    const { container } = render(<MixedSeriesParallelCircuitAnimation {...baseProps} />);
    const wire = container.querySelector<SVGPathElement>('[data-testid="mixed-circuit-wire"]');
    expect(wire).not.toBeNull();
    expect(wire?.getAttribute('d')).toContain('M 430 68 V 106');
    expect(wire?.getAttribute('d')).toContain('M 545 68 V 106');
    expect(wire?.getAttribute('d')).toContain('M 430 210 V 230');
    expect(wire?.getAttribute('d')).toContain('M 545 210 V 230');
    expect(wire?.getAttribute('d')).not.toContain('M 610 68 V 230');
    expect(container.querySelectorAll('.series-parallel-resistor')).toHaveLength(3);
    expect(screen.getByText('＋ U₁ −')).toBeInTheDocument();
    expect(screen.getByText('＋ U₂ −')).toBeInTheDocument();
    expect(screen.getByText('＋ U₃ −')).toBeInTheDocument();
  });

  it('电压或支路电阻变化后同步更新计算结果', () => {
    const { rerender } = render(<MixedSeriesParallelCircuitAnimation {...baseProps} params={{ voltage: 12, resistance1: 20, resistance2: 30, resistance3: 60 }} />);
    rerender(<MixedSeriesParallelCircuitAnimation {...baseProps} params={{ voltage: 18, resistance1: 20, resistance2: 60, resistance3: 60 }} />);
    const readout = screen.getByTestId('mixed-series-parallel-readout');
    expect(readout).toHaveTextContent('30.00 Ω');
    expect(readout).toHaveTextContent('50.00 Ω');
    expect(readout).toHaveTextContent('0.36 A');
    expect(readout).toHaveTextContent('7.20 V / 0.36 A');
    expect(readout).toHaveTextContent('10.80 V / 0.18 A');
    expect(screen.getByRole('img', { name: /电源端电压 18\.0 伏.*R2 60 欧姆/ })).toBeInTheDocument();
  });
});
