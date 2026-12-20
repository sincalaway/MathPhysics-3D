import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import JuniorNumberLineSubtractionAnimation from './JuniorNumberLineSubtractionAnimation';

const props = { params: { a: -2, b: 3 }, progress: 0, quality: 'medium' as const };

describe('数轴有理数减法专属动画', () => {
  it('默认显示先到被减数，再减去正数向左到差', () => {
    render(<JuniorNumberLineSubtractionAnimation {...props} progress={1} />);
    const image = screen.getByRole('img');
    expect(image).toHaveAttribute('aria-label', expect.stringMatching(/a=-2.*b=\+3.*a−b=-5.*当前点 -5.*方向向左/));
    expect(screen.getByTestId('junior-number-line-subtraction-readout')).toHaveTextContent('-2 − (3) = -5');
  });

  it('减去负数时沿数轴向右移动', () => {
    render(<JuniorNumberLineSubtractionAnimation {...props} params={{ a: -4, b: -1.5 }} progress={1} />);
    expect(screen.getByRole('img')).toHaveAttribute('aria-label', expect.stringMatching(/a−b=-2.5.*方向向右/));
    expect(screen.getByTestId('second-step-path')).toHaveAttribute('x2', expect.any(String));
  });

  it('进度为零时当前点位于被减数，且进度中点只走一半位移', () => {
    const { rerender } = render(<JuniorNumberLineSubtractionAnimation {...props} progress={0} />);
    expect(screen.getByRole('img')).toHaveAttribute('aria-label', expect.stringContaining('当前点 -2'));
    rerender(<JuniorNumberLineSubtractionAnimation {...props} progress={0.5} />);
    expect(screen.getByRole('img')).toHaveAttribute('aria-label', expect.stringContaining('当前点 -3.5'));
  });

  it('减去零不绘制零长度第二段', () => {
    render(<JuniorNumberLineSubtractionAnimation {...props} params={{ a: 1.5, b: 0 }} progress={0.5} />);
    expect(screen.queryByTestId('second-step-path')).not.toBeInTheDocument();
    expect(screen.getByRole('img')).toHaveAttribute('aria-label', expect.stringMatching(/a−b=1.5.*方向不移动/));
  });

  it('输入边界动态扩展数轴且刻度数量受控', () => {
    render(<JuniorNumberLineSubtractionAnimation {...props} params={{ a: -10, b: -10 }} progress={1} />);
    expect(screen.getByRole('img')).toHaveAttribute('aria-label', expect.stringContaining('a−b=0'));
    expect(screen.getAllByTestId('number-line-tick').length).toBeLessThanOrEqual(30);
  });

  it('读屏名称准确说明相反数和非时间进度，且无逐帧播报区域', () => {
    render(<JuniorNumberLineSubtractionAnimation {...props} params={{ a: 2, b: -3 }} progress={0.4} />);
    const image = screen.getByRole('img');
    expect(image).toHaveAttribute('aria-label', expect.stringMatching(/相反数 3.*进度.*不表示真实时间/));
    expect(screen.queryByRole('status')).not.toBeInTheDocument();
  });
});
