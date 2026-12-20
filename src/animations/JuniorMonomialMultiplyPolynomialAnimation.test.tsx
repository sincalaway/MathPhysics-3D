import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import JuniorMonomialMultiplyPolynomialAnimation from './JuniorMonomialMultiplyPolynomialAnimation';

const props = { params: { k: 3, a: 2, b: 3 }, progress: 1, quality: 'medium' as const };

describe('单项式乘多项式专属动画', () => {
  it('展示默认等式、x·x=x² 和可访问说明', () => {
    render(<JuniorMonomialMultiplyPolynomialAnimation {...props} />);
    expect(screen.getByRole('img')).toHaveAttribute('aria-label', expect.stringMatching(/3x\(2 \+ 3x\).*6x.*9x².*x·x=x².*所有实数 x/));
    expect(screen.getByTestId('junior-monomial-multiply-readout')).toHaveTextContent('6x + 9x²');
  });
  it('进度只切换三阶段并可更新参数', () => {
    const { rerender } = render(<JuniorMonomialMultiplyPolynomialAnimation {...props} progress={0} />);
    expect(screen.getByTestId('junior-monomial-multiply-progress')).toHaveTextContent('第 1 步');
    rerender(<JuniorMonomialMultiplyPolynomialAnimation params={{ k: 4, a: 2, b: 3 }} progress={0.5} quality="medium" />);
    expect(screen.getByTestId('junior-monomial-multiply-readout')).toHaveTextContent('8x + 12x²');
    expect(screen.getByTestId('junior-monomial-multiply-progress')).toHaveTextContent('第 2 步');
    rerender(<JuniorMonomialMultiplyPolynomialAnimation {...props} progress={1} />);
    expect(screen.getByTestId('junior-monomial-multiply-status')).toHaveTextContent('汇总');
  });
});
