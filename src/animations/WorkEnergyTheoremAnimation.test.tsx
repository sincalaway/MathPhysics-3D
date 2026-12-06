import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import WorkEnergyTheoremAnimation from './WorkEnergyTheoremAnimation';
import { workEnergyTheoremState } from '../lib/physics';
import type { AnimationProps } from './types';

const baseProps: AnimationProps = { params: {}, progress: 1, quality: 'medium' };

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

  it('负功不产生虚假的负动能，并在停止边界显示零速度', () => {
    const state = workEnergyTheoremState(2, 2, -10, 4, 1);
    expect(state.displacement).toBeCloseTo(0.4);
    expect(state.work).toBeCloseTo(-4);
    expect(state.kineticEnergy).toBe(0);
    expect(state.speed).toBe(0);
    const { container } = render(<WorkEnergyTheoremAnimation {...baseProps} params={{ massKg: 2, initialSpeed: 2, netForceN: -10, displacementM: 4 }} progress={1} />);
    expect(screen.getByRole('img', { name: /当前实际位移 0\.40 米（请求位移 4\.00 米），净功 -4\.00 焦耳.*当前动能 0\.00 焦耳，末动能 0\.00 焦耳，速度 0\.00 米每秒.*停止后不模拟反向运动/ })).toBeInTheDocument();
    expect(container.querySelector('[data-force-direction="left"]')).toBeInTheDocument();
    expect(container.querySelector('.energy-work-negative-bar')).toBeInTheDocument();
    expect(container.textContent).toContain('负功会减少动能');
  });

  it('正力向右、零力不绘制方向箭头，功柱和读数保持可见', () => {
    const { container, rerender } = render(<WorkEnergyTheoremAnimation {...baseProps} params={{ netForceN: 6, initialSpeed: 2, displacementM: 4, massKg: 2 }} progress={1} />);
    expect(container.querySelector('[data-force-direction="right"]')).toBeInTheDocument();
    expect(container.querySelector('.energy-kinetic-bar')).toBeInTheDocument();
    rerender(<WorkEnergyTheoremAnimation {...baseProps} params={{ netForceN: 0, initialSpeed: 2, displacementM: 4, massKg: 2 }} progress={1} />);
    expect(container.querySelector('[data-force-direction="none"]')).toBeInTheDocument();
    expect(container.querySelector('line[stroke="#edc879"]')).not.toBeInTheDocument();
    expect(screen.getByTestId('work-energy-readouts')).toHaveTextContent('0.00 J');
  });

  it('窄屏阶段可用左右键真实改变 scrollLeft', () => {
    const { container } = render(<WorkEnergyTheoremAnimation {...baseProps} />);
    const region = container.querySelector('[role="region"]') as HTMLDivElement;
    Object.defineProperty(region, 'clientWidth', { configurable: true, value: 300 });
    Object.defineProperty(region, 'scrollWidth', { configurable: true, value: 700 });
    region.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    expect(region.scrollLeft).toBe(80);
    region.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true }));
    expect(region.scrollLeft).toBe(0);
  });

  it('参数和进度边界非法时抛错', () => {
    expect(() => workEnergyTheoremState(0, 1, 1, 1, 0)).toThrow(RangeError);
    expect(() => workEnergyTheoremState(1, 1, 1, 1, 1.1)).toThrow(RangeError);
  });
});
