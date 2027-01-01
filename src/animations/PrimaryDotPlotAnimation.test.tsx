import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import PrimaryDotPlotAnimation from './PrimaryDotPlotAnimation';
import type { AnimationProps } from './types';

const props: AnimationProps = { params: {}, progress: 0, quality: 'medium' };

describe('PrimaryDotPlotAnimation', () => {
  it('逐条显示一个观测点，相同整数值的点垂直堆叠，最后读出五个频数', () => {
    const { rerender } = render(<PrimaryDotPlotAnimation {...props} />);
    const chart = screen.getByRole('img', { name: /点图，横轴是 0 到 4 次的整数刻度.*当前显示 0 条/ });
    expect(chart).toBeInTheDocument();
    expect(screen.getByTestId('dot-plot-step')).toHaveTextContent('第 1 步');
    expect(screen.queryAllByTestId('dot-plot-dot')).toHaveLength(0);

    rerender(<PrimaryDotPlotAnimation {...props} progress={0.5} />);
    expect(screen.getByTestId('dot-plot-step')).toHaveTextContent('第 2 步');
    expect(screen.getAllByTestId('dot-plot-dot').map((dot) => [
      dot.getAttribute('data-value'),
      dot.getAttribute('data-stack-index'),
    ])).toEqual([
      ['0', '0'], ['1', '0'], ['1', '1'], ['2', '0'], ['2', '1'], ['2', '2'],
    ]);

    rerender(<PrimaryDotPlotAnimation {...props} progress={1} />);
    expect(screen.getByTestId('dot-plot-step')).toHaveTextContent('第 4 步');
    expect(screen.getAllByTestId('dot-plot-dot')).toHaveLength(12);
    expect(screen.getByRole('img', { name: /完整记录的频数：0 次 1 条；1 次 2 条；2 次 4 条；3 次 2 条；4 次 3 条/ })).toBeInTheDocument();
    expect(screen.getAllByTestId('dot-plot-frequency').map((bin) => [
      bin.getAttribute('data-value'),
      bin.getAttribute('data-frequency'),
    ])).toEqual([['0', '1'], ['1', '2'], ['2', '4'], ['3', '2'], ['4', '3']]);
    expect(screen.getByTestId('dot-plot-progress')).toHaveTextContent('已显示 12 条记录');
  });
});
