import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import JuniorRationalDivisionAnimation from './JuniorRationalDivisionAnimation';

const props = { params: { a: -3, b: 2 }, progress: 1, quality: 'medium' as const };

describe('初中有理数除法专属动画', () => {
  it('显示除以非零数转乘倒数，并保留同号商的正号规则', () => {
    render(<JuniorRationalDivisionAnimation {...props} />);
    expect(screen.getByRole('img')).toHaveAttribute('aria-label', expect.stringMatching(/−3 ÷ \(2\).*除以非零数转化为乘以这个数的倒数.*−3 × \(1\/2\) = −1\.5.*同号|异号/));
    expect(screen.getByTestId('junior-rational-division-readout')).toHaveTextContent('原式−3 ÷ (2)');
    expect(screen.getByTestId('junior-rational-division-readout')).toHaveTextContent('倒数1/2');
    expect(screen.getByTestId('quotient-expression')).toHaveTextContent('−1.5');
    expect(screen.getByTestId('division-equation')).toHaveTextContent('−3 ÷ (2) = −3 × (1/2) = −1.5');
  });

  it('同号时明确显示商为正，异号时明确显示商为负', () => {
    const { rerender } = render(<JuniorRationalDivisionAnimation {...props} params={{ a: -3, b: -1.5 }} />);
    expect(screen.getByTestId('junior-rational-division-readout')).toHaveTextContent('同号 → 商为正');
    expect(screen.getByTestId('quotient-expression')).toHaveTextContent('2');
    rerender(<JuniorRationalDivisionAnimation {...props} params={{ a: 3, b: -1.5 }} />);
    expect(screen.getByTestId('junior-rational-division-readout')).toHaveTextContent('异号 → 商为负');
    expect(screen.getByTestId('quotient-expression')).toHaveTextContent('−2');
  });

  it('b=0 时清晰说明除数不能为零且商未定义', () => {
    render(<JuniorRationalDivisionAnimation {...props} params={{ a: 2, b: 0 }} />);
    expect(screen.getByRole('img')).toHaveAttribute('aria-label', expect.stringMatching(/除数不能为 0.*商未定义/));
    expect(screen.getByTestId('division-equation')).toHaveTextContent('2 ÷ (0)：除数不能为 0，商未定义');
    expect(screen.getByTestId('junior-rational-division-readout')).toHaveTextContent('倒数未定义');
    expect(screen.getByTestId('quotient-expression')).toHaveTextContent('未定义');
  });

  it('a=0 且 b 非零时显示商为零', () => {
    render(<JuniorRationalDivisionAnimation {...props} params={{ a: 0, b: -2.5 }} />);
    expect(screen.getByTestId('junior-rational-division-readout')).toHaveTextContent('被除数为 0，商为 0');
    expect(screen.getByTestId('quotient-expression')).toHaveTextContent('0');
    expect(screen.getByTestId('division-equation')).toHaveTextContent('0 ÷ (−2.5) = 0 × (−2/5) = 0');
  });

  it('进度按判断、转化、计算三阶段展示而不是时间', () => {
    const { rerender } = render(<JuniorRationalDivisionAnimation {...props} progress={0} />);
    expect(screen.getByTestId('junior-rational-division-status')).toHaveTextContent('先判断除数');
    expect(screen.getByTestId('reciprocal-expression')).toHaveTextContent('倒数待求');
    rerender(<JuniorRationalDivisionAnimation {...props} progress={0.5} />);
    expect(screen.getByTestId('junior-rational-division-status')).toHaveTextContent('把除法转成乘法');
    expect(screen.getByTestId('reciprocal-expression')).toHaveTextContent('1/2');
    rerender(<JuniorRationalDivisionAnimation {...props} progress={1} />);
    expect(screen.getByTestId('junior-rational-division-status')).toHaveTextContent('计算完成');
    expect(screen.getByTestId('junior-rational-division-status')).toHaveTextContent('不表示真实时间或运算完成率');
    expect(screen.getByTestId('junior-rational-division-stage')).not.toHaveAttribute('aria-live');
  });

  it('半整数倒数、边界参数和异常输入均保持合法显示', () => {
    const { rerender } = render(<JuniorRationalDivisionAnimation {...props} params={{ a: 5.3, b: 0.5 }} progress={Number.NaN} />);
    expect(screen.getByRole('img')).toHaveAttribute('aria-label', expect.stringMatching(/5 ÷ \(0\.5\).*进度 0%/));
    expect(screen.getByTestId('junior-rational-division-readout')).toHaveTextContent('倒数2');
    rerender(<JuniorRationalDivisionAnimation {...props} params={{ a: -5, b: 5 }} progress={1} />);
    expect(screen.getByTestId('division-equation')).toHaveTextContent('−5 ÷ (5) = −5 × (1/5) = −1');
  });
});
