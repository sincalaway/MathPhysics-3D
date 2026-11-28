import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import RatioMeaningAnimation from './RatioMeaningAnimation';
import type { AnimationProps } from './types';

const props: AnimationProps = { params: {}, progress: 1, quality: 'medium' };

describe('比的意义与比值分步动画', () => {
  it('默认展示红球在前、蓝球在后的比，并区分最简比与比值', () => {
    render(<RatioMeaningAnimation {...props} />);
    expect(screen.getByRole('img', { name: /红球数 6 个，蓝球数 4 个.*红球数 : 蓝球数 = 6 : 4.*最简整数比为 3 : 2.*6 ÷ 4 = 3\/2 = 1\.5/ })).toBeInTheDocument();
    expect(screen.getByTestId('ratio-readout')).toHaveTextContent('红球数 : 蓝球数');
    expect(screen.getByTestId('ratio-readout')).toHaveTextContent('3 : 2');
    expect(screen.getByTestId('ratio-readout')).toHaveTextContent('1.5');
    expect(screen.getByTestId('ratio-step-simplify')).toHaveTextContent('6÷2 : 4÷2 = 3 : 2');
    expect(screen.getByTestId('ratio-step-simplify')).toHaveTextContent('两项同除');
    expect(screen.getByTestId('ratio-step-quotient')).toHaveTextContent('6 ÷ 4 = 3/2 = 1.5');
  });

  it('从数数量、写比、约分到比值按进度逐步真实出现', () => {
    const { rerender } = render(<RatioMeaningAnimation {...props} progress={0} />);
    expect(screen.getByTestId('ratio-balls')).not.toBeVisible();
    expect(screen.getByTestId('ratio-step-count')).not.toBeVisible();
    expect(screen.getByTestId('ratio-step-count')).toHaveAttribute('aria-hidden', 'true');
    expect(screen.getByTestId('ratio-step-write')).not.toBeVisible();
    expect(screen.getByTestId('ratio-step-simplify')).not.toBeVisible();
    expect(screen.getByTestId('ratio-step-quotient')).not.toBeVisible();

    rerender(<RatioMeaningAnimation {...props} progress={0.35} />);
    expect(screen.getByTestId('ratio-step-count')).toBeVisible();
    expect(screen.getByTestId('ratio-step-write')).toBeVisible();
    expect(screen.getByTestId('ratio-step-simplify')).not.toBeVisible();

    rerender(<RatioMeaningAnimation {...props} progress={0.6} />);
    expect(screen.getByTestId('ratio-step-simplify')).toBeVisible();
    expect(screen.getByTestId('ratio-step-quotient')).not.toBeVisible();

    rerender(<RatioMeaningAnimation {...props} progress={0.8} />);
    expect(screen.getByTestId('ratio-step-quotient')).toBeVisible();
  });

  it('支持零前项，并明确防止零后项', () => {
    render(<RatioMeaningAnimation {...props} params={{ redCount: 0, blueCount: 7 }} />);
    expect(screen.getByRole('img', { name: /红球数 0 个，蓝球数 7 个.*最简整数比为 0 : 1.*0 ÷ 7 = 0\/1 = 0/ })).toBeInTheDocument();
    expect(screen.getByText(/蓝球数始终为正/)).toBeInTheDocument();
  });

  it('对非有限小数显示最简分数和约等于而不是等号加约等于', () => {
    render(<RatioMeaningAnimation {...props} params={{ redCount: 1, blueCount: 3 }} />);
    expect(screen.getByRole('img', { name: /1 ÷ 3 = 1\/3 ≈ 0\.333333/ })).toBeInTheDocument();
    expect(screen.getByTestId('ratio-step-quotient')).toHaveTextContent('1 ÷ 3 = 1/3 ≈ 0.333333');
    expect(screen.getByTestId('ratio-meaning-progress')).toHaveTextContent('计算比值：1 ÷ 3 = 1/3 ≈ 0.333333');
    expect(screen.getByTestId('ratio-meaning-progress')).not.toHaveTextContent('= ≈');
  });
});
