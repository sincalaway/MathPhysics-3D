import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import PercentChangeAnimation from './PercentChangeAnimation';
import type { AnimationProps } from './types';
const props: AnimationProps = { params: {}, progress: 1, quality: 'medium' };

describe('百分比增加与减少动画', () => {
  it('默认 60→90 显示增加 50%', () => { render(<PercentChangeAnimation {...props} />); expect(screen.getByRole('img', { name: /原量 O 60；新量 N 90；增加；变化量 30；变化率 50%/ })).toBeInTheDocument(); expect(screen.getByTestId('percent-change-readout')).toHaveTextContent('变化率50%'); });
  it('读屏信息与分步揭示保持一致', () => { const { rerender } = render(<PercentChangeAnimation {...props} progress={0} />); const img = screen.getByRole('img'); expect(img).toHaveAccessibleName(/原量 O 60；当前步骤：第一步/); expect(img).not.toHaveAccessibleName(/新量 N|变化量 30|变化率 50%/); rerender(<PercentChangeAnimation {...props} progress={0.3} />); expect(img).toHaveAccessibleName(/新量 N 90/); expect(img).not.toHaveAccessibleName(/变化量 30|变化率 50%/); rerender(<PercentChangeAnimation {...props} progress={0.6} />); expect(img).toHaveAccessibleName(/变化量 30/); expect(img).not.toHaveAccessibleName(/变化率 50%/); rerender(<PercentChangeAnimation {...props} progress={1} />); expect(img).toHaveAccessibleName(/变化率 50%/); });
  it('进度依次揭示四阶段并同步图形', () => { const { rerender } = render(<PercentChangeAnimation {...props} progress={0} />); expect(screen.getByTestId('percent-change-stage')).toHaveTextContent('第一步'); rerender(<PercentChangeAnimation {...props} progress={0.3} />); expect(screen.getByTestId('percent-change-stage')).toHaveTextContent('第二步'); rerender(<PercentChangeAnimation {...props} progress={0.6} />); expect(screen.getByTestId('percent-change-stage')).toHaveTextContent('第三步'); rerender(<PercentChangeAnimation {...props} progress={0.9} />); expect(screen.getByTestId('percent-change-stage')).toHaveTextContent('第四步'); });
  it.each([[20, 200, '增加', '900%'], [100, 0, '减少', '100%'], [60, 60, '不变', '0%']] as const)('支持边界 %s→%s', (original, next, direction, rate) => { render(<PercentChangeAnimation {...props} params={{ original, next }} />); expect(screen.getByRole('img', { name: new RegExp(`原量 O ${original}；新量 N ${next}；${direction}；变化量 .*变化率 ${rate}`) })).toBeInTheDocument(); });
  it('将越界参数夹回范围', () => { render(<PercentChangeAnimation {...props} params={{ original: 0, next: 220 }} />); expect(screen.getByRole('img', { name: /原量 O 20；新量 N 200；增加；变化量 180；变化率 900%/ })).toBeInTheDocument(); });
});
