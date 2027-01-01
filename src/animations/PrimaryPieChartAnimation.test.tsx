import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import PrimaryPieChartAnimation from './PrimaryPieChartAnimation';

describe('固定分类扇形图动画', () => {
  it('先呈现代表 16 人整体的空白圆，并保留互斥完整数据的类别图例', () => {
    render(<PrimaryPieChartAnimation params={{}} progress={0} quality="medium" />);
    expect(screen.getByTestId('primary-pie-chart-step')).toHaveTextContent('第 1 步');
    expect(screen.getByTestId('primary-pie-chart-stage')).toHaveAttribute('role', 'region');
    expect(screen.getByRole('img', { name: /整圆代表 16 名学生.*每人恰好选一种活动，四类互斥且完整/ })).toBeInTheDocument();
    expect(screen.queryByTestId('primary-pie-chart-sector')).not.toBeInTheDocument();
    expect(screen.getAllByTestId('primary-pie-chart-legend-item')).toHaveLength(4);
    expect(screen.getByTestId('primary-pie-chart-readout')).toHaveTextContent('读书 · 8 人');
  });

  it('在最后一步前逐个揭示扇形，而不是把图表动画当作随机试验', () => {
    render(<PrimaryPieChartAnimation params={{}} progress={0.8} quality="medium" />);
    expect(screen.getByTestId('primary-pie-chart-step')).toHaveTextContent('第 4 步');
    expect(screen.getAllByTestId('primary-pie-chart-sector')).toHaveLength(1);
    expect(screen.getByTestId('primary-pie-chart-sector')).toHaveAttribute('data-category', 'reading');
    const readingCategory = screen.getAllByTestId('primary-pie-chart-category')
      .find((category) => category.getAttribute('data-category') === 'reading');
    expect(readingCategory).toHaveAttribute('data-share', '1/2');
    expect(readingCategory).toHaveAttribute('data-angle', '');
  });

  it('完整展示四个标记清楚的扇形及对应的精确份额和圆心角', () => {
    render(<PrimaryPieChartAnimation params={{}} progress={1} quality="medium" />);
    expect(screen.getAllByTestId('primary-pie-chart-sector')).toHaveLength(4);
    expect(screen.getAllByTestId('primary-pie-chart-sector').map((sector) => ({
      category: sector.getAttribute('data-category'),
      share: sector.getAttribute('data-share'),
      angle: sector.getAttribute('data-angle'),
    }))).toEqual([
      { category: 'reading', share: '1/2', angle: '180' },
      { category: 'soccer', share: '1/4', angle: '90' },
      { category: 'art', share: '1/8', angle: '45' },
      { category: 'music', share: '1/8', angle: '45' },
    ]);
    expect(screen.getByTestId('primary-pie-chart-readout')).toHaveTextContent('整体的 1/2');
    expect(screen.getByTestId('primary-pie-chart-readout')).toHaveTextContent('180°');
    expect(screen.getByTestId('primary-pie-chart-progress')).toHaveTextContent('圆心角：读书 180°、足球 90°、画画 45°、音乐 45°');
  });
});
