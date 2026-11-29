import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import SimpleBarChartAnimation from './SimpleBarChartAnimation';
import type { AnimationProps } from './types';

const props: AnimationProps = { params: {}, progress: 1, quality: 'medium' };

describe('SimpleBarChartAnimation', () => {
  it('按进度依次显示类别、刻度和按比例增长的柱形', () => {
    const { rerender } = render(<SimpleBarChartAnimation {...props} progress={0} />);
    const chart = screen.getByRole('img', { name: /横轴为水果类别.*苹果 6 个、香蕉 4 个、橙子 8 个、梨 2 个/ });
    expect(chart).toBeInTheDocument();
    expect(within(chart).getAllByTestId('simple-bar-chart-bar').map((bar) => bar.getAttribute('data-rendered-value'))).toEqual(['0', '0', '0', '0']);

    rerender(<SimpleBarChartAnimation {...props} progress={0.68} />);
    expect(screen.getByTestId('simple-bar-chart-stage')).toHaveTextContent('第 3 步');
    expect(within(chart).getAllByTestId('simple-bar-chart-bar').map((bar) => Number(bar.getAttribute('data-rendered-value')))).toEqual([3.05, 2.04, 4.07, 1.02]);

    rerender(<SimpleBarChartAnimation {...props} progress={1} />);
    expect(screen.getByTestId('simple-bar-chart-stage')).toHaveTextContent('第 4 步');
    expect(within(chart).getAllByTestId('simple-bar-chart-bar').map((bar) => bar.getAttribute('data-value'))).toEqual(['6', '4', '8', '2']);
    expect(screen.getByTestId('simple-bar-chart-readout')).toHaveTextContent('橙子8 个');
    expect(screen.getByTestId('simple-bar-chart-progress')).toHaveTextContent('数量最多：橙子，8 个');
  });

  it('保留零频数类别，并限制动画输入到 0–20 的整数范围', () => {
    render(<SimpleBarChartAnimation {...props} params={{ appleCount: 20, bananaCount: 0, orangeCount: -3, pearCount: 26.2 }} />);
    const chart = screen.getByRole('img', { name: /苹果 20 个、香蕉 0 个、橙子 0 个、梨 20 个/ });
    expect(within(chart).getAllByTestId('simple-bar-chart-bar').map((bar) => bar.getAttribute('data-value'))).toEqual(['20', '0', '0', '20']);
    expect(screen.getByTestId('simple-bar-chart-readout')).toHaveTextContent('香蕉0 个');
    expect(screen.getByTestId('simple-bar-chart-progress')).toHaveTextContent('苹果、梨，20 个');
  });

  it('在数据并列或全为零时如实给出最大值描述', () => {
    const { rerender } = render(<SimpleBarChartAnimation {...props} params={{ appleCount: 5, bananaCount: 5, orangeCount: 1, pearCount: 0 }} />);
    expect(screen.getByTestId('simple-bar-chart-progress')).toHaveTextContent('苹果、香蕉，5 个');

    rerender(<SimpleBarChartAnimation {...props} params={{ appleCount: 0, bananaCount: 0, orangeCount: 0, pearCount: 0 }} />);
    expect(screen.getByTestId('simple-bar-chart-progress')).toHaveTextContent('四类当前均为 0 个');
  });
});
