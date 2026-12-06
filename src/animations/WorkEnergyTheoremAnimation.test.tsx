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
    expect(state.work).toBe(-40);
    expect(state.kineticEnergy).toBe(0);
    expect(state.speed).toBe(0);
    const { container } = render(<WorkEnergyTheoremAnimation {...baseProps} params={{ massKg: 2, initialSpeed: 2, netForceN: -10, displacementM: 4 }} progress={1} />);
    expect(screen.getByRole('img', { name: /当前位移 4\.00 米，净功 -40\.00 焦耳.*当前动能 0\.00 焦耳，末动能 0\.00 焦耳，速度 0\.00 米每秒/ })).toBeInTheDocument();
    expect(container.textContent).toContain('负功会减少动能');
  });

  it('参数和进度边界非法时抛错', () => {
    expect(() => workEnergyTheoremState(0, 1, 1, 1, 0)).toThrow(RangeError);
    expect(() => workEnergyTheoremState(1, 1, 1, 1, 1.1)).toThrow(RangeError);
  });
});
