import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { FractionAdditionDifferentDenominatorsAnimation } from './FractionAdditionDifferentDenominatorsAnimation';
import type { AnimationProps } from './types';

const base: AnimationProps = {
  params: { numeratorA: 1, denominatorA: 3, numeratorB: 1, denominatorB: 4 },
  progress: 0,
  quality: 'medium',
};

describe('FractionAdditionDifferentDenominatorsAnimation', () => {
  it('shows the default fractions and their common-denominator sum', () => {
    const { rerender } = render(<FractionAdditionDifferentDenominatorsAnimation {...base} progress={1} />);
    expect(screen.getByRole('img', { name: /第一分数 1\/3.*第二分数 1\/4.*4\/12 \+ 3\/12 = 7\/12/ })).toBeInTheDocument();
    expect(screen.getByTestId('fraction-addition-different-denominators-formula')).toHaveTextContent('4/12 + 3/12 = 7/12');
    rerender(<FractionAdditionDifferentDenominatorsAnimation {...base} params={{ numeratorA: 1, denominatorA: 2, numeratorB: 1, denominatorB: 4 }} progress={1} />);
    expect(screen.getByTestId('fraction-addition-different-denominators-formula')).toHaveTextContent('2/4 + 1/4 = 3/4');
  });

  it('explains the least common denominator, equivalent fractions, and addition in order', () => {
    const { rerender } = render(<FractionAdditionDifferentDenominatorsAnimation {...base} progress={0} />);
    expect(screen.getByTestId('fraction-addition-different-denominators-stage')).toHaveTextContent('第 1 步：先找两个分母的最小公分母');
    expect(screen.getByText('3 的倍数：3 · 6 · 9 · 12')).toBeInTheDocument();
    expect(screen.getByText('4 的倍数：4 · 8 · 12')).toBeInTheDocument();
    rerender(<FractionAdditionDifferentDenominatorsAnimation {...base} progress={0.5} />);
    expect(screen.getByTestId('fraction-addition-different-denominators-stage')).toHaveTextContent('第 2 步');
    expect(screen.getByTestId('fraction-addition-different-denominators-formula')).toHaveTextContent('1/3 = 4/12；1/4 = 3/12');
    rerender(<FractionAdditionDifferentDenominatorsAnimation {...base} progress={1} />);
    expect(screen.getByTestId('fraction-addition-different-denominators-stage')).toHaveTextContent('第 3 步：相加相同大小的份数');
    expect(screen.getByTestId('fraction-addition-different-denominators-result-bar')).toBeInTheDocument();
  });

  it('supports an exact whole while retaining the common denominator', () => {
    render(<FractionAdditionDifferentDenominatorsAnimation {...base} params={{ numeratorA: 1, denominatorA: 2, numeratorB: 2, denominatorB: 4 }} progress={1} />);
    expect(screen.getByTestId('fraction-addition-different-denominators-formula')).toHaveTextContent('2/4 + 2/4 = 4/4');
  });

  it('does not render an equation for equal denominators, improper inputs, or a sum above one', () => {
    const { rerender } = render(<FractionAdditionDifferentDenominatorsAnimation {...base} params={{ numeratorA: 1, denominatorA: 4, numeratorB: 1, denominatorB: 4 }} progress={1} />);
    expect(screen.getByTestId('fraction-addition-different-denominators-error')).toHaveTextContent('分母各在 2 到 10 之间且不同');
    expect(screen.queryByTestId('fraction-addition-different-denominators-first-bar')).not.toBeInTheDocument();
    expect(screen.getByTestId('fraction-addition-different-denominators-formula')).toHaveTextContent('结果暂不显示');
    rerender(<FractionAdditionDifferentDenominatorsAnimation {...base} params={{ numeratorA: 3, denominatorA: 3, numeratorB: 1, denominatorB: 4 }} progress={1} />);
    expect(screen.getByTestId('fraction-addition-different-denominators-error')).toHaveTextContent('分子为非负整数并小于各自分母');
    rerender(<FractionAdditionDifferentDenominatorsAnimation {...base} params={{ numeratorA: 2, denominatorA: 3, numeratorB: 2, denominatorB: 4 }} progress={1} />);
    expect(screen.getByTestId('fraction-addition-different-denominators-error')).toHaveTextContent('和不超过 1');
    expect(screen.queryByText('8/12 + 6/12 = 14/12')).not.toBeInTheDocument();
  });
});
