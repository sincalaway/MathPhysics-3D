import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import IndependentEventsCoinTossesAnimation from './IndependentEventsCoinTossesAnimation';
import type { AnimationProps } from './types';

const baseProps: AnimationProps = { params: {}, progress: 0, quality: 'medium' };

describe('两次公平硬币投掷独立事件专属动画', () => {
  it('展示全部四个有序结果、事件集合与独立性乘法检验', () => {
    render(<IndependentEventsCoinTossesAnimation {...baseProps} progress={0.4} />);
    expect(document.querySelectorAll('[data-testid="independent-coin-stage"] g[data-outcome]')).toHaveLength(4);
    expect(document.querySelectorAll('g[data-in-a="true"]')).toHaveLength(2);
    expect(document.querySelectorAll('g[data-in-b="true"]')).toHaveLength(2);
    expect(document.querySelectorAll('g[data-intersection="true"]')).toHaveLength(1);
    const image = screen.getByRole('img');
    expect(image).toHaveAttribute('aria-label', expect.stringContaining('A={HH, HT}'));
    expect(image).toHaveAttribute('aria-label', expect.stringContaining('P(A∩B)=1/4'));
    expect(image).toHaveAttribute('aria-label', expect.stringContaining('1/2 × 1/2 = 1/4'));
    expect(screen.getByTestId('independent-coin-stage').textContent).toContain('P(B|A) = 1/2');
  });

  it('播放进度只把白色边框移到当前结果，不改概率', () => {
    const { rerender } = render(<IndependentEventsCoinTossesAnimation {...baseProps} progress={0} />);
    expect(screen.getByTestId('independent-coin-stage')).toHaveAttribute('data-current-outcome', 'HH');
    expect(document.querySelector('g[data-outcome="HH"] rect')).toHaveAttribute('stroke', '#ffffff');
    rerender(<IndependentEventsCoinTossesAnimation {...baseProps} progress={1} />);
    expect(screen.getByTestId('independent-coin-stage')).toHaveAttribute('data-current-outcome', 'TT');
    expect(document.querySelector('g[data-outcome="TT"] rect')).toHaveAttribute('stroke', '#ffffff');
    expect(screen.getByRole('img')).toHaveAttribute('aria-label', expect.stringContaining('1/2 × 1/2 = 1/4'));
  });
});
