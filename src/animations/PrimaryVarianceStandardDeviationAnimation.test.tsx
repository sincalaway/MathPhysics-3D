import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import PrimaryVarianceStandardDeviationAnimation from './PrimaryVarianceStandardDeviationAnimation';
import type { AnimationProps } from './types';

const props: AnimationProps = { params: {}, progress: 0, quality: 'medium' };

describe('PrimaryVarianceStandardDeviationAnimation', () => {
  it('reveals fixed records, means, deviations, squared deviations, and population results in order', () => {
    const { rerender } = render(<PrimaryVarianceStandardDeviationAnimation {...props} />);
    expect(screen.getByTestId('primary-variance-step')).toHaveTextContent('第 1 步');
    expect(screen.getAllByTestId('primary-variance-case')).toHaveLength(3);
    expect(screen.getAllByTestId('primary-variance-record').map((item) => item.getAttribute('data-value')))
      .toEqual(['1', '1', '3', '3', '0', '0', '4', '4', '2', '2', '2', '2']);
    expect(screen.queryAllByTestId('primary-variance-mean')).toHaveLength(0);
    expect(screen.queryAllByTestId('primary-variance-deviation')).toHaveLength(0);
    expect(screen.queryAllByTestId('primary-variance-square')).toHaveLength(0);
    expect(screen.queryAllByTestId('primary-variance-result')).toHaveLength(0);

    rerender(<PrimaryVarianceStandardDeviationAnimation {...props} progress={0.2} />);
    expect(screen.getByTestId('primary-variance-step')).toHaveTextContent('第 2 步');
    expect(screen.getAllByTestId('primary-variance-mean').map((item) => [item.getAttribute('data-case'), item.getAttribute('data-value')]))
      .toEqual([['narrower-spread', '2'], ['wider-spread', '2'], ['no-spread', '2']]);

    rerender(<PrimaryVarianceStandardDeviationAnimation {...props} progress={0.4} />);
    expect(screen.getByTestId('primary-variance-step')).toHaveTextContent('第 3 步');
    expect(screen.getAllByTestId('primary-variance-deviation').map((item) => [item.getAttribute('data-case'), item.getAttribute('data-value')]))
      .toEqual([
        ['narrower-spread', '-1'], ['narrower-spread', '-1'], ['narrower-spread', '1'], ['narrower-spread', '1'],
        ['wider-spread', '-2'], ['wider-spread', '-2'], ['wider-spread', '2'], ['wider-spread', '2'],
        ['no-spread', '0'], ['no-spread', '0'], ['no-spread', '0'], ['no-spread', '0'],
      ]);
    expect(screen.queryAllByTestId('primary-variance-square')).toHaveLength(0);

    rerender(<PrimaryVarianceStandardDeviationAnimation {...props} progress={0.6} />);
    expect(screen.getByTestId('primary-variance-step')).toHaveTextContent('第 4 步');
    expect(screen.getAllByTestId('primary-variance-square').map((item) => [item.getAttribute('data-case'), item.getAttribute('data-value')]))
      .toEqual([
        ...Array.from({ length: 4 }, () => ['narrower-spread', '1']),
        ...Array.from({ length: 4 }, () => ['wider-spread', '4']),
        ...Array.from({ length: 4 }, () => ['no-spread', '0']),
      ]);
    expect(screen.queryAllByTestId('primary-variance-result')).toHaveLength(0);

    rerender(<PrimaryVarianceStandardDeviationAnimation {...props} progress={1} />);
    expect(screen.getByTestId('primary-variance-step')).toHaveTextContent('第 5 步');
    expect(screen.getAllByTestId('primary-variance-result').map((item) => [
      item.getAttribute('data-case'), item.getAttribute('data-variance'), item.getAttribute('data-standard-deviation'), item.textContent,
    ])).toEqual([
      ['narrower-spread', '1', '1', 'σ² = (1 + 1 + 1 + 1) ÷ 4 = 1σ = √1 = 1'],
      ['wider-spread', '4', '2', 'σ² = (4 + 4 + 4 + 4) ÷ 4 = 4σ = √4 = 2'],
      ['no-spread', '0', '0', 'σ² = (0 + 0 + 0 + 0) ÷ 4 = 0σ = √0 = 0'],
    ]);
    expect(screen.getByRole('img', { name: /三组方差分别为 1、4、0，标准差分别为 1、2、0/ })).toBeInTheDocument();
    expect(screen.getByTestId('primary-variance-progress')).toHaveTextContent('方差，依次为 1、4、0');
    expect(screen.getByText(/方差单位是原单位的平方/)).toBeInTheDocument();
  });

  it('clamps non-finite progress to the first stage', () => {
    render(<PrimaryVarianceStandardDeviationAnimation {...props} progress={Number.NaN} />);
    expect(screen.getByTestId('primary-variance-step')).toHaveTextContent('第 1 步');
    expect(screen.getByTestId('primary-variance-progress')).toHaveTextContent('展示三组各四条固定整数记录');
  });
});
