import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import ParabolaStandardFormAnimation from './ParabolaStandardFormAnimation';

describe('抛物线标准方程专属动画', () => {
  it('默认水平向右显示方程、焦点、准线和等距验证', () => {
    const { container, getByRole, getByText } = render(<ParabolaStandardFormAnimation params={{ p: 3, orientation: 0 }} progress={0.5} quality="medium" />);
    expect(getByRole('img').getAttribute('aria-label')).toContain('水平向右');
    expect(getByRole('img').getAttribute('aria-label')).toContain('焦点 F=(3,0)');
    expect(getByText('y² = 12x')).toBeInTheDocument();
    expect(getByText('F=(3,0)；x=−3')).toBeInTheDocument();
    expect(getByText('P=(0,0)；t=0')).toBeInTheDocument();
    expect(getByText('PF=3；到准线=3')).toBeInTheDocument();
    expect(container.querySelector('.parabola-curve-path')).toBeInTheDocument();
    expect(container.querySelector('.parabola-directrix')).toHaveAttribute('x1', '276');
  });

  it('切换竖直向上后使用 x²=4py、y 轴焦点和准线', () => {
    const { container, getByRole, getByText } = render(<ParabolaStandardFormAnimation params={{ p: 3, orientation: 1 }} progress={0.5} quality="medium" />);
    expect(getByRole('img').getAttribute('aria-label')).toContain('竖直向上');
    expect(getByText('x² = 12y')).toBeInTheDocument();
    expect(getByText('F=(0,3)；y=−3')).toBeInTheDocument();
    expect(container.querySelector('.parabola-directrix')).toHaveAttribute('y1', '294');
  });

  it('极端 p=5 仍保留焦点与准线在 viewBox 内', () => {
    const { container } = render(<ParabolaStandardFormAnimation params={{ p: 5, orientation: 0 }} progress={0} quality="medium" />);
    const focus = container.querySelector('.parabola-focus-point');
    const directrix = container.querySelector('.parabola-directrix');
    expect(Number(focus?.getAttribute('cx'))).toBe(500);
    expect(Number(directrix?.getAttribute('x1'))).toBe(220);
  });

  it('两方向的 p 与进度端点均在图框内，辅助线连接动点、焦点和准线', () => {
    for (const p of [1, 5]) for (const orientation of [0, 1]) for (const progress of [0, 1]) {
      const { container, unmount } = render(<ParabolaStandardFormAnimation params={{ p, orientation }} progress={progress} quality="medium" />);
      const point = container.querySelector('.parabola-moving-point')!;
      const focus = container.querySelector('.parabola-focus-point')!;
      const directrix = container.querySelector('.parabola-directrix')!;
      const toFocus = container.querySelector('.parabola-focus-segment')!;
      const perpendicular = container.querySelector('.parabola-directrix-perpendicular')!;
      const label = container.querySelector('.parabola-point-label')!;
      const x = Number(point.getAttribute('cx'));
      const y = Number(point.getAttribute('cy'));
      expect(x).toBeGreaterThan(10); expect(x).toBeLessThan(710);
      expect(y).toBeGreaterThan(10); expect(y).toBeLessThan(410);
      expect(Number(label.getAttribute('y'))).toBeGreaterThanOrEqual(25);
      expect(Number(label.getAttribute('y'))).toBeLessThan(400);
      expect(toFocus.getAttribute('x1')).toBe(point.getAttribute('cx'));
      expect(toFocus.getAttribute('y1')).toBe(point.getAttribute('cy'));
      expect(toFocus.getAttribute('x2')).toBe(focus.getAttribute('cx'));
      expect(toFocus.getAttribute('y2')).toBe(focus.getAttribute('cy'));
      expect(perpendicular.getAttribute('x1')).toBe(point.getAttribute('cx'));
      expect(perpendicular.getAttribute('y1')).toBe(point.getAttribute('cy'));
      expect(perpendicular.getAttribute(orientation ? 'y2' : 'x2')).toBe(directrix.getAttribute(orientation ? 'y1' : 'x1'));
      expect(perpendicular.getAttribute(orientation ? 'x2' : 'y2')).toBe(point.getAttribute(orientation ? 'cx' : 'cy'));
      unmount();
    }
  });
});
