import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import ClassicalProbabilityDieAnimation from './ClassicalProbabilityDieAnimation';
import type { AnimationProps } from './types';

const props: AnimationProps = { params: { threshold: 5 }, progress: 0, quality: 'medium' };

describe('公平六面骰古典概率动画', () => {
  it('默认阈值 5 将 {5,6} 标为有利结果并显示精确概率', () => {
    render(<ClassicalProbabilityDieAnimation {...props} />);
    expect(screen.getByRole('img', { name: /事件是点数至少为 5，有利结果 \{5, 6\}；2 个有利结果共 6 个等可能结果，概率 2\/6 = 1\/3/ })).toBeInTheDocument();
    expect(screen.getByText('2/6 = 1/3')).toBeInTheDocument();
    expect(document.querySelectorAll('.classical-probability-face[data-favorable="true"]')).toHaveLength(2);
  });

  it('改变阈值能更新事件、样本计数和约分值', () => {
    const { rerender } = render(<ClassicalProbabilityDieAnimation {...props} params={{ threshold: 4 }} progress={0.5} />);
    expect(screen.getByText('{4, 5, 6}')).toBeInTheDocument();
    expect(screen.getByText('3/6 = 1/2')).toBeInTheDocument();
    rerender(<ClassicalProbabilityDieAnimation {...props} params={{ threshold: 1 }} progress={1} />);
    expect(screen.getByText('6/6 = 1/1')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /当前进度正在核查结果 6/ })).toBeInTheDocument();
  });
});
