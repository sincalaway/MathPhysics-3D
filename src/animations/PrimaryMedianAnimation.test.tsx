import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import PrimaryMedianAnimation from './PrimaryMedianAnimation';
import type { AnimationProps } from './types';

const props: AnimationProps = { params: {}, progress: 0, quality: 'medium' };

describe('PrimaryMedianAnimation', () => {
  it('sorts both fixed sets, highlights the middle value(s), then reports the median', () => {
    const { rerender } = render(<PrimaryMedianAnimation {...props} />);
    expect(screen.getByTestId('primary-median-step')).toHaveTextContent('第 1 步');
    expect(screen.getAllByTestId('primary-median-case')).toHaveLength(2);
    expect(screen.getAllByTestId('primary-median-value').map((item) => item.getAttribute('data-value'))).toEqual([
      '12', '5', '8', '7', '5', '9', '14', '10', '2', '7', '4', '12', '6',
    ]);
    expect(screen.queryAllByTestId('primary-median-middle')).toHaveLength(0);

    rerender(<PrimaryMedianAnimation {...props} progress={0.25} />);
    expect(screen.getByTestId('primary-median-step')).toHaveTextContent('第 2 步');
    expect(screen.getAllByTestId('primary-median-value').map((item) => item.getAttribute('data-value'))).toEqual([
      '5', '5', '7', '8', '9', '12', '14', '2', '4', '6', '7', '10', '12',
    ]);

    rerender(<PrimaryMedianAnimation {...props} progress={0.5} />);
    expect(screen.getByTestId('primary-median-step')).toHaveTextContent('第 3 步');
    expect(screen.getAllByTestId('primary-median-middle').map((item) => [
      item.closest('[data-testid="primary-median-value"]')?.getAttribute('data-case'),
      item.closest('[data-testid="primary-median-value"]')?.getAttribute('data-value'),
    ])).toEqual([['odd', '8'], ['even', '6'], ['even', '7']]);
    expect(screen.getAllByTestId('primary-median-middle-label').map((item) => item.textContent)).toEqual([
      '第 4 项是唯一的中央值', '第 3、4 项是两个中央值',
    ]);

    rerender(<PrimaryMedianAnimation {...props} progress={1} />);
    expect(screen.getByTestId('primary-median-step')).toHaveTextContent('第 4 步');
    expect(screen.getAllByTestId('primary-median-result').map((item) => [
      item.getAttribute('data-case'), item.getAttribute('data-median'), item.textContent,
    ])).toEqual([
      ['odd', '8', '中位数 M = 8'],
      ['even', '6.5', '中位数 M = (6 + 7) ÷ 2 = 6.5'],
    ]);
    expect(screen.getByRole('img', { name: /奇数记录中位数为 8；偶数记录中位数为 \(6\+7\)\/2=6\.5/ })).toBeInTheDocument();
    expect(screen.getByTestId('primary-median-progress')).toHaveTextContent('中位数分别为8和6.5');
  });

  it('clamps non-finite progress to the first step', () => {
    render(<PrimaryMedianAnimation {...props} progress={Number.NaN} />);
    expect(screen.getByTestId('primary-median-step')).toHaveTextContent('第 1 步');
    expect(screen.getByTestId('primary-median-progress')).toHaveTextContent('显示两组固定虚构整数记录');
  });
});
