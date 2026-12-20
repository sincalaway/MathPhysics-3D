import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import JuniorBinomialMultiplyBinomialAnimation from './JuniorBinomialMultiplyBinomialAnimation';

const props = { params: { a: 2, b: 3, c: 1, d: 4 }, progress: 1, quality: 'medium' as const };

describe('两个二项式相乘专属动画', () => {
  it('展示默认表达式、四次分配和合并同类项结果', () => {
    render(<JuniorBinomialMultiplyBinomialAnimation {...props} />);
    expect(screen.getByRole('img')).toHaveAttribute('aria-label', expect.stringMatching(/\(2x \+ 3\)\(x \+ 4\).*2x² \+ 8x \+ 3x \+ 12.*8x \+ 3x = 11x.*2x² \+ 11x \+ 12/));
    expect(screen.getByTestId('junior-binomial-multiply-readout')).toHaveTextContent('2、8、3、12');
    expect(screen.getByTestId('junior-binomial-multiply-expanded')).toHaveTextContent('2x² + 11x + 12');
  });

  it('按顺序揭示四个乘积，并在第五步合并中间项', () => {
    const { rerender } = render(<JuniorBinomialMultiplyBinomialAnimation {...props} progress={0} />);
    expect(screen.getByTestId('junior-binomial-multiply-result-first')).toHaveTextContent('2x²');
    expect(screen.getByTestId('junior-binomial-multiply-result-outer')).toHaveTextContent('待计算');
    rerender(<JuniorBinomialMultiplyBinomialAnimation {...props} progress={0.25} />);
    expect(screen.getByTestId('junior-binomial-multiply-result-outer')).toHaveTextContent('8x');
    rerender(<JuniorBinomialMultiplyBinomialAnimation {...props} progress={0.5} />);
    expect(screen.getByTestId('junior-binomial-multiply-result-inner')).toHaveTextContent('3x');
    rerender(<JuniorBinomialMultiplyBinomialAnimation {...props} progress={0.75} />);
    expect(screen.getByTestId('junior-binomial-multiply-result-last')).toHaveTextContent('12');
    expect(screen.getByTestId('junior-binomial-multiply-progress')).toHaveTextContent('第 4 步');
    rerender(<JuniorBinomialMultiplyBinomialAnimation {...props} progress={1} />);
    expect(screen.getByTestId('junior-binomial-multiply-middle')).toHaveTextContent('8x + 3x = 11x');
    expect(screen.getByTestId('junior-binomial-multiply-status')).toHaveTextContent('第 5 步');
  });

  it('系数参数变化同步更新全部分配项与最终多项式', () => {
    const { rerender } = render(<JuniorBinomialMultiplyBinomialAnimation {...props} />);
    rerender(<JuniorBinomialMultiplyBinomialAnimation params={{ a: 3, b: 2, c: 2, d: 1 }} progress={1} quality="medium" />);
    expect(screen.getByTestId('junior-binomial-multiply-input')).toHaveTextContent('(3x + 2)(2x + 1)');
    expect(screen.getByTestId('junior-binomial-multiply-readout')).toHaveTextContent('6x² + 7x + 2');
  });
});
