import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { FractionComparisonDifferentDenominatorsAnimation } from './FractionComparisonDifferentDenominatorsAnimation';
import type { AnimationProps } from './types';

const base: AnimationProps = {
  params: { numeratorA: 2, denominatorA: 3, numeratorB: 3, denominatorB: 5 },
  progress: 0,
  quality: 'medium',
};

describe('FractionComparisonDifferentDenominatorsAnimation', () => {
  it('shows the default common denominator and comparison only at the final step', () => {
    const { rerender } = render(<FractionComparisonDifferentDenominatorsAnimation {...base} progress={0} />);
    expect(screen.getByTestId('fraction-comparison-different-denominators-lcd')).toHaveTextContent('最小公倍数 L=15');
    expect(screen.getByTestId('fraction-comparison-different-denominators-formula')).toHaveTextContent('列出两个分母的倍数');
    expect(screen.getByRole('img').getAttribute('aria-label')).toContain('分母 3 的倍数依次为 3 · 6 · 9 · 12 · 15；分母 5 的倍数依次为 5 · 10 · 15；最小公倍数为 15。');
    expect(screen.getByTestId('fraction-comparison-different-denominators-live-status')).toHaveTextContent('最小公倍数为 15');
    rerender(<FractionComparisonDifferentDenominatorsAnimation {...base} progress={0.5} />);
    expect(screen.getByTestId('fraction-comparison-different-denominators-formula')).toHaveTextContent('2/3 = 10/15；3/5 = 9/15');
    expect(screen.getByTestId('fraction-comparison-different-denominators-live-status')).toHaveTextContent('3×5=15，5×3=15；通分为 10/15 与 9/15');
    expect(screen.getByRole('img', { name: /同一个整体.*最小公分母为 15.*10\/15 与 9\/15/ })).toBeInTheDocument();
    rerender(<FractionComparisonDifferentDenominatorsAnimation {...base} progress={1} />);
    expect(screen.getByTestId('fraction-comparison-different-denominators-formula')).toHaveTextContent('2/3 > 3/5；10/15 > 9/15');
    expect(screen.getByTestId('fraction-comparison-different-denominators-live-status')).toHaveTextContent('2/3 > 3/5；10/15 > 9/15');
    expect(screen.getByTestId('fraction-comparison-different-denominators-readout')).toHaveTextContent('比较结果');
  });

  it.each([
    [1, 2, 3, 4, '1/2 < 3/4；2/4 < 3/4'],
    [1, 4, 2, 8, '1/4 = 2/8；2/8 = 2/8'],
    [3, 5, 2, 3, '3/5 < 2/3；9/15 < 10/15'],
  ])('shows the exact comparison symbol for %s/%s and %s/%s', (a, b, c, d, equation) => {
    render(
      <FractionComparisonDifferentDenominatorsAnimation
        {...base}
        params={{ numeratorA: a, denominatorA: b, numeratorB: c, denominatorB: d }}
        progress={1}
      />,
    );
    expect(screen.getByTestId('fraction-comparison-different-denominators-formula')).toHaveTextContent(equation);
  });

  it('does not render bars or a comparison result for invalid fractions', () => {
    render(
      <FractionComparisonDifferentDenominatorsAnimation
        {...base}
        params={{ numeratorA: 0, denominatorA: 3, numeratorB: 1, denominatorB: 4 }}
        progress={1}
      />,
    );
    expect(screen.getByTestId('fraction-comparison-different-denominators-error')).toHaveTextContent('分子为正整数并小于各自分母');
    expect(screen.queryByTestId('fraction-comparison-different-denominators-first-bar')).not.toBeInTheDocument();
    expect(screen.getByTestId('fraction-comparison-different-denominators-formula')).toHaveTextContent('比较结果暂不显示');
  });

  it('provides a focusable group and handles narrow-screen arrow-key scrolling', () => {
    const { getByTestId } = render(<FractionComparisonDifferentDenominatorsAnimation {...base} />);
    const stage = getByTestId('fraction-comparison-different-denominators-scroll');
    expect(stage).toHaveAttribute('tabindex', '0');
    expect(stage).toHaveAttribute('role', 'group');
    const scrollCalls: ScrollToOptions[] = [];
    Object.defineProperty(stage, 'scrollBy', {
      configurable: true,
      value: (options: ScrollToOptions) => scrollCalls.push(options),
    });
    fireEvent.keyDown(stage, { key: 'ArrowRight' });
    fireEvent.keyDown(stage, { key: 'ArrowLeft' });
    expect(scrollCalls).toEqual([
      { left: 110, behavior: 'smooth' },
      { left: -110, behavior: 'smooth' },
    ]);
  });
});
