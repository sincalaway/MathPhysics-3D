import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import JuniorDifferenceOfSquaresAnimation from './JuniorDifferenceOfSquaresAnimation';

const props = { params: { a: 4 }, progress: 1, quality: 'medium' as const };

describe('平方差公式专属动画', () => {
  it('展示默认共轭二项式、分配结果与交叉项相消', () => {
    render(<JuniorDifferenceOfSquaresAnimation {...props} />);
    expect(screen.getByRole('img')).toHaveAttribute('aria-label', expect.stringMatching(/\(x \+ 4\)\(x − 4\).*x² − 4x \+ 4x − 16.*−4x \+ 4x = 0.*x² − 16/));
    expect(screen.getByTestId('junior-difference-of-squares-readout')).toHaveTextContent('16');
    expect(screen.getByTestId('junior-difference-of-squares-expanded')).toHaveTextContent('x² − 16');
  });

  it('依次揭示四次分配并在第五步消去相反项', () => {
    const { rerender } = render(<JuniorDifferenceOfSquaresAnimation {...props} progress={0} />);
    expect(screen.getByTestId('junior-difference-of-squares-result-first')).toHaveTextContent('x·x=x²');
    expect(screen.getByTestId('junior-difference-of-squares-result-outer')).toHaveTextContent('待计算');
    rerender(<JuniorDifferenceOfSquaresAnimation {...props} progress={0.2} />);
    expect(screen.getByTestId('junior-difference-of-squares-result-outer')).toHaveTextContent('−4x');
    rerender(<JuniorDifferenceOfSquaresAnimation {...props} progress={0.4} />);
    expect(screen.getByTestId('junior-difference-of-squares-result-inner')).toHaveTextContent('4x');
    rerender(<JuniorDifferenceOfSquaresAnimation {...props} progress={0.6} />);
    expect(screen.getByTestId('junior-difference-of-squares-result-last')).toHaveTextContent('−16');
    expect(screen.getByTestId('junior-difference-of-squares-progress')).toHaveTextContent('第 4 步');
    rerender(<JuniorDifferenceOfSquaresAnimation {...props} progress={1} />);
    expect(screen.getByTestId('junior-difference-of-squares-middle')).toHaveTextContent('−4x + 4x = 0');
    expect(screen.getByTestId('junior-difference-of-squares-status')).toHaveTextContent('第 5 步');
  });

  it('参数变化后更新交叉项和平方常数', () => {
    const { rerender } = render(<JuniorDifferenceOfSquaresAnimation {...props} />);
    rerender(<JuniorDifferenceOfSquaresAnimation params={{ a: 6 }} progress={1} quality="medium" />);
    expect(screen.getByTestId('junior-difference-of-squares-input')).toHaveTextContent('(x + 6)(x − 6)');
    expect(screen.getByTestId('junior-difference-of-squares-readout')).toHaveTextContent('x² − 36');
  });
});
