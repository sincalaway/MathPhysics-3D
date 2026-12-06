import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import LinearForceWorkAnimation from './LinearForceWorkAnimation';
import { linearForceWorkState } from '../lib/physics';
import type { AnimationProps } from './types';
const base: AnimationProps = { params: {}, progress: 1, quality: 'medium' };
describe('线性变力做功模型与 SVG', () => {
  it('按线性力积分并满足矩形、端点边界', () => {
    const state = linearForceWorkState(2, 1, 2, 6, 4, 1);
    expect(state.work).toBe(16); expect(state.kineticEnergy).toBe(17); expect(state.speed).toBeCloseTo(Math.sqrt(17));
    expect(linearForceWorkState(2, 1, 5, 5, 3, 1).work).toBe(15);
    expect(linearForceWorkState(2, 1, 0, 8, 4, 1).work).toBe(16);
    expect(linearForceWorkState(2, 1, 8, 0, 4, 0).work).toBe(0);
  });
  it('进度代表位移比例且组件读出已扫面积', () => {
    const { container } = render(<LinearForceWorkAnimation {...base} params={{ massKg: 2, initialSpeed: 1, force0N: 2, force1N: 6, totalDistanceM: 4 }} progress={0.5} />);
    const stage = screen.getByTestId('linear-force-stage');
    expect(stage).toHaveAttribute('data-displacement-m', '2.00');
    expect(stage).toHaveAttribute('data-work-j', '6.00');
    expect(screen.getByRole('img', { name: /当前位移 2\.00 米，占 50%.*已扫面积净功 6\.00 焦耳/ })).toBeInTheDocument();
    expect(container.querySelector('[data-testid="linear-force-swept-area"]')).toBeInTheDocument();
  });
  it('拒绝静止初态、零路程、负力和越界进度', () => {
    expect(() => linearForceWorkState(2, 0, 0, 1, 4, 0)).toThrow(RangeError);
    expect(() => linearForceWorkState(2, 1, 0, 1, 0, 0)).toThrow(RangeError);
    expect(() => linearForceWorkState(2, 1, -1, 1, 4, 0)).toThrow(RangeError);
    expect(() => linearForceWorkState(2, 1, 0, 1, 4, 1.1)).toThrow(RangeError);
  });
});
