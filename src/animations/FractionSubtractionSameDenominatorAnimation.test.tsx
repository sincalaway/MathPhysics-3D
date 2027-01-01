import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { FractionSubtractionSameDenominatorAnimation } from './FractionSubtractionSameDenominatorAnimation';
import type { AnimationProps } from './types';

const base: AnimationProps = { params: { n: 8, a: 2, b: 7 }, progress: 0, quality: 'medium' };

describe('FractionSubtractionSameDenominatorAnimation', () => {
  it('uses the external params and exposes the 7/8 − 2/8 model', () => {
    const { rerender } = render(<FractionSubtractionSameDenominatorAnimation {...base} progress={1} />);
    expect(screen.getByRole('img', { name: /从 7 份中减去 2 份，剩下 5 份.*7\/8 减 2\/8 等于 5\/8/ })).toBeInTheDocument();
    expect(screen.getByTestId('fraction-subtraction-same-denominator-formula')).toHaveTextContent('7/8 − 2/8 = 5/8');
    rerender(<FractionSubtractionSameDenominatorAnimation {...base} params={{ n: 6, a: 1, b: 4 }} progress={1} />);
    expect(screen.getByTestId('fraction-subtraction-same-denominator-formula')).toHaveTextContent('4/6 − 1/6 = 3/6');
    expect(screen.queryByRole('slider')).not.toBeInTheDocument();
  });

  it('preserves zero numerators and endpoint values', () => {
    const { rerender } = render(<FractionSubtractionSameDenominatorAnimation {...base} params={{ n: 8, a: 0, b: 0 }} progress={1} />);
    expect(screen.getByTestId('fraction-subtraction-same-denominator-formula')).toHaveTextContent('0/8 − 0/8 = 0/8');
    rerender(<FractionSubtractionSameDenominatorAnimation {...base} params={{ n: 8, a: 0, b: 8 }} progress={1} />);
    expect(screen.getByTestId('fraction-subtraction-same-denominator-formula')).toHaveTextContent('8/8 − 0/8 = 8/8');
    rerender(<FractionSubtractionSameDenominatorAnimation {...base} params={{ n: 8, a: 8, b: 8 }} progress={1} />);
    expect(screen.getByTestId('fraction-subtraction-same-denominator-formula')).toHaveTextContent('8/8 − 8/8 = 0/8');
    expect(screen.getByTestId('fraction-subtraction-same-denominator-whole')).toBeInTheDocument();
  });

  it('shows all three explanatory stages with the agreed a≤b convention', () => {
    const { rerender } = render(<FractionSubtractionSameDenominatorAnimation {...base} progress={0} />);
    expect(screen.getByTestId('fraction-subtraction-same-denominator-stage')).toHaveTextContent('第 1 步：把一个整体平均分成 n=8 份');
    rerender(<FractionSubtractionSameDenominatorAnimation {...base} progress={0.5} />);
    expect(screen.getByTestId('fraction-subtraction-same-denominator-stage')).toHaveTextContent('从 b=7 份中标出要减去的 a=2 份');
    rerender(<FractionSubtractionSameDenominatorAnimation {...base} progress={1} />);
    expect(screen.getByTestId('fraction-subtraction-same-denominator-stage')).toHaveTextContent('第 3 步：减去 a 份后，观察剩下的 b−a 份');
  });

  it('updates the step live without making the static readout live', () => {
    const { rerender } = render(<FractionSubtractionSameDenominatorAnimation {...base} progress={0} />);
    expect(screen.getByTestId('fraction-subtraction-same-denominator-live-status')).toHaveTextContent('第 1 步。参数合法。');
    expect(screen.getByTestId('fraction-subtraction-same-denominator-readout')).not.toHaveAttribute('aria-live');
    rerender(<FractionSubtractionSameDenominatorAnimation {...base} params={{ n: 10, a: 3, b: 8 }} progress={0.5} />);
    expect(screen.getByTestId('fraction-subtraction-same-denominator-stage')).toHaveTextContent('从 b=8 份中标出要减去的 a=3 份');
    expect(screen.getByTestId('fraction-subtraction-same-denominator-live-status')).toHaveTextContent('第 2 步。参数合法。');
  });

  it('reports invalid external params without rounding or rendering an equation', () => {
    const { rerender } = render(<FractionSubtractionSameDenominatorAnimation {...base} params={{ n: 8, a: 3, b: 2 }} progress={1} />);
    expect(screen.getByTestId('fraction-subtraction-same-denominator-error')).toHaveTextContent(/需要 n 在 2 到 12 之间/);
    expect(screen.getByTestId('fraction-subtraction-same-denominator-error')).toHaveTextContent('a=3，b=2');
    expect(screen.getByTestId('fraction-subtraction-same-denominator-live-status')).toHaveTextContent('参数不合法');
    expect(screen.queryByTestId('fraction-subtraction-same-denominator-whole')).not.toBeInTheDocument();
    expect(screen.getByTestId('fraction-subtraction-same-denominator-formula')).toHaveTextContent('结果暂不显示');
    expect(screen.queryByText('2/8 − 3/8 = -1/8')).not.toBeInTheDocument();
    rerender(<FractionSubtractionSameDenominatorAnimation {...base} params={{ n: 13, a: 3, b: 7 }} progress={1} />);
    expect(screen.getByTestId('fraction-subtraction-same-denominator-error')).toHaveTextContent('n=13');
    expect(screen.queryByTestId('fraction-subtraction-same-denominator-whole')).not.toBeInTheDocument();
  });
});
