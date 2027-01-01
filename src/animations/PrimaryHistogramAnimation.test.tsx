import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import PrimaryHistogramAnimation from './PrimaryHistogramAnimation';
import type { AnimationProps } from './types';

const props: AnimationProps = { params: {}, progress: 0, quality: 'medium' };

describe('PrimaryHistogramAnimation', () => {
  it('以等宽相邻矩形表示区间频数，且最终频数覆盖全部20条记录', () => {
    const { rerender } = render(<PrimaryHistogramAnimation {...props} />);
    expect(screen.getByTestId('primary-histogram-step')).toHaveTextContent('第 1 步');
    expect(screen.getAllByTestId('primary-histogram-bar').map((bar) => bar.getAttribute('data-frequency'))).toEqual(['0', '0', '0', '0']);
    expect(screen.getByRole('img', { name: /四个等宽相邻区间分别为 0 至小于 5、5 至小于 10、10 至小于 15、15 至小于 20/ })).toBeInTheDocument();

    rerender(<PrimaryHistogramAnimation {...props} progress={0.5} />);
    expect(screen.getByTestId('primary-histogram-step')).toHaveTextContent('第 2 步');
    const partialFrequencies = screen.getAllByTestId('primary-histogram-bar').map((bar) => Number(bar.getAttribute('data-frequency')));
    expect(partialFrequencies.reduce((sum, frequency) => sum + frequency, 0)).toBeGreaterThan(0);
    expect(partialFrequencies.reduce((sum, frequency) => sum + frequency, 0)).toBeLessThan(20);

    rerender(<PrimaryHistogramAnimation {...props} progress={0.8} />);
    expect(screen.getByTestId('primary-histogram-step')).toHaveTextContent('第 3 步');
    expect(screen.getAllByTestId('primary-histogram-bar').map((bar) => bar.getAttribute('data-frequency'))).toEqual(['4', '5', '6', '5']);
    expect(screen.getAllByTestId('primary-histogram-bar').map((bar) => Number(bar.getAttribute('data-height')))).toEqual([88, 110, 132, 110]);

    rerender(<PrimaryHistogramAnimation {...props} progress={1} />);
    expect(screen.getByTestId('primary-histogram-step')).toHaveTextContent('第 4 步');
    expect(screen.getByRole('img', { name: /完整区间频数：0–<5 分钟 4 条；5–<10 分钟 5 条；10–<15 分钟 6 条；15–<20 分钟 5 条；频数合计 20 条/ })).toBeInTheDocument();
    expect(screen.getAllByTestId('primary-histogram-frequency').map((bin) => [
      bin.getAttribute('data-bin-index'),
      bin.getAttribute('data-frequency'),
    ])).toEqual([['0', '4'], ['1', '5'], ['2', '6'], ['3', '5']]);
    expect(screen.getByTestId('primary-histogram-progress')).toHaveTextContent('已分组 20 条记录');
    expect(screen.getByTestId('primary-histogram-progress')).toHaveTextContent('总频数 20 条');
  });

  it('将非有限进度安全归零', () => {
    render(<PrimaryHistogramAnimation {...props} progress={Number.NaN} />);
    expect(screen.getByTestId('primary-histogram-step')).toHaveTextContent('第 1 步');
    expect(screen.getByTestId('primary-histogram-progress')).toHaveTextContent('已分组 0 条记录');
  });
});
