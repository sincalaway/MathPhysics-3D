import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import JuniorRationalMultiplicationSignAnimation from './JuniorRationalMultiplicationSignAnimation';

const props = { params: { a: -2, b: -3 }, progress: 1, quality: 'medium' as const };

describe('有理数乘法符号法则专属动画', () => {
  it('默认两个负因数落在第三象限，显示正积和绝对值乘积', () => {
    render(<JuniorRationalMultiplicationSignAnimation {...props} />);
    expect(screen.getByRole('img')).toHaveAttribute('aria-label', expect.stringMatching(/a=-2.*b=-3.*同号 → 积为正.*绝对值相乘为 6.*a×b=6/));
    expect(screen.getByTestId('junior-rational-multiplication-readout')).toHaveTextContent('|a| × |b| = 6');
    expect(screen.getByTestId('junior-rational-multiplication-readout')).toHaveTextContent('-2 × (-3) = 6');
    expect(screen.getByTestId('factor-pair-point')).toBeInTheDocument();
  });

  it('异号因数得到负积，并用不同颜色显示有向矩形', () => {
    render(<JuniorRationalMultiplicationSignAnimation {...props} params={{ a: -2, b: 3 }} />);
    expect(screen.getByRole('img')).toHaveAttribute('aria-label', expect.stringMatching(/异号 → 积为负.*a×b=-6/));
    expect(screen.getByTestId('revealed-product-area')).toHaveAttribute('fill', '#f09c88');
  });

  it('任一因数为零时不画非零矩形区域', () => {
    render(<JuniorRationalMultiplicationSignAnimation {...props} params={{ a: 0, b: -3 }} />);
    expect(screen.getByRole('img')).toHaveAttribute('aria-label', expect.stringMatching(/含零因数 → 积为零.*a×b=0/));
    expect(screen.queryByTestId('full-product-rectangle')).not.toBeInTheDocument();
    expect(screen.queryByTestId('revealed-product-area')).not.toBeInTheDocument();
  });

  it('进度只展开普通面积，零进度时不显示着色区域', () => {
    const { rerender } = render(<JuniorRationalMultiplicationSignAnimation {...props} progress={0} />);
    expect(screen.queryByTestId('revealed-product-area')).not.toBeInTheDocument();
    expect(screen.getByTestId('junior-rational-multiplication-readout')).toHaveTextContent('0 / 6');
    rerender(<JuniorRationalMultiplicationSignAnimation {...props} progress={0.5} />);
    expect(screen.getByTestId('junior-rational-multiplication-readout')).toHaveTextContent('3 / 6');
    expect(screen.getByTestId('junior-rational-multiplication-status')).toHaveTextContent('不表示真实时间或计算完成度');
  });

  it('半整数参数与边界值准确显示，坐标刻度数量固定', () => {
    render(<JuniorRationalMultiplicationSignAnimation {...props} params={{ a: 4, b: -0.5 }} />);
    expect(screen.getByRole('img')).toHaveAttribute('aria-label', expect.stringContaining('a×b=-2'));
    expect(screen.getAllByTestId('signed-product-grid-tick')).toHaveLength(8);
  });

  it('异常参数回退到默认值且非有限进度回退为零', () => {
    render(<JuniorRationalMultiplicationSignAnimation {...props} params={{ a: Number.NaN, b: Number.POSITIVE_INFINITY }} progress={Number.NaN} />);
    expect(screen.getByRole('img')).toHaveAttribute('aria-label', expect.stringMatching(/a=-2.*b=-3.*进度 0%/));
  });
});
