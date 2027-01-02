import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import PrimaryMeanAbsoluteDeviationAnimation from './PrimaryMeanAbsoluteDeviationAnimation';
import type { AnimationProps } from './types';

const props: AnimationProps = { params: {}, progress: 0, quality: 'medium' };

describe('PrimaryMeanAbsoluteDeviationAnimation', () => {
  it('reveals fixed records, arithmetic means, absolute deviations, and MAD results in order', () => {
    const { rerender } = render(<PrimaryMeanAbsoluteDeviationAnimation {...props} />);
    expect(screen.getByTestId('primary-mad-step')).toHaveTextContent('第 1 步');
    expect(screen.getAllByTestId('primary-mad-case')).toHaveLength(2);
    expect(screen.getAllByTestId('primary-mad-record').map((item) => item.getAttribute('data-value')))
      .toEqual(['2', '4', '4', '6', '1', '3', '5', '7']);
    expect(screen.queryAllByTestId('primary-mad-mean')).toHaveLength(0);
    expect(screen.queryAllByTestId('primary-mad-deviation')).toHaveLength(0);
    expect(screen.queryAllByTestId('primary-mad-result')).toHaveLength(0);

    rerender(<PrimaryMeanAbsoluteDeviationAnimation {...props} progress={0.25} />);
    expect(screen.getByTestId('primary-mad-step')).toHaveTextContent('第 2 步');
    expect(screen.getAllByTestId('primary-mad-mean').map((item) => [item.getAttribute('data-case'), item.getAttribute('data-value')]))
      .toEqual([['even-around-mean', '4'], ['symmetric-spread', '4']]);
    expect(screen.queryAllByTestId('primary-mad-deviation')).toHaveLength(0);

    rerender(<PrimaryMeanAbsoluteDeviationAnimation {...props} progress={0.5} />);
    expect(screen.getByTestId('primary-mad-step')).toHaveTextContent('第 3 步');
    expect(screen.getAllByTestId('primary-mad-deviation').map((item) => [item.getAttribute('data-case'), item.getAttribute('data-value')]))
      .toEqual([
        ['even-around-mean', '2'], ['even-around-mean', '0'], ['even-around-mean', '0'], ['even-around-mean', '2'],
        ['symmetric-spread', '3'], ['symmetric-spread', '1'], ['symmetric-spread', '1'], ['symmetric-spread', '3'],
      ]);
    expect(screen.queryAllByTestId('primary-mad-result')).toHaveLength(0);

    rerender(<PrimaryMeanAbsoluteDeviationAnimation {...props} progress={1} />);
    expect(screen.getByTestId('primary-mad-step')).toHaveTextContent('第 4 步');
    expect(screen.getAllByTestId('primary-mad-result').map((item) => [
      item.getAttribute('data-case'), item.getAttribute('data-mean'), item.getAttribute('data-mad'), item.textContent,
    ])).toEqual([
      ['even-around-mean', '4', '1', 'MAD = (2 + 0 + 0 + 2) ÷ 4 = 1'],
      ['symmetric-spread', '4', '2', 'MAD = (3 + 1 + 1 + 3) ÷ 4 = 2'],
    ]);
    expect(screen.getByRole('img', { name: /第一组绝对偏差为 2、0、0、2；第二组为 3、1、1、3/ })).toBeInTheDocument();
    expect(screen.getByTestId('primary-mad-progress')).toHaveTextContent('以算术平均数为中心的平均绝对偏差分别为 1 和 2');
    expect(screen.getByText(/不是中位绝对偏差/)).toBeInTheDocument();
  });

  it('clamps non-finite progress to the first stage', () => {
    render(<PrimaryMeanAbsoluteDeviationAnimation {...props} progress={Number.NaN} />);
    expect(screen.getByTestId('primary-mad-step')).toHaveTextContent('第 1 步');
    expect(screen.getByTestId('primary-mad-progress')).toHaveTextContent('显示两组各四条固定虚构整数记录');
  });
});
