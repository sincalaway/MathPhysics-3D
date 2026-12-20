import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import JuniorBinomialSquareAnimation from './JuniorBinomialSquareAnimation';

const props = { params: { a: 4, sign: 1 }, progress: 1, quality: 'medium' as const };

describe('完全平方公式专属动画', () => {
  it('展示默认加号公式、四次分配、同类交叉项合并和最终结果', () => {
    render(<JuniorBinomialSquareAnimation {...props} />);
    expect(screen.getByRole('img')).toHaveAttribute('aria-label', expect.stringMatching(/\(x \+ 4\)².*x² \+ 4x \+ 4x \+ 16.*4x \+ 4x = 8x.*x² \+ 8x \+ 16/));
    expect(screen.getByTestId('junior-binomial-square-readout')).toHaveTextContent('16');
    expect(screen.getByTestId('junior-binomial-square-expanded')).toHaveTextContent('x² + 8x + 16');
  });

  it('依次揭示四次分配并在第五步合并相同的交叉项', () => {
    const { rerender } = render(<JuniorBinomialSquareAnimation {...props} progress={0} />);
    expect(screen.getByTestId('junior-binomial-square-result-first')).toHaveTextContent('待计算');
    rerender(<JuniorBinomialSquareAnimation {...props} progress={0.2} />);
    expect(screen.getByTestId('junior-binomial-square-result-first')).toHaveTextContent('x·x=x²');
    expect(screen.getByTestId('junior-binomial-square-result-outer')).toHaveTextContent('待计算');
    rerender(<JuniorBinomialSquareAnimation {...props} progress={0.4} />);
    expect(screen.getByTestId('junior-binomial-square-result-inner')).toHaveTextContent('4·x=4x');
    rerender(<JuniorBinomialSquareAnimation {...props} progress={0.6} />);
    expect(screen.getByTestId('junior-binomial-square-result-last')).toHaveTextContent('(4)·(4)=16');
    expect(screen.getByTestId('junior-binomial-square-progress')).toHaveTextContent('第 4 步');
    rerender(<JuniorBinomialSquareAnimation {...props} progress={1} />);
    expect(screen.getByTestId('junior-binomial-square-middle')).toHaveTextContent('4x + 4x = 8x');
    expect(screen.getByTestId('junior-binomial-square-status')).toHaveTextContent('第 5 步');
  });

  it('切换为减号后交叉项为负、末项为正平方', () => {
    const { rerender } = render(<JuniorBinomialSquareAnimation {...props} />);
    rerender(<JuniorBinomialSquareAnimation params={{ a: 5, sign: -1 }} progress={1} quality="medium" />);
    expect(screen.getByTestId('junior-binomial-square-input')).toHaveTextContent('(x − 5)²');
    expect(screen.getByTestId('junior-binomial-square-result-outer')).toHaveTextContent('x·(−5)=−5x');
    expect(screen.getByTestId('junior-binomial-square-result-last')).toHaveTextContent('(−5)·(−5)=25');
    expect(screen.getByTestId('junior-binomial-square-middle')).toHaveTextContent('−5x − 5x = −10x');
    expect(screen.getByTestId('junior-binomial-square-expanded')).toHaveTextContent('x² − 10x + 25');
  });
});
