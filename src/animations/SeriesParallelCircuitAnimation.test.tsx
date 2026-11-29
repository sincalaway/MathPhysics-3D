import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import SeriesParallelCircuitAnimation from './SeriesParallelCircuitAnimation';
import type { AnimationProps } from './types';

const baseProps: AnimationProps = { params: {}, progress: 1, quality: 'medium' };

describe('串并联电路专属 SVG 动画', () => {
  it('串联模式标示单一电流、两电阻电压降与总电流', () => {
    render(<SeriesParallelCircuitAnimation {...baseProps} params={{ connectionMode: 0, voltage: 6, resistance1: 20, resistance2: 30 }} />);
    expect(screen.getByRole('img', { name: /串联电路.*总电流 0\.12 安培.*电阻一电压 2\.40 伏、电流 0\.12 安培.*电阻二电压 3\.60 伏/ })).toBeInTheDocument();
    expect(screen.getByText('R₁=20 Ω · U₁=2.40 V')).toBeInTheDocument();
    expect(screen.getByText('R₂=30 Ω · U₂=3.60 V')).toBeInTheDocument();
    expect(screen.getByText('I=I₁=I₂')).toBeInTheDocument();
    expect(screen.getByTestId('series-parallel-readout')).toHaveTextContent('50.00 Ω');
    expect(screen.getByTestId('series-parallel-readout')).toHaveTextContent('0.12 A');
  });

  it('并联模式显示相同支路电压、分流关系和方向箭头', () => {
    render(<SeriesParallelCircuitAnimation {...baseProps} params={{ connectionMode: 1, voltage: 6, resistance1: 20, resistance2: 30 }} />);
    expect(screen.getByRole('img', { name: /并联电路.*总电流 0\.50 安培.*电阻一电压 6\.00 伏、电流 0\.30 安培.*电阻二电压 6\.00 伏、电流 0\.20 安培/ })).toBeInTheDocument();
    expect(screen.getByText('U₁=6.00 V')).toBeInTheDocument();
    expect(screen.getByText('U₂=6.00 V')).toBeInTheDocument();
    expect(screen.getByText('I₁')).toBeInTheDocument();
    expect(screen.getByText('I₂')).toBeInTheDocument();
    expect(screen.getByTestId('series-parallel-readout')).toHaveTextContent('12.00 Ω');
    expect(screen.getByTestId('series-parallel-readout')).toHaveTextContent('6.00 V / 0.30 A');
    expect(screen.getByTestId('series-parallel-readout')).toHaveTextContent('6.00 V / 0.20 A');
  });

  it('并联拓扑保持上下电源节点分离且仅由两只电阻桥接', () => {
    const { container } = render(<SeriesParallelCircuitAnimation {...baseProps} params={{ connectionMode: 1 }} />);
    const wire = container.querySelector<SVGPathElement>('.series-parallel-wire');
    const resistorPaths = container.querySelectorAll<SVGPathElement>('.series-parallel-resistor');

    expect(wire).not.toBeNull();
    expect(wire?.getAttribute('d')).toBe(
      'M 112 113 V 70 H 585 M 112 183 V 226 H 585 M 294 70 V 103 M 294 199 V 226 M 467 70 V 103 M 467 199 V 226',
    );
    expect(wire?.getAttribute('d')).not.toContain('M 585 70 V 226');
    expect(resistorPaths).toHaveLength(2);
    expect(Array.from(resistorPaths, (path) => path.getAttribute('d'))).toEqual([
      'M 294 103 l 0 10 l -10 8 l 20 12 l -20 12 l 20 12 l -20 12 l 20 12 l -10 8 l 0 10',
      'M 467 103 l 0 10 l -10 8 l 20 12 l -20 12 l 20 12 l -20 12 l 20 12 l -10 8 l 0 10',
    ]);
  });

  it('串联拓扑的导线端点准确接到两只电阻端点', () => {
    const { container } = render(<SeriesParallelCircuitAnimation {...baseProps} params={{ connectionMode: 0 }} />);
    const wire = container.querySelector<SVGPathElement>('.series-parallel-wire');

    expect(wire?.getAttribute('d')).toBe(
      'M 112 113 V 68 H 213 M 327 68 H 373 M 493 68 H 570 V 226 H 112 V 183',
    );
  });

  it('参数变化后同步更新 SVG 标签与全部读数', () => {
    const { rerender } = render(<SeriesParallelCircuitAnimation {...baseProps} params={{ connectionMode: 1, voltage: 6, resistance1: 20, resistance2: 30 }} />);
    rerender(<SeriesParallelCircuitAnimation {...baseProps} params={{ connectionMode: 1, voltage: 12, resistance1: 30, resistance2: 30 }} />);
    expect(screen.getByTestId('series-parallel-readout')).toHaveTextContent('15.00 Ω');
    expect(screen.getByTestId('series-parallel-readout')).toHaveTextContent('0.80 A');
    expect(screen.getByText('U₁=12.00 V')).toBeInTheDocument();
  });

  it('默认缺省参数仍渲染安全的串联示意', () => {
    render(<SeriesParallelCircuitAnimation {...baseProps} />);
    expect(screen.getByRole('img', { name: /串联电路/ })).toBeInTheDocument();
  });
});
