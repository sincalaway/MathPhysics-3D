import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import PrimaryRangeAnimation from './PrimaryRangeAnimation';
import type { AnimationProps } from './types';

const props: AnimationProps = { params: {}, progress: 0, quality: 'medium' };

describe('PrimaryRangeAnimation', () => {
  it('reveals fixed records, endpoints, range calculations, and the equal-endpoint comparison in order', () => {
    const { rerender } = render(<PrimaryRangeAnimation {...props} />);
    expect(screen.getByTestId('primary-range-step')).toHaveTextContent('第 1 步');
    expect(screen.getAllByTestId('primary-range-case')).toHaveLength(3);
    expect(screen.queryAllByTestId('primary-range-record-point')).toHaveLength(0);
    expect(screen.queryAllByTestId('primary-range-result')).toHaveLength(0);

    rerender(<PrimaryRangeAnimation {...props} progress={0.25} />);
    expect(screen.getByTestId('primary-range-step')).toHaveTextContent('第 2 步');
    expect(screen.getAllByTestId('primary-range-record-point')).toHaveLength(15);
    expect(screen.getAllByTestId('primary-range-endpoints').map((item) => [
      item.getAttribute('data-case'), item.getAttribute('data-minimum'), item.getAttribute('data-maximum'),
    ])).toEqual([
      ['same-a', '4', '16'], ['same-b', '4', '16'], ['narrower', '6', '11'],
    ]);
    expect(screen.getAllByTestId('primary-range-record-point').filter((item) => item.getAttribute('data-endpoint') !== 'none'))
      .toHaveLength(8);

    rerender(<PrimaryRangeAnimation {...props} progress={0.5} />);
    expect(screen.getByTestId('primary-range-step')).toHaveTextContent('第 3 步');
    expect(screen.getAllByTestId('primary-range-result').map((item) => [
      item.getAttribute('data-case'), item.getAttribute('data-minimum'), item.getAttribute('data-maximum'), item.getAttribute('data-range'), item.textContent,
    ])).toEqual([
      ['same-a', '4', '16', '12', 'R = xₘₐₓ − xₘᵢₙ = 16 − 4 = 12'],
      ['same-b', '4', '16', '12', 'R = xₘₐₓ − xₘᵢₙ = 16 − 4 = 12'],
      ['narrower', '6', '11', '5', 'R = xₘₐₓ − xₘᵢₙ = 11 − 6 = 5'],
    ]);

    rerender(<PrimaryRangeAnimation {...props} progress={1} />);
    expect(screen.getByTestId('primary-range-step')).toHaveTextContent('第 4 步');
    expect(screen.getByRole('img', { name: /记录 A 与 B 的端点相同，极差都为 12/ })).toBeInTheDocument();
    expect(screen.getByTestId('primary-range-progress')).toHaveTextContent('前两组端点相同但内部记录不同');
    expect(screen.getByText(/极差只由两端决定/)).toBeInTheDocument();
  });

  it('clamps non-finite progress to the first step', () => {
    render(<PrimaryRangeAnimation {...props} progress={Number.NaN} />);
    expect(screen.getByTestId('primary-range-step')).toHaveTextContent('第 1 步');
    expect(screen.getByTestId('primary-range-progress')).toHaveTextContent('先展示三组固定整数记录');
  });
});
