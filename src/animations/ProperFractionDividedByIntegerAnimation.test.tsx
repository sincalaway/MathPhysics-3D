import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ProperFractionDividedByIntegerAnimation } from './ProperFractionDividedByIntegerAnimation';

const base = { params: { numerator: 2, denominator: 3, divisor: 4 }, progress: 0, quality: 'medium' as const };

describe('ProperFractionDividedByIntegerAnimation', () => {
  it('starts with the original proper fraction and delays the quotient', () => {
    render(<ProperFractionDividedByIntegerAnimation {...base} />);
    expect(screen.getByTestId('proper-fraction-divided-by-integer-stage')).toHaveTextContent('第 1 步：先看原有份额：2/3');
    expect(screen.getAllByTestId('proper-fraction-divided-by-integer-original-part')).toHaveLength(3);
    expect(screen.queryByTestId('proper-fraction-divided-by-integer-subdivision-piece')).not.toBeInTheDocument();
    expect(screen.getByTestId('proper-fraction-divided-by-integer-formula')).toHaveTextContent('先看原份额：2/3');
    expect(screen.getByTestId('proper-fraction-divided-by-integer-live-status')).toHaveTextContent('参数合法');
    expect(screen.getByTestId('proper-fraction-divided-by-integer-accessible-description')).not.toHaveTextContent('结果为 2/12');
  });

  it('subdivides every third into four twelfths and counts eight selected small parts', () => {
    render(<ProperFractionDividedByIntegerAnimation {...base} progress={0.5} />);
    expect(screen.getAllByTestId('proper-fraction-divided-by-integer-subdivision-piece')).toHaveLength(12);
    expect(screen.getByTestId('proper-fraction-divided-by-integer-subdivision-count')).toHaveTextContent('共含 8 个 12 分之一');
    expect(screen.getByTestId('proper-fraction-divided-by-integer-formula')).toHaveTextContent('2/3 = 8/12');
    expect(screen.getByTestId('proper-fraction-divided-by-integer-readout')).toHaveTextContent('第 3 步显示');
    expect(screen.getByTestId('proper-fraction-divided-by-integer-accessible-description')).toHaveTextContent('尚未显示每份结果');
    expect(screen.getByTestId('proper-fraction-divided-by-integer-accessible-description')).not.toHaveTextContent('结果为 2/12');
  });

  it('shows four equal shares with two twelfths in each and leaves the quotient unreduced', () => {
    render(<ProperFractionDividedByIntegerAnimation {...base} progress={1} />);
    expect(screen.getAllByTestId('proper-fraction-divided-by-integer-share-row')).toHaveLength(4);
    expect(screen.getAllByTestId('proper-fraction-divided-by-integer-share-piece')).toHaveLength(8);
    expect(screen.getByTestId('proper-fraction-divided-by-integer-result')).toHaveTextContent('每份结果：2/12（保持未约分）');
    expect(screen.getByTestId('proper-fraction-divided-by-integer-formula')).toHaveTextContent('2/3 ÷ 4 = 2/12');
    expect(screen.getByTestId('proper-fraction-divided-by-integer-readout')).toHaveTextContent('每份（未约分）2/12');
    expect(screen.getByTestId('proper-fraction-divided-by-integer-accessible-description')).toHaveTextContent('每一份有 2 个 12 分之一');
  });

  it('uses the selected number of shares and small pieces for other valid parameters', () => {
    render(<ProperFractionDividedByIntegerAnimation {...base} params={{ numerator: 3, denominator: 4, divisor: 2 }} progress={1} />);
    expect(screen.getAllByTestId('proper-fraction-divided-by-integer-share-row')).toHaveLength(2);
    expect(screen.getAllByTestId('proper-fraction-divided-by-integer-share-piece')).toHaveLength(6);
    expect(screen.getByTestId('proper-fraction-divided-by-integer-formula')).toHaveTextContent('3/4 ÷ 2 = 3/8');
  });

  it('does not draw share rows or report a quotient for an invalid proper fraction', () => {
    render(<ProperFractionDividedByIntegerAnimation {...base} params={{ numerator: 3, denominator: 3, divisor: 4 }} progress={1} />);
    expect(screen.getByTestId('proper-fraction-divided-by-integer-error')).toHaveTextContent('分子 a<b');
    expect(screen.queryByTestId('proper-fraction-divided-by-integer-share-row')).not.toBeInTheDocument();
    expect(screen.queryByTestId('proper-fraction-divided-by-integer-result')).not.toBeInTheDocument();
    expect(screen.getByTestId('proper-fraction-divided-by-integer-formula')).toHaveTextContent('结果暂不显示');
    expect(screen.getByTestId('proper-fraction-divided-by-integer-live-status')).toHaveTextContent('参数不合法');
  });

  it('rejects a huge invalid share count before creating diagram rows', () => {
    render(<ProperFractionDividedByIntegerAnimation {...base} params={{ numerator: 2, denominator: 3, divisor: 1_000_000_000_000 }} progress={1} />);
    expect(screen.getByTestId('proper-fraction-divided-by-integer-error')).toHaveTextContent('分享份数 n≤6');
    expect(screen.queryByTestId('proper-fraction-divided-by-integer-share-row')).not.toBeInTheDocument();
    expect(screen.getByTestId('proper-fraction-divided-by-integer-formula')).toHaveTextContent('结果暂不显示');
  });
});
