import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import PrimaryInterquartileRangeAnimation from './PrimaryInterquartileRangeAnimation';
import type { AnimationProps } from './types';

const props: AnimationProps = { params: {}, progress: 0, quality: 'medium' };

describe('PrimaryInterquartileRangeAnimation', () => {
  it('reveals fixed records, sorted halves, quartiles, and IQR calculations in order', () => {
    const { rerender } = render(<PrimaryInterquartileRangeAnimation {...props} />);
    expect(screen.getByTestId('primary-iqr-step')).toHaveTextContent('第 1 步');
    expect(screen.getAllByTestId('primary-iqr-case')).toHaveLength(2);
    expect(screen.getAllByTestId('primary-iqr-record')).toHaveLength(15);
    expect(screen.queryAllByTestId('primary-iqr-q1')).toHaveLength(0);
    expect(screen.queryAllByTestId('primary-iqr-result')).toHaveLength(0);

    rerender(<PrimaryInterquartileRangeAnimation {...props} progress={0.25} />);
    expect(screen.getByTestId('primary-iqr-step')).toHaveTextContent('第 2 步');
    expect(screen.getAllByTestId('primary-iqr-record').slice(0, 7).map((item) => item.getAttribute('data-value')))
      .toEqual(['3', '5', '6', '9', '12', '14', '18']);
    expect(screen.getAllByTestId('primary-iqr-record').slice(7).map((item) => item.getAttribute('data-value')))
      .toEqual(['2', '4', '6', '7', '9', '10', '12', '14']);

    rerender(<PrimaryInterquartileRangeAnimation {...props} progress={0.5} />);
    expect(screen.getByTestId('primary-iqr-step')).toHaveTextContent('第 3 步');
    expect(screen.getAllByTestId('primary-iqr-q1').map((item) => [item.getAttribute('data-case'), item.getAttribute('data-value')]))
      .toEqual([['odd', '5'], ['even', '5']]);
    expect(screen.getAllByTestId('primary-iqr-q3').map((item) => [item.getAttribute('data-case'), item.getAttribute('data-value')]))
      .toEqual([['odd', '14'], ['even', '11']]);
    expect(screen.getAllByTestId('primary-iqr-record').filter((item) => item.getAttribute('data-half') === 'excluded-median'))
      .toHaveLength(1);
    expect(screen.queryAllByTestId('primary-iqr-result')).toHaveLength(0);

    rerender(<PrimaryInterquartileRangeAnimation {...props} progress={1} />);
    expect(screen.getByTestId('primary-iqr-step')).toHaveTextContent('第 4 步');
    expect(screen.getAllByTestId('primary-iqr-result').map((item) => [
      item.getAttribute('data-case'), item.getAttribute('data-q1'), item.getAttribute('data-q3'), item.getAttribute('data-iqr'), item.textContent,
    ])).toEqual([
      ['odd', '5', '14', '9', 'IQR = Q₃ − Q₁ = 14 − 5 = 9'],
      ['even', '5', '11', '6', 'IQR = Q₃ − Q₁ = 11 − 5 = 6'],
    ]);
    expect(screen.getByRole('img', { name: /奇数记录 Q1 为 5、Q3 为 14/ })).toBeInTheDocument();
    expect(screen.getByTestId('primary-iqr-progress')).toHaveTextContent('IQR=Q3-Q1，分别为 9 和 6');
    expect(screen.getByText(/不同四分位数约定可能给出不同结果/)).toBeInTheDocument();
  });

  it('clamps non-finite progress to the first stage', () => {
    render(<PrimaryInterquartileRangeAnimation {...props} progress={Number.NaN} />);
    expect(screen.getByTestId('primary-iqr-step')).toHaveTextContent('第 1 步');
    expect(screen.getByTestId('primary-iqr-progress')).toHaveTextContent('展示 7 条和 8 条固定虚构整数记录');
  });
});
