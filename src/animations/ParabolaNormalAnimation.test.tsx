import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import ParabolaNormalAnimation from './ParabolaNormalAnimation';
const baseProps = { params: {}, progress: 0.5, quality: 'medium' as const };
describe('ParabolaNormalAnimation', () => {
  it('水平 t=0 显示 y=0 法线', () => { render(<ParabolaNormalAnimation {...baseProps} params={{ p: 3, orientation: 0 }} />); expect(screen.getByRole('img', { name: /水平向右.*法线.*t=0/ })).toBeInTheDocument(); expect(screen.getByText('y = 0')).toBeInTheDocument(); });
  it('竖直上开口显示 x²=8y 与 t=1.5', () => { render(<ParabolaNormalAnimation {...baseProps} progress={1} params={{ p: 2, orientation: 1 }} />); expect(screen.getByText('x² = 8y')).toBeInTheDocument(); expect(screen.getByText('p = 2；t = 1.5')).toBeInTheDocument(); expect(screen.getByText('T = (6,4.5)')).toBeInTheDocument(); });
  it('有限演示区间支持负参数且不改变模型域', () => { render(<ParabolaNormalAnimation {...baseProps} progress={0} params={{ p: 1, orientation: 0 }} />); expect(screen.getByText('p = 1；t = −1.5')).toBeInTheDocument(); expect(screen.getByText(/进度表示参数 t，不表示时间/)).toBeInTheDocument(); });
  it.each([{ orientation: 0, axis: 'y' }, { orientation: 1, axis: 'x' }])('p=1 $axis 方向曲线延伸到视窗边缘', ({ orientation }) => {
    render(<ParabolaNormalAnimation {...baseProps} params={{ p: 1, orientation }} />);
    const path = screen.getByTestId('parabola-normal-curve');
    const values = (path.getAttribute('d') ?? '').match(/[-+]?\d+(?:\.\d+)?/g)?.map(Number) ?? [];
    const xs = values.filter((_, index) => index % 2 === 0);
    const ys = values.filter((_, index) => index % 2 === 1);
    if (orientation === 0) {
      expect(Math.max(...xs)).toBeGreaterThan(150);
      expect(Math.min(...ys)).toBeLessThanOrEqual(30);
      expect(Math.max(...ys)).toBeGreaterThanOrEqual(438);
    } else {
      expect(Math.min(...xs)).toBeLessThanOrEqual(30);
      expect(Math.max(...xs)).toBeGreaterThanOrEqual(650);
      expect(Math.min(...ys)).toBeLessThanOrEqual(25);
    }
  });
});
