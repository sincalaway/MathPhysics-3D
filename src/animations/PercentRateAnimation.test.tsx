import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import PercentRateAnimation from './PercentRateAnimation';
import type { AnimationProps } from './types';

const baseProps: AnimationProps = { params: {}, progress: 1, quality: 'medium' };

describe('一个数是另一个数的百分之几动画', () => {
  it('默认显示 40/60 的约分比值和近似百分率', () => {
    render(<PercentRateAnimation {...baseProps} />);
    expect(screen.getByRole('img', { name: /基准量 60 对应 100%.*比较量 40.*比值 40\/60=2\/3.*目标百分率 ≈66\.67%/ })).toBeInTheDocument();
    expect(screen.getByTestId('percent-rate-readout')).toHaveTextContent('基准量60 = 100%');
    expect(screen.getByTestId('percent-rate-readout')).toHaveTextContent('比较量40');
    expect(screen.getByTestId('percent-rate-readout')).toHaveTextContent('比值 A/N2/3');
    expect(screen.getByTestId('percent-rate-readout')).toHaveTextContent('百分率≈66.67%');
    expect(screen.getAllByTestId('percent-rate-tick')).toHaveLength(41);
  });

  it('进度依次呈现基准、比较量、比值和百分数转换', () => {
    const { rerender } = render(<PercentRateAnimation {...baseProps} progress={0} />);
    expect(screen.getByTestId('percent-rate-stage')).toHaveTextContent('基准量 60 看作 100%');
    expect(screen.getByTestId('percent-rate-readout')).toHaveTextContent('百分率待换算');

    rerender(<PercentRateAnimation {...baseProps} progress={0.375} />);
    expect(screen.getByTestId('percent-rate-stage')).toHaveTextContent('第二步');
    expect(Number(screen.getByTestId('percent-rate-comparison-fill').getAttribute('width'))).toBeGreaterThan(0);

    rerender(<PercentRateAnimation {...baseProps} progress={0.625} />);
    expect(screen.getByTestId('percent-rate-stage')).toHaveTextContent('第三步：比较量 ÷ 基准量 = 40/60 = 2/3');
    expect(screen.getByTestId('percent-rate-readout')).toHaveTextContent('比值 A/N2/3');

    rerender(<PercentRateAnimation {...baseProps} progress={0.875} />);
    expect(screen.getByTestId('percent-rate-stage')).toHaveTextContent('第四步');
    expect(screen.getByTestId('percent-rate-readout')).toHaveTextContent('百分率待换算');

    rerender(<PercentRateAnimation {...baseProps} progress={1} />);
    expect(screen.getByTestId('percent-rate-stage')).toHaveTextContent('完成：40 是 60 的 ≈66.67%');
    expect(screen.getByTestId('percent-rate-readout')).toHaveTextContent('百分率≈66.67%');
  });

  it.each([
    [50, 0, '0%'],
    [50, 200, '400%'],
  ] as const)('支持模型端点并正确呈现百分率 %#', (reference, compared, expected) => {
    render(<PercentRateAnimation {...baseProps} params={{ reference, compared }} />);
    expect(screen.getByTestId('percent-rate-readout')).toHaveTextContent(`百分率${expected}`);
  });

  it('把越界参数夹回已声明的交互范围，并展示超过 100% 的比较量', () => {
    render(<PercentRateAnimation {...baseProps} params={{ reference: 40, compared: 220 }} />);
    expect(screen.getByRole('img', { name: /基准量 50 对应 100%.*比较量 200.*目标百分率 400%/ })).toBeInTheDocument();
    expect(screen.getByTestId('percent-rate-comparison-fill')).toHaveAttribute('width', '580');
    expect(screen.getByText(/百分率可以超过 100%/)).toBeInTheDocument();
  });
});
