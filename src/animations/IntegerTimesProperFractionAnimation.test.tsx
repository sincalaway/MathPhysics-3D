import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { IntegerTimesProperFractionAnimation } from './IntegerTimesProperFractionAnimation';

const base = { params: { multiplier: 4, numerator: 2, denominator: 5 }, progress: 0, quality: 'medium' as const };

describe('IntegerTimesProperFractionAnimation', () => {
  it('starts by showing one equal group and does not announce a final product yet', () => {
    render(<IntegerTimesProperFractionAnimation {...base} />);
    expect(screen.getByTestId('integer-times-proper-fraction-stage')).toHaveTextContent('第 1 步：先看一组');
    expect(screen.getAllByTestId('integer-times-proper-fraction-repeated-group')).toHaveLength(1);
    expect(screen.getByTestId('integer-times-proper-fraction-formula')).toHaveTextContent('先看一组：2/5');
    expect(screen.getByTestId('integer-times-proper-fraction-live-status')).toHaveTextContent('参数合法');
  });

  it('shows all four equal groups and counts eight equal fifths', () => {
    render(<IntegerTimesProperFractionAnimation {...base} progress={0.5} />);
    expect(screen.getAllByTestId('integer-times-proper-fraction-repeated-group')).toHaveLength(4);
    expect(screen.getByTestId('integer-times-proper-fraction-count')).toHaveTextContent('4 组 × 每组 2 份 = 8 个 5 分之一');
    expect(screen.getByTestId('integer-times-proper-fraction-formula')).toHaveTextContent('4×(2/5) = 2/5 + 2/5 + 2/5 + 2/5');
    expect(screen.getByTestId('integer-times-proper-fraction-readout')).toHaveTextContent('第 3 步显示');
  });

  it('regroups repeated parts into an unreduced improper fraction and a mixed number', () => {
    render(<IntegerTimesProperFractionAnimation {...base} progress={1} />);
    expect(screen.getByTestId('integer-times-proper-fraction-result')).toHaveTextContent('未约分结果：8/5；按每 5 份合成一个整体：1 3/5');
    expect(screen.getAllByTestId('integer-times-proper-fraction-result-unit')).toHaveLength(2);
    expect(screen.getByTestId('integer-times-proper-fraction-formula')).toHaveTextContent('8/5 = 1 3/5');
    expect(screen.getByTestId('integer-times-proper-fraction-accessible-description')).toHaveTextContent('8/5，即 1 3/5');
  });

  it('keeps exact whole results as an integer without adding a fractional remainder', () => {
    render(<IntegerTimesProperFractionAnimation {...base} params={{ multiplier: 6, numerator: 2, denominator: 3 }} progress={1} />);
    expect(screen.getByTestId('integer-times-proper-fraction-result')).toHaveTextContent('12/3；按每 3 份合成一个整体：4');
    expect(screen.getByTestId('integer-times-proper-fraction-readout')).toHaveTextContent('未约分假分数12/3带分数或整数4');
  });

  it('does not draw or report a result outside the proper-fraction bounds', () => {
    render(<IntegerTimesProperFractionAnimation {...base} params={{ multiplier: 4, numerator: 5, denominator: 5 }} progress={1} />);
    expect(screen.getByTestId('integer-times-proper-fraction-error')).toHaveTextContent('分子需为 1 到分母减 1');
    expect(screen.queryByTestId('integer-times-proper-fraction-repeated-group')).not.toBeInTheDocument();
    expect(screen.queryByTestId('integer-times-proper-fraction-result')).not.toBeInTheDocument();
    expect(screen.getByTestId('integer-times-proper-fraction-formula')).toHaveTextContent('结果暂不显示');
    expect(screen.getByTestId('integer-times-proper-fraction-live-status')).toHaveTextContent('参数不合法');
  });

  it('does not allocate repeated terms for a huge invalid multiplier', () => {
    render(<IntegerTimesProperFractionAnimation {...base} params={{ multiplier: 1_000_000_000_000, numerator: 2, denominator: 5 }} progress={1} />);
    expect(screen.getByTestId('integer-times-proper-fraction-error')).toHaveTextContent('整数倍数需为 1–6');
    expect(screen.getByTestId('integer-times-proper-fraction-formula')).toHaveTextContent('结果暂不显示');
  });
});
