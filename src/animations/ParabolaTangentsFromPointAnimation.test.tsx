import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import ParabolaTangentsFromPointAnimation from './ParabolaTangentsFromPointAnimation';
const base = { params: { p: 2, h: -2, k: 0 }, progress: 0, quality: 'medium' as const };
describe('ParabolaTangentsFromPointAnimation', () => {
  it('逐步显示两条切线并保持数学条数', () => {
    const { container, rerender } = render(<ParabolaTangentsFromPointAnimation {...base} />);
    expect(screen.getByRole('img', { name: /Q=\(−2,0\).*2 条/ })).toBeInTheDocument();
    expect(container.querySelectorAll('[data-testid^="parabola-tangents-point-line-"]')).toHaveLength(0);
    rerender(<ParabolaTangentsFromPointAnimation {...base} progress={1} />);
    expect(screen.getByText('2/2 条切线已显示')).toBeInTheDocument();
    expect(container.querySelectorAll('[data-testid^="parabola-tangents-point-line-"]')).toHaveLength(2);
  });
  it('明确 t=0 是顶点竖直切线而非水平线', () => {
    render(<ParabolaTangentsFromPointAnimation {...base} params={{ p: 2, h: 0, k: 0 }} progress={1} />);
    expect(screen.getByText(/顶点切线，竖直 x=0（不是水平线）/)).toBeInTheDocument();
  });
  it('每条绘制的线均经过 Q 和对应的切点', () => {
    render(<ParabolaTangentsFromPointAnimation {...base} progress={1} />);
    const q = screen.getByTestId('parabola-tangents-point-q');
    for (const i of [0, 1]) {
      const line = screen.getByTestId(`parabola-tangents-point-line-${i}`);
      const contact = screen.getByTestId(`parabola-tangents-point-contact-${i}`);
      const [x1, y1, x2, y2] = ['x1', 'y1', 'x2', 'y2'].map((a) => Number(line.getAttribute(a)));
      for (const point of [q, contact]) {
        const x = Number(point.getAttribute('cx')), y = Number(point.getAttribute('cy'));
        const perpendicularDistance = Math.abs((x2 - x1) * (y - y1) - (y2 - y1) * (x - x1)) / Math.hypot(x2 - x1, y2 - y1);
        expect(perpendicularDistance).toBeLessThan(1e-8);
      }
    }
  });
  it('接近边界的读数提示数值分类不确定', () => {
    render(<ParabolaTangentsFromPointAnimation {...base} params={{ p: 1, h: 5, k: Math.sqrt(20) + 1e-12 }} />);
    expect(screen.getByTestId('parabola-tangents-point-readout')).toHaveTextContent(/接近边界，数值分类不确定/);
  });
});
