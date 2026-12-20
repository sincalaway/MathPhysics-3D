import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import JuniorCombineLikeTermsAnimation from './JuniorCombineLikeTermsAnimation';

const props = { params: { a: -2, b: 3, c: -1 }, progress: 1, quality: 'medium' as const };

describe('初中合并同类项专属动画', () => {
  it('默认按 x²、x 和常数分组并显示简化结果', () => {
    render(<JuniorCombineLikeTermsAnimation {...props} />);
    expect(screen.getByRole('img')).toHaveAttribute('aria-label', expect.stringMatching(/−2x² \+ 3x² \+ 3x \+ 2x − 1 \+ 5.*x² 项：−2 \+ 3 = 1.*化简结果 x² \+ 5x \+ 4/));
    expect(screen.getByTestId('junior-combine-like-terms-readout')).toHaveTextContent('x² 项−2 + 3 = 1 → x²');
    expect(screen.getByTestId('junior-combine-like-terms-readout')).toHaveTextContent('x 项3 + 2 = 5 → 5x');
    expect(screen.getByTestId('combined-expression')).toHaveTextContent('化简结果：x² + 5x + 4');
  });

  it('零系数类别显示抵消，不与其他字母部分混合', () => {
    render(<JuniorCombineLikeTermsAnimation {...props} params={{ a: -3, b: 0, c: -5 }} />);
    expect(screen.getByTestId('combined-term-quadratic')).toHaveTextContent('0（该类项抵消）');
    expect(screen.getByTestId('combined-term-linear')).toHaveTextContent('2x');
    expect(screen.getByTestId('combined-term-constant')).toHaveTextContent('0（该类项抵消）');
    expect(screen.getByTestId('combined-expression')).toHaveTextContent('2x');
  });

  it('进度按识别、合并、整理三阶段展示，且说明不是时间', () => {
    const { rerender } = render(<JuniorCombineLikeTermsAnimation {...props} progress={0} />);
    expect(screen.getByTestId('junior-combine-like-terms-status')).toHaveTextContent('先识别');
    expect(screen.getByTestId('combined-term-quadratic')).toHaveTextContent('待整理');
    rerender(<JuniorCombineLikeTermsAnimation {...props} progress={0.5} />);
    expect(screen.getByTestId('junior-combine-like-terms-status')).toHaveTextContent('把每组同类项的系数相加');
    rerender(<JuniorCombineLikeTermsAnimation {...props} progress={1} />);
    expect(screen.getByTestId('junior-combine-like-terms-status')).toHaveTextContent('合并完成');
    expect(screen.getByTestId('junior-combine-like-terms-status')).toHaveTextContent('不表示真实时间或运算完成率');
    expect(screen.getByTestId('junior-combine-like-terms-stage')).not.toHaveAttribute('aria-live');
  });

  it('非有限或超界参数回退到最近合法半步值，非有限进度回退为零', () => {
    render(<JuniorCombineLikeTermsAnimation {...props} params={{ a: Number.NaN, b: 5.3, c: -5.3 }} progress={Number.NaN} />);
    expect(screen.getByRole('img')).toHaveAttribute('aria-label', expect.stringMatching(/−2x² \+ 3x² \+ 5x \+ 2x − 5 \+ 5.*进度 0%/));
    expect(screen.getByTestId('combined-expression')).toHaveTextContent('化简结果：x² + 7x');
  });
});
