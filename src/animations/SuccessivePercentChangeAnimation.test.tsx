import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import SuccessivePercentChangeAnimation from './SuccessivePercentChangeAnimation';
import type { AnimationProps } from './types';

const props: AnimationProps = { params: {}, progress: 1, quality: 'medium' };

describe('连续两次百分比变化动画', () => {
  it('默认显示 100→120→96，整体减少 4% 且不重复负号', () => {
    render(<SuccessivePercentChangeAnimation {...props} />);
    expect(screen.getByRole('img', { name: /原量 100；第一次增加 20%.*第一次后 120；第二次减少 20%.*最终 96；总体减少 4%/ })).toBeInTheDocument();
    expect(screen.getByRole('img')).not.toHaveAccessibleName(/总体减少 -4%/);
    expect(screen.getByTestId('successive-percent-change-readout')).toHaveTextContent('总体变化-4%');
  });
  it('rate=0 在 stage 和无障碍语句中显示不变 0%', () => {
    const { rerender } = render(<SuccessivePercentChangeAnimation {...props} params={{ firstRate: 0, secondRate: 0 }} progress={0.3} />);
    expect(screen.getByTestId('successive-percent-change-stage')).toHaveTextContent('第一次 不变 0%');
    expect(screen.getByRole('img')).toHaveAccessibleName(/第一次不变 0%/);
    rerender(<SuccessivePercentChangeAnimation {...props} params={{ firstRate: 0, secondRate: 0 }} progress={1} />);
    expect(screen.getByTestId('successive-percent-change-stage')).toHaveTextContent('总体不变 0%');
    expect(screen.getByRole('img')).toHaveAccessibleName(/总体不变 0%/);
  });
  it('在 0、第一步、中间值、第二步和末尾同步揭示', () => {
    const { rerender } = render(<SuccessivePercentChangeAnimation {...props} progress={0} />);
    expect(screen.getByTestId('successive-percent-change-stage')).toHaveTextContent('第一步');
    expect(screen.getByRole('img')).not.toHaveAccessibleName(/第一次后|最终/);
    rerender(<SuccessivePercentChangeAnimation {...props} progress={0.3} />);
    expect(screen.getByTestId('successive-percent-change-stage')).toHaveTextContent('第二步');
    expect(screen.getByRole('img')).toHaveAccessibleName(/第一次后 120/);
    rerender(<SuccessivePercentChangeAnimation {...props} progress={0.6} />);
    expect(screen.getByTestId('successive-percent-change-stage')).toHaveTextContent('中间值');
    rerender(<SuccessivePercentChangeAnimation {...props} progress={0.8} />);
    expect(screen.getByTestId('successive-percent-change-stage')).toHaveTextContent('第四步');
    expect(screen.getByRole('img')).toHaveAccessibleName(/最终 96/);
    rerender(<SuccessivePercentChangeAnimation {...props} progress={1} />);
    expect(screen.getByTestId('successive-percent-change-stage')).toHaveTextContent('完成');
  });
  it('支持双增长、端点并将输入夹回约定范围', () => {
    const { rerender } = render(<SuccessivePercentChangeAnimation {...props} params={{ original: 20, firstRate: 100, secondRate: 100 }} />);
    expect(screen.getByRole('img')).toHaveAccessibleName(/原量 20.*第一次增加 100%.*第一次后 40.*第二次增加 100%.*最终 80/);
    rerender(<SuccessivePercentChangeAnimation {...props} params={{ original: 0, firstRate: -100, secondRate: -110 }} />);
    expect(screen.getByRole('img')).toHaveAccessibleName(/原量 20.*第一次减少 90%.*第一次后 2.*第二次减少 100%.*最终 0/);
  });
});
