import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { FractionAdditionSameDenominatorAnimation } from './FractionAdditionSameDenominatorAnimation';
import type { AnimationProps } from './types';

const base: AnimationProps = { params: { n: 8, a: 3, b: 2 }, progress: 0, quality: 'medium' };

describe('FractionAdditionSameDenominatorAnimation', () => {
  it('uses the external params and exposes the 3/8 + 2/8 model', () => {
    const { rerender } = render(<FractionAdditionSameDenominatorAnimation {...base} progress={1} />);
    expect(screen.getByRole('img', { name: /一个整体平均分成 8 份.*标出 3 份和 2 份.*3\/8 加 2\/8 等于 5\/8/ })).toBeInTheDocument();
    expect(screen.getByTestId('fraction-addition-same-denominator-formula')).toHaveTextContent('3/8 + 2/8 = 5/8');
    rerender(<FractionAdditionSameDenominatorAnimation {...base} params={{ n: 6, a: 1, b: 4 }} progress={1} />);
    expect(screen.getByTestId('fraction-addition-same-denominator-formula')).toHaveTextContent('1/6 + 4/6 = 5/6');
    expect(screen.queryByRole('slider')).not.toBeInTheDocument();
  });

  it('preserves zero numerators and endpoint values', () => {
    const { rerender } = render(<FractionAdditionSameDenominatorAnimation {...base} params={{ n: 8, a: 0, b: 0 }} progress={1} />);
    expect(screen.getByTestId('fraction-addition-same-denominator-formula')).toHaveTextContent('0/8 + 0/8 = 0/8');
    rerender(<FractionAdditionSameDenominatorAnimation {...base} params={{ n: 8, a: 8, b: 0 }} progress={1} />);
    expect(screen.getByTestId('fraction-addition-same-denominator-formula')).toHaveTextContent('8/8 + 0/8 = 8/8');
    expect(screen.getByTestId('fraction-addition-same-denominator-whole')).toBeInTheDocument();
  });

  it('shows all three explanatory stages', () => {
    const { rerender } = render(<FractionAdditionSameDenominatorAnimation {...base} progress={0} />);
    expect(screen.getByTestId('fraction-addition-same-denominator-stage')).toHaveTextContent('第 1 步：同一个整体平均分成 n=8 份');
    rerender(<FractionAdditionSameDenominatorAnimation {...base} progress={0.5} />);
    expect(screen.getByTestId('fraction-addition-same-denominator-stage')).toHaveTextContent('第 2 步：标出 a=3 份和 b=2 份');
    rerender(<FractionAdditionSameDenominatorAnimation {...base} progress={1} />);
    expect(screen.getByTestId('fraction-addition-same-denominator-stage')).toHaveTextContent('第 3 步');
  });

  it('updates stage values with rerender without making the static readout live', () => {
    const { rerender } = render(<FractionAdditionSameDenominatorAnimation {...base} progress={0} />);
    expect(screen.getByTestId('fraction-addition-same-denominator-live-status')).toHaveTextContent('第 1 步。参数合法。');
    expect(screen.getByTestId('fraction-addition-same-denominator-readout')).not.toHaveAttribute('aria-live');
    rerender(<FractionAdditionSameDenominatorAnimation {...base} params={{ n: 10, a: 4, b: 3 }} progress={0} />);
    expect(screen.getByTestId('fraction-addition-same-denominator-stage')).toHaveTextContent('同一个整体平均分成 n=10 份');
    rerender(<FractionAdditionSameDenominatorAnimation {...base} params={{ n: 10, a: 4, b: 3 }} progress={0.5} />);
    expect(screen.getByTestId('fraction-addition-same-denominator-stage')).toHaveTextContent('标出 a=4 份和 b=3 份');
    expect(screen.getByTestId('fraction-addition-same-denominator-live-status')).toHaveTextContent('第 2 步。参数合法。');
  });

  it('reports invalid external params without rounding or rendering an equation', () => {
    const { rerender } = render(<FractionAdditionSameDenominatorAnimation {...base} params={{ n: 2, a: 1.5, b: 1 }} progress={1} />);
    expect(screen.getByTestId('fraction-addition-same-denominator-error')).toHaveTextContent(/参数不合法/);
    expect(screen.getByTestId('fraction-addition-same-denominator-error')).toHaveTextContent('a=1.5');
    expect(screen.getByTestId('fraction-addition-same-denominator-live-status')).toHaveTextContent('参数不合法');
    expect(screen.queryByTestId('fraction-addition-same-denominator-whole')).not.toBeInTheDocument();
    expect(screen.getByTestId('fraction-addition-same-denominator-formula')).toHaveTextContent('结果暂不显示');
    expect(screen.queryByText('1/2 + 1/2 = 2/2')).not.toBeInTheDocument();
    rerender(<FractionAdditionSameDenominatorAnimation {...base} params={{ n: 13, a: 3, b: 2 }} progress={1} />);
    expect(screen.getByTestId('fraction-addition-same-denominator-error')).toHaveTextContent('n=13');
    expect(screen.queryByTestId('fraction-addition-same-denominator-whole')).not.toBeInTheDocument();
  });
});
