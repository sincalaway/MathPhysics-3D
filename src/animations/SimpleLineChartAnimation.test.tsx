import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import SimpleLineChartAnimation from './SimpleLineChartAnimation';
import type { AnimationProps } from './types';

const props: AnimationProps = { params: {}, progress: 1, quality: 'medium' };

describe('SimpleLineChartAnimation', () => {
  it('按时间顺序显示气温数据点、连接线和首末变化', () => {
    const { rerender } = render(<SimpleLineChartAnimation {...props} progress={0} />);
    const chart = screen.getByRole('img', { name: /横轴按周一至周五的日期顺序排列.*周一 12 摄氏度、周二 16 摄氏度、周三 14 摄氏度、周四 22 摄氏度、周五 20 摄氏度/ });
    expect(chart).toBeInTheDocument();
    expect(within(chart).getAllByTestId('simple-line-chart-point').map((point) => point.getAttribute('opacity'))).toEqual(['0', '0', '0', '0', '0']);

    rerender(<SimpleLineChartAnimation {...props} progress={0.5} />);
    expect(screen.getByTestId('simple-line-chart-stage')).toHaveTextContent('第 3 步');
    expect(within(chart).getAllByTestId('simple-line-chart-point').filter((point) => Number(point.getAttribute('opacity')) > 0)).toHaveLength(3);

    rerender(<SimpleLineChartAnimation {...props} progress={1} />);
    expect(screen.getByTestId('simple-line-chart-stage')).toHaveTextContent('第 5 步');
    expect(within(chart).getAllByTestId('simple-line-chart-segment')).toHaveLength(4);
    expect(within(chart).getAllByTestId('simple-line-chart-segment').map((segment) => [segment.getAttribute('data-from'), segment.getAttribute('data-to')])).toEqual([
      ['12', '16'], ['16', '14'], ['14', '22'], ['22', '20'],
    ]);
    expect(screen.getByTestId('simple-line-chart-progress')).toHaveTextContent('最高气温：周四，22°C');
    expect(screen.getByTestId('simple-line-chart-progress')).toHaveTextContent('首末变化：+8°C');
    expect(screen.getByText(/不表示中间每一刻都实际测量/)).toBeInTheDocument();
  });

  it('参数实时更新点位、极值与正负首末变化，不把斜率说成连续测量', () => {
    render(<SimpleLineChartAnimation {...props} params={{
      mondayValue: 30, tuesdayValue: 20, wednesdayValue: 10, thursdayValue: 0, fridayValue: 0,
    }} />);
    const chart = screen.getByRole('img', { name: /周一 30 摄氏度、周二 20 摄氏度、周三 10 摄氏度、周四 0 摄氏度、周五 0 摄氏度/ });
    expect(chart).toBeInTheDocument();
    expect(screen.getByTestId('simple-line-chart-readout')).toHaveTextContent('周三10°C');
    expect(screen.getByTestId('simple-line-chart-progress')).toHaveTextContent('最高气温：周一，30°C');
    expect(screen.getByTestId('simple-line-chart-progress')).toHaveTextContent('首末变化：−30°C');
  });
});
