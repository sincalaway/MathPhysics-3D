import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import JuniorRealNumberLineAnimation from './JuniorRealNumberLineAnimation';

const props = { params: { radicand: 2 }, progress: 1, quality: 'medium' as const };

describe('初中实数分类与数轴表示动画', () => {
  it('说明有理数与无理数构成实数，并把 √2 作为无理数定位', () => {
    render(<JuniorRealNumberLineAnimation {...props} />);
    expect(screen.getByRole('img')).toHaveAttribute('aria-label', expect.stringMatching(/不相交.*合起来是实数.*数轴上的每个点对应唯一实数.*√2 ≈ 1\.414.*无理数/));
    expect(screen.getByTestId('junior-real-number-classification')).toHaveTextContent('无理数（实数）');
    expect(screen.getByTestId('junior-real-number-interval')).toHaveTextContent('1 < √2 < 2');
    expect(screen.getByTestId('junior-real-number-location')).toHaveTextContent('√2 ≈ 1.414');
  });

  it('完全平方数根号成为有理数，精确落在整数刻度', () => {
    const { rerender } = render(<JuniorRealNumberLineAnimation {...props} params={{ radicand: 4 }} />);
    expect(screen.getByTestId('junior-real-number-classification')).toHaveTextContent('有理数（实数）');
    expect(screen.getByTestId('junior-real-number-location')).toHaveTextContent('√4 = 2');
    rerender(<JuniorRealNumberLineAnimation {...props} params={{ radicand: 9 }} />);
    expect(screen.getByTestId('junior-real-number-interval')).toHaveTextContent('√9 = 3');
  });

  it('异常参数回退到范围内，超界有限参数收敛到演示边界', () => {
    const { rerender } = render(<JuniorRealNumberLineAnimation {...props} params={{ radicand: Number.NaN }} />);
    expect(screen.getByTestId('junior-real-number-location')).toHaveTextContent('√2 ≈ 1.414');
    rerender(<JuniorRealNumberLineAnimation {...props} params={{ radicand: 88 }} />);
    expect(screen.getByTestId('junior-real-number-location')).toHaveTextContent('√10 ≈ 3.162');
    expect(screen.getByTestId('junior-real-number-interval')).toHaveTextContent('3 < √10 < 4');
  });

  it('进度只逐步突出分类、数轴和选中示例，不宣称真实时间', () => {
    const { rerender } = render(<JuniorRealNumberLineAnimation {...props} progress={0} />);
    expect(screen.getByTestId('junior-real-number-progress')).toHaveTextContent('第 1 步');
    expect(screen.getByTestId('junior-real-number-stage')).not.toHaveAttribute('aria-live');
    rerender(<JuniorRealNumberLineAnimation {...props} progress={0.5} />);
    expect(screen.getByTestId('junior-real-number-progress')).toHaveTextContent('第 2 步');
    rerender(<JuniorRealNumberLineAnimation {...props} progress={1} />);
    expect(screen.getByTestId('junior-real-number-progress')).toHaveTextContent('第 3 步');
    expect(screen.getByTestId('junior-real-number-progress')).toHaveTextContent('不表示真实时间');
  });
});
