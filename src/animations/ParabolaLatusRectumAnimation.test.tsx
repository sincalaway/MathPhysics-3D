import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import ParabolaLatusRectumAnimation from './ParabolaLatusRectumAnimation';
import type { AnimationProps } from './types';

const baseProps: AnimationProps = { params: {}, progress: 1, quality: 'medium' };

describe('ParabolaLatusRectumAnimation', () => {
  it('水平右开口同步显示标准式、焦点、通径端点和 4p 长度', () => {
    render(<ParabolaLatusRectumAnimation {...baseProps} params={{ p: 3, orientation: 0 }} />);

    expect(screen.getByRole('img', { name: /水平向右的抛物线 y² = 12x.*F=\(3,0\).*端点 \(3,−6\)、\(3,6\).*通径长度 12/ })).toBeInTheDocument();
    expect(screen.getByText('y² = 12x')).toBeInTheDocument();
    expect(screen.getByText('F=(3,0)；x=3')).toBeInTheDocument();
    expect(screen.getByText('(3,−6)、(3,6)')).toBeInTheDocument();
    expect(screen.getByText('L = 4p = 12')).toBeInTheDocument();
  });

  it('竖直上开口切换后将通径转为水平线段', () => {
    render(<ParabolaLatusRectumAnimation {...baseProps} params={{ p: 2, orientation: 1 }} />);

    expect(screen.getByRole('img', { name: /竖直向上的抛物线 x² = 8y.*F=\(0,2\).*y=2.*端点 \(−4,2\)、\(4,2\).*通径长度 8/ })).toBeInTheDocument();
    expect(screen.getByText('F=(0,2)；y=2')).toBeInTheDocument();
    expect(screen.getByText('(−4,2)、(4,2)')).toBeInTheDocument();
    expect(screen.getByText('L = 4p = 8')).toBeInTheDocument();
  });

  it('进度从焦点向通径两端展开且安全限制非法动画参数', () => {
    const { container, rerender } = render(<ParabolaLatusRectumAnimation {...baseProps} progress={0.5} params={{ p: 3, orientation: 0 }} />);
    const activeLine = container.querySelector('.parabola-latus-rectum-active');
    expect(activeLine).toHaveAttribute('x1', '308');
    expect(activeLine).toHaveAttribute('x2', '308');
    expect(activeLine).toHaveAttribute('y1', '288');
    expect(activeLine).toHaveAttribute('y2', '192');

    rerender(<ParabolaLatusRectumAnimation {...baseProps} progress={Number.NaN} params={{ p: 999, orientation: 0 }} />);
    expect(screen.getByText('y² = 20x')).toBeInTheDocument();
    expect(screen.getByText('L = 4p = 20')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /当前已展开 0%/ })).toBeInTheDocument();
  });
});
