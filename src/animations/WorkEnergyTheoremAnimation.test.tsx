import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import WorkEnergyTheoremAnimation from './WorkEnergyTheoremAnimation';
import { workEnergyTheoremState } from '../lib/physics';
import type { AnimationProps } from './types';

const baseProps: AnimationProps = { params: {}, progress: 1, quality: 'medium' };

function chartNumber(element: Element, attribute: string): number {
  return Number(element.getAttribute(attribute));
}

describe('功—能定理动画与模型', () => {
  it('正功增加动能且满足 W=K-Ki', () => {
    const state = workEnergyTheoremState(2, 2, 6, 4, 1);
    expect(state.initialKineticEnergy).toBe(4);
    expect(state.work).toBe(24);
    expect(state.kineticEnergy).toBe(28);
    expect(state.speed).toBeCloseTo(Math.sqrt(28));
    render(<WorkEnergyTheoremAnimation {...baseProps} params={{ massKg: 2, initialSpeed: 2, netForceN: 6, displacementM: 4 }} progress={1} />);
    expect(screen.getByRole('img', { name: /净功 \+24\.00 焦耳.*当前动能 28\.00 焦耳/ })).toBeInTheDocument();
    expect(screen.getByTestId('work-energy-readouts')).toHaveTextContent('Wₙₑₜ=K−Kᵢ+24.00 J');
  });

  it('负功柱及其数值在停止边界内完整显示且互不重叠', () => {
    const { container } = render(<WorkEnergyTheoremAnimation {...baseProps} params={{ massKg: 2, initialSpeed: 2, netForceN: -10, displacementM: 4 }} progress={1} />);
    const negativeBar = container.querySelector('.energy-work-negative-bar')!;
    const workValue = screen.getByTestId('energy-work-value');
    const categoryLabel = screen.getByTestId('energy-work-category');
    const axisY = chartNumber(screen.getByTestId('energy-zero-axis'), 'y1');
    const barBottom = chartNumber(negativeBar, 'y') + chartNumber(negativeBar, 'height');
    const valueY = chartNumber(workValue, 'y');
    const categoryY = chartNumber(categoryLabel, 'y');
    expect(negativeBar).toBeInTheDocument();
    expect(axisY).toBe(220);
    expect(barBottom).toBeLessThan(370);
    expect(valueY).toBeLessThan(categoryY - 10);
    expect(categoryY).toBeLessThan(370);
  });

  it('零位移只标原点，出现运动后将端点标签放在下一行', () => {
    const props = { ...baseProps, params: { massKg: 2, initialSpeed: 2, netForceN: 6, displacementM: 4 } };
    const { rerender } = render(<WorkEnergyTheoremAnimation {...props} progress={0} />);
    expect(screen.getByText('x=0')).toBeInTheDocument();
    expect(screen.queryByTestId('work-energy-endpoint-label')).not.toBeInTheDocument();

    rerender(<WorkEnergyTheoremAnimation {...props} progress={0.5} />);
    expect(screen.getByTestId('work-energy-endpoint-label')).toHaveAttribute('y', '239');
    expect(screen.getByTestId('work-energy-endpoint-label')).toHaveTextContent('x=2.00 m');

    rerender(<WorkEnergyTheoremAnimation {...baseProps} params={{ massKg: 2, initialSpeed: 0, netForceN: -10, displacementM: 4 }} progress={1} />);
    expect(screen.queryByTestId('work-energy-endpoint-label')).not.toBeInTheDocument();
  });

  it('同一组件实例随质量、初速度、合力、总位移及位移进度更新', () => {
    const { container, rerender } = render(<WorkEnergyTheoremAnimation {...baseProps} params={{ massKg: 2, initialSpeed: 2, netForceN: 6, displacementM: 4 }} progress={0.5} />);
    let stage = container.querySelector('[role="region"]')!;
    expect(stage).toHaveAttribute('data-requested-displacement', '2.00');
    expect(stage).toHaveAttribute('data-actual-displacement', '2.00');
    expect(stage).toHaveAttribute('data-work-j', '12.00');
    expect(stage).toHaveAttribute('data-kinetic-energy-j', '16.00');
    expect(stage).toHaveAttribute('data-speed-ms', '4.00');
    expect(screen.getByRole('img', { name: /初动能 4\.00 焦耳.*当前动能 16\.00 焦耳/ })).toBeInTheDocument();

    rerender(<WorkEnergyTheoremAnimation {...baseProps} params={{ massKg: 4, initialSpeed: 2, netForceN: 6, displacementM: 4 }} progress={0.5} />);
    stage = container.querySelector('[role="region"]')!;
    expect(stage).toHaveAttribute('data-kinetic-energy-j', '20.00');
    expect(stage).toHaveAttribute('data-speed-ms', Math.sqrt(10).toFixed(2));

    rerender(<WorkEnergyTheoremAnimation {...baseProps} params={{ massKg: 4, initialSpeed: 3, netForceN: -10, displacementM: 4 }} progress={0.25} />);
    stage = container.querySelector('[role="region"]')!;
    expect(stage).toHaveAttribute('data-requested-displacement', '1.00');
    expect(stage).toHaveAttribute('data-actual-displacement', '1.00');
    expect(stage).toHaveAttribute('data-work-j', '-10.00');
    expect(stage).toHaveAttribute('data-kinetic-energy-j', '8.00');
    expect(stage).toHaveAttribute('data-speed-ms', '2.00');
    expect(stage).toHaveAttribute('data-stopped', 'false');

    rerender(<WorkEnergyTheoremAnimation {...baseProps} params={{ massKg: 4, initialSpeed: 3, netForceN: -10, displacementM: 4 }} progress={0.45} />);
    stage = container.querySelector('[role="region"]')!;
    expect(stage).toHaveAttribute('data-actual-displacement', '1.80');
    expect(stage).toHaveAttribute('data-work-j', '-18.00');
    expect(stage).toHaveAttribute('data-kinetic-energy-j', '0.00');
    expect(stage).toHaveAttribute('data-speed-ms', '0.00');
    expect(stage).toHaveAttribute('data-stopped', 'true');
    expect(screen.getByRole('img', { name: /当前实际位移 1\.80 米.*净功 -18\.00 焦耳.*当前动能 0\.00 焦耳.*停止后不模拟反向运动/ })).toBeInTheDocument();

    rerender(<WorkEnergyTheoremAnimation {...baseProps} params={{ massKg: 4, initialSpeed: 3, netForceN: -10, displacementM: 10 }} progress={0.75} />);
    stage = container.querySelector('[role="region"]')!;
    expect(stage).toHaveAttribute('data-requested-displacement', '7.50');
    expect(stage).toHaveAttribute('data-actual-displacement', '1.80');
    expect(stage).toHaveAttribute('data-work-j', '-18.00');
    expect(screen.getByTestId('work-energy-readouts')).toHaveTextContent('速度 v0.00 m/s');

    rerender(<WorkEnergyTheoremAnimation {...baseProps} params={{ massKg: 4, initialSpeed: 0, netForceN: -10, displacementM: 10 }} progress={0.5} />);
    stage = container.querySelector('[role="region"]')!;
    expect(stage).toHaveAttribute('data-requested-displacement', '5.00');
    expect(stage).toHaveAttribute('data-actual-displacement', '0.00');
    expect(stage).toHaveAttribute('data-work-j', '0.00');
    expect(stage).toHaveAttribute('data-kinetic-energy-j', '0.00');
    expect(stage).toHaveAttribute('data-speed-ms', '0.00');
    expect(stage).toHaveAttribute('data-stopped', 'true');

    rerender(<WorkEnergyTheoremAnimation {...baseProps} params={{ massKg: 4, initialSpeed: 0, netForceN: 6, displacementM: 10 }} progress={0.5} />);
    stage = container.querySelector('[role="region"]')!;
    expect(stage).toHaveAttribute('data-requested-displacement', '5.00');
    expect(stage).toHaveAttribute('data-actual-displacement', '5.00');
    expect(stage).toHaveAttribute('data-work-j', '30.00');
    expect(stage).toHaveAttribute('data-kinetic-energy-j', '30.00');
    expect(stage).toHaveAttribute('data-speed-ms', Math.sqrt(15).toFixed(2));
    expect(stage).toHaveAttribute('data-stopped', 'false');
  });

  it('零力不绘制方向箭头，正功柱和读数保持可见', () => {
    const { container, rerender } = render(<WorkEnergyTheoremAnimation {...baseProps} params={{ netForceN: 6, initialSpeed: 2, displacementM: 4, massKg: 2 }} progress={1} />);
    expect(container.querySelector('[data-force-direction="right"]')).toBeInTheDocument();
    expect(container.querySelector('.energy-kinetic-bar')).toBeInTheDocument();
    rerender(<WorkEnergyTheoremAnimation {...baseProps} params={{ netForceN: 0, initialSpeed: 2, displacementM: 4, massKg: 2 }} progress={1} />);
    expect(container.querySelector('[data-force-direction="none"]')).toBeInTheDocument();
    expect(container.querySelector('line[stroke="#edc879"]')).not.toBeInTheDocument();
    expect(screen.getByTestId('work-energy-readouts')).toHaveTextContent('0.00 J');
  });

  it('参数和进度边界非法时抛错', () => {
    expect(() => workEnergyTheoremState(0, 1, 1, 1, 0)).toThrow(RangeError);
    expect(() => workEnergyTheoremState(1, 1, 1, 1, 1.1)).toThrow(RangeError);
  });
});
