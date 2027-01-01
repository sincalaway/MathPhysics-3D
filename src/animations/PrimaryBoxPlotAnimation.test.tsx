import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import PrimaryBoxPlotAnimation from './PrimaryBoxPlotAnimation';
import type { AnimationProps } from './types';

const props: AnimationProps = { params: {}, progress: 0, quality: 'medium' };

describe('PrimaryBoxPlotAnimation', () => {
  it('依次展示排序、中位数分半、四分位数和五数概括', () => {
    const { rerender } = render(<PrimaryBoxPlotAnimation {...props} />);
    expect(screen.getByTestId('primary-box-plot-step')).toHaveTextContent('第 1 步');
    expect(screen.getAllByTestId('primary-box-plot-record')).toHaveLength(7);
    expect(screen.getAllByTestId('primary-box-plot-sorted-value').map((item) => item.getAttribute('data-value'))).toEqual(['2', '3', '4', '5', '7', '9', '11']);
    expect(screen.queryByTestId('primary-box-plot-halves')).not.toBeInTheDocument();

    rerender(<PrimaryBoxPlotAnimation {...props} progress={0.3} />);
    expect(screen.getByTestId('primary-box-plot-step')).toHaveTextContent('第 2 步');
    expect(screen.getByTestId('primary-box-plot-halves')).toHaveTextContent('Q₂ = 5');
    expect(screen.getByTestId('primary-box-plot-progress')).toHaveTextContent('总体中位数 Q₂=5');

    rerender(<PrimaryBoxPlotAnimation {...props} progress={0.6} />);
    expect(screen.getByTestId('primary-box-plot-step')).toHaveTextContent('第 3 步');
    expect(screen.getByTestId('primary-box-plot-quartiles')).toHaveTextContent('Q₁ = 3，Q₃ = 9');

    rerender(<PrimaryBoxPlotAnimation {...props} progress={1} />);
    expect(screen.getByTestId('primary-box-plot-step')).toHaveTextContent('第 4 步');
    expect(screen.getByTestId('primary-box-plot-box')).toHaveAttribute('data-q1', '3');
    expect(screen.getByTestId('primary-box-plot-box')).toHaveAttribute('data-q3', '9');
    expect(screen.getByTestId('primary-box-plot-median')).toHaveAttribute('data-value', '5');
    expect(screen.getAllByTestId('primary-box-plot-mark').map((mark) => [
      mark.getAttribute('data-summary-key'), mark.getAttribute('data-value'),
    ])).toEqual([
      ['minimum', '2'], ['q1', '3'], ['median', '5'], ['q3', '9'], ['maximum', '11'],
    ]);
    expect(screen.getAllByTestId('primary-box-plot-summary-value').map((item) => item.getAttribute('data-value'))).toEqual(['2', '3', '5', '9', '11']);
    expect(screen.getByRole('img', { name: /五数概括依次为最小值 2、Q₁ 3、Q₂ 5、Q₃ 9、最大值 11/ })).toBeInTheDocument();
  });

  it('将非有限进度安全归零', () => {
    render(<PrimaryBoxPlotAnimation {...props} progress={Number.NaN} />);
    expect(screen.getByTestId('primary-box-plot-step')).toHaveTextContent('第 1 步');
    expect(screen.getByTestId('primary-box-plot-progress')).toHaveTextContent('排序后数据为 2、3、4、5、7、9、11');
  });
});
