import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import PercentOfQuantityAnimation from './PercentOfQuantityAnimation';
import type { AnimationProps } from './types';

const props: AnimationProps = { params: {}, progress: 1, quality: 'medium' };
const groups = () => screen.getAllByTestId('quantity-group');

describe('求一个数量的百分之几十等分动画', () => {
  it('默认 60 的 30% 显示十组、三组选中和 18 的实时读数', () => {
    render(<PercentOfQuantityAnimation {...props} />);
    expect(screen.getByRole('img', { name: /整体量 60.*目标 30%.*当前选中 3 组.*目标部分量 18/ })).toBeInTheDocument();
    expect(groups()).toHaveLength(10);
    expect(groups().filter((group) => group.getAttribute('data-selected') === 'true')).toHaveLength(3);
    expect(screen.getByTestId('percent-of-quantity-readout')).toHaveTextContent('当前选中3 组 / 30%');
    expect(screen.getByTestId('percent-of-quantity-readout')).toHaveTextContent('目标30% = 18');
  });
  it('进度按目标组数取整并显示当前与目标值', () => {
    render(<PercentOfQuantityAnimation {...props} params={{ whole: 100, percent: 60 }} progress={0.5} />);
    expect(groups().filter((group) => group.getAttribute('data-selected') === 'true')).toHaveLength(3);
    expect(screen.getByTestId('percent-of-quantity-readout')).toHaveTextContent('当前选中3 组 / 30%');
    expect(screen.getByTestId('percent-of-quantity-readout')).toHaveTextContent('当前部分量30');
    expect(screen.getByTestId('percent-of-quantity-readout')).toHaveTextContent('目标60% = 60');
  });
  it('未选满目标组时不得提前显示完成', () => {
    const { rerender } = render(<PercentOfQuantityAnimation {...props} params={{ whole: 60, percent: 30 }} progress={0.95} />);
    expect(screen.getByTestId('percent-of-quantity-stage')).toHaveTextContent('第二步：选中 2 组');
    rerender(<PercentOfQuantityAnimation {...props} params={{ whole: 60, percent: 30 }} progress={1} />);
    expect(screen.getByTestId('percent-of-quantity-stage')).toHaveTextContent('完成：30% 的整体量是 18');
  });
  it.each([
    [0, 0, 0],
    [100, 10, 100],
  ] as const)('覆盖百分率边界 %#', (percent, selected, part) => {
    render(<PercentOfQuantityAnimation {...props} params={{ whole: 100, percent }} />);
    expect(groups().filter((group) => group.getAttribute('data-selected') === 'true')).toHaveLength(selected);
    expect(screen.getByTestId('percent-of-quantity-readout')).toHaveTextContent(`目标${percent}% = ${part}`);
  });
  it('参数被限制到本模型的整十范围且说明不限制一般数学关系', () => {
    render(<PercentOfQuantityAnimation {...props} params={{ whole: 64, percent: 25 }} />);
    expect(screen.getByTestId('percent-of-quantity-readout')).toHaveTextContent('整体量60');
    expect(screen.getByTestId('percent-of-quantity-readout')).toHaveTextContent('目标30% = 18');
    expect(screen.getByText(/80 的 25% = 20/)).toBeInTheDocument();
  });
});
