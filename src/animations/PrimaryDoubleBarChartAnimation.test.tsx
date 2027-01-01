import { fireEvent, render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import PrimaryDoubleBarChartAnimation from './PrimaryDoubleBarChartAnimation';
import type { AnimationProps } from './types';

const baseProps: AnimationProps = { params: {}, progress: 0, quality: 'medium' };

describe('PrimaryDoubleBarChartAnimation', () => {
  it('逐步展示分类、共同刻度、成对柱形和比较读数', () => {
    const { rerender } = render(<PrimaryDoubleBarChartAnimation {...baseProps} progress={0} />);
    expect(screen.getByTestId('double-bar-chart-stage')).toHaveTextContent('第 1 步');
    expect(screen.getByRole('img', { name: /双条形统计图.*纵轴范围 0 到 10 人.*苹果：甲班 9 人，乙班 4 人/ })).toBeInTheDocument();
    expect(screen.getAllByTestId('double-bar-chart-bar')).toHaveLength(8);
    expect(screen.queryByText('9')).not.toBeInTheDocument();

    rerender(<PrimaryDoubleBarChartAnimation {...baseProps} progress={0.3} />);
    expect(screen.getByTestId('double-bar-chart-stage')).toHaveTextContent('第 2 步');

    rerender(<PrimaryDoubleBarChartAnimation {...baseProps} progress={0.7} />);
    expect(screen.getByTestId('double-bar-chart-stage')).toHaveTextContent('第 3 步');

    rerender(<PrimaryDoubleBarChartAnimation {...baseProps} progress={1} />);
    expect(screen.getByTestId('double-bar-chart-stage')).toHaveTextContent('第 4 步');
    expect(screen.getByTestId('double-bar-chart-progress')).toHaveTextContent('乙班喜欢香蕉 7 人');
    expect(screen.getByTestId('double-bar-chart-progress')).toHaveTextContent('苹果甲班比乙班多 5 人');
    expect(screen.getByTestId('double-bar-chart-progress')).toHaveTextContent('两班喜欢橙子的人数相同，都是 5 人');
    const apple = screen.getAllByTestId('double-bar-chart-category').find((element) => element.getAttribute('data-category') === '苹果');
    expect(apple).toBeDefined();
    expect(within(apple as HTMLElement).getByText('9')).toBeInTheDocument();
    expect(within(apple as HTMLElement).getByText('4')).toBeInTheDocument();
    expect(screen.getByText(/以上是假设数据，不是实际调查结果/)).toBeInTheDocument();
  });

  it('提供完整双系列图表替代文本、键盘分组入口和动态读数区域', () => {
    render(<PrimaryDoubleBarChartAnimation {...baseProps} progress={1} />);
    const chart = screen.getByRole('img', { name: /双条形统计图/ });
    expect(chart.getAttribute('aria-label')).toContain('纵轴范围 0 到 10 人，每格 2 人');
    expect(chart.getAttribute('aria-label')).toContain('苹果：甲班 9 人，乙班 4 人');
    expect(chart.getAttribute('aria-label')).toContain('香蕉：甲班 4 人，乙班 7 人');
    expect(chart.getAttribute('aria-label')).toContain('橙子：甲班 5 人，乙班 5 人');
    expect(chart.getAttribute('aria-label')).toContain('梨：甲班 2 人，乙班 4 人');
    expect(screen.getByRole('region', { name: '双条形统计图，可横向滚动查看；聚焦后使用左右方向键' })).toHaveAttribute('tabindex', '0');
    expect(screen.getByTestId('double-bar-chart-readout')).toHaveAttribute('aria-live', 'polite');
    expect(screen.getByText('甲 9 · 乙 4 人')).toBeInTheDocument();
  });

  it('边界进度夹紧到开头和结尾，且容器可键盘聚焦浏览', () => {
    const { rerender } = render(<PrimaryDoubleBarChartAnimation {...baseProps} progress={-2} />);
    expect(screen.getByTestId('double-bar-chart-stage')).toHaveTextContent('第 1 步');
    expect(screen.getByTestId('double-bar-chart-stage-container')).toHaveAttribute('tabindex', '0');
    rerender(<PrimaryDoubleBarChartAnimation {...baseProps} progress={2} />);
    expect(screen.getByTestId('double-bar-chart-stage')).toHaveTextContent('第 4 步');
  });

  it('窄屏区域溢出时左右方向键各滚动 48px', () => {
    render(<PrimaryDoubleBarChartAnimation {...baseProps} progress={0} />);
    const stage = screen.getByRole('region', { name: '双条形统计图，可横向滚动查看；聚焦后使用左右方向键' });
    Object.defineProperty(stage, 'scrollWidth', { configurable: true, value: 560 });
    Object.defineProperty(stage, 'clientWidth', { configurable: true, value: 320 });
    fireEvent.keyDown(stage, { key: 'ArrowRight' });
    expect(stage.scrollLeft).toBe(48);
    fireEvent.keyDown(stage, { key: 'ArrowLeft' });
    expect(stage.scrollLeft).toBe(0);
  });
});
