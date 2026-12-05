import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import GeometricFirstHeadAnimation from './GeometricFirstHeadAnimation';
import type { AnimationProps } from './types';

const props: AnimationProps = { params: {}, progress: 0, quality: 'medium' };

describe('首次正面几何分布专属动画', () => {
  it('展示六个精确事件和剩余无限尾部，当前路径在首次正面处停止', () => {
    render(<GeometricFirstHeadAnimation {...props} progress={2 / 6} />);
    const stage = screen.getByTestId('geometric-first-head-stage');
    expect(stage).toHaveAttribute('data-current-k', '3');
    expect(stage).toHaveAttribute('data-current-probability', '1/8');
    expect(stage).toHaveAttribute('data-current-cumulative', '7/8');
    expect(stage).toHaveAttribute('data-current-tail', '1/8');
    expect(stage.querySelectorAll('g[data-geometric-k]')).toHaveLength(6);
    expect(stage.querySelector('[data-geometric-k="3"]')).toHaveAttribute('data-event-path', 'TTH');
    expect(screen.getByTestId('geometric-current-path')).toHaveAttribute('data-event-path', 'TTH');
    expect(screen.getByTestId('geometric-current-path').querySelector('[data-face="H"]')).toBeInTheDocument();
    expect(screen.getByTestId('geometric-tail-bucket')).toHaveAttribute('data-tail-probability', '1/64');
    expect(screen.getByRole('img')).toHaveAttribute('aria-label', expect.stringContaining('前六项共 63/64，T>6 的尾概率 1/64，总和为 1'));
    expect(screen.getByText('P(T≤3) = 7/8')).toBeInTheDocument();
    expect(screen.getByText('P(T>3) = 1/8')).toBeInTheDocument();
  });

  it('进度边界映射到第1次和第6次，并始终声明分布支持集无限', () => {
    const { rerender } = render(<GeometricFirstHeadAnimation {...props} progress={0} />);
    const stage = screen.getByTestId('geometric-first-head-stage');
    expect(stage).toHaveAttribute('data-current-k', '1');
    rerender(<GeometricFirstHeadAnimation {...props} progress={1} />);
    expect(stage).toHaveAttribute('data-current-k', '6');
    expect(screen.getByRole('img')).toHaveAttribute('aria-label', expect.stringContaining('支持集为 1、2、3 至无穷'));
    expect(screen.getByText(/图窗有限，几何分布的支持集仍无限/)).toBeInTheDocument();
  });
});
