import { render, screen, within } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import AverageAnimation from './AverageAnimation';
import type { AnimationProps } from './types';

const props: AnimationProps = { params: {}, progress: 1, quality: 'medium' };

describe('AverageAnimation', () => {
  it('将默认四个数据的总数平均分配，并按进度把柱高趋同', () => {
    const { rerender } = render(<AverageAnimation {...props} progress={0} />);
    const image = screen.getByRole('img', { name: /数据 2、4、6、8 分；总数 20 分；平均数 5 分/ });
    expect(image).toBeInTheDocument();
    expect(within(image).getAllByTestId('average-bar').map((bar) => bar.getAttribute('data-current-value'))).toEqual(['2', '4', '6', '8']);

    rerender(<AverageAnimation {...props} progress={0.76} />);
    expect(screen.getByTestId('average-stage')).toHaveTextContent('第三步');
    expect(within(screen.getByRole('img')).getAllByTestId('average-bar').map((bar) => bar.getAttribute('data-current-value'))).toEqual(['3.5', '4.5', '5.5', '6.5']);

    rerender(<AverageAnimation {...props} progress={1} />);
    expect(screen.getByTestId('average-readout')).toHaveTextContent('20 ÷ 4 = 5');
    expect(screen.getByTestId('average-progress')).toHaveTextContent('四份平均后每份 5 分');
    expect(screen.getAllByTestId('average-bar').map((bar) => bar.getAttribute('data-current-value'))).toEqual(['5', '5', '5', '5']);
  });

  it('支持零值与平均数不是原始数据值的情形', () => {
    const { rerender } = render(<AverageAnimation {...props} params={{ value1: 0, value2: 0, value3: 0, value4: 0 }} progress={1} />);
    expect(screen.getByRole('img', { name: /总数 0 分；平均数 0 分/ })).toBeInTheDocument();
    expect(screen.getAllByTestId('average-bar').map((bar) => bar.getAttribute('data-current-value'))).toEqual(['0', '0', '0', '0']);

    rerender(<AverageAnimation {...props} params={{ value1: 3, value2: 6, value3: 8, value4: 13 }} />);
    expect(screen.getByTestId('average-readout')).toHaveTextContent('30 ÷ 4 = 7.5');
    expect(screen.getAllByTestId('average-bar').map((bar) => bar.getAttribute('data-current-value'))).toEqual(['7.5', '7.5', '7.5', '7.5']);
  });

  it('把动画输入限制在四个非负整数 0–20 的交互演示范围', () => {
    render(<AverageAnimation {...props} params={{ value1: -5, value2: 21.4, value3: Number.NaN, value4: 20.8 }} />);
    expect(screen.getByRole('img', { name: /数据 0、20、6、20 分/ })).toBeInTheDocument();
  });
});
