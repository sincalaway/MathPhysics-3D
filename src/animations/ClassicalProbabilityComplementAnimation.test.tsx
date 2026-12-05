import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import ClassicalProbabilityComplementAnimation from './ClassicalProbabilityComplementAnimation';
import type { AnimationProps } from './types';

const props: AnimationProps = { params: { threshold: 5 }, progress: 0, quality: 'medium' };

describe('公平六面骰互补事件动画', () => {
  it('默认阈值 5 显示 A={5,6}、Aᶜ={1,2,3,4} 与 P(Aᶜ)=1−P(A)', () => {
    render(<ClassicalProbabilityComplementAnimation {...props} />);
    expect(screen.getByText('{5, 6}')).toBeInTheDocument();
    expect(screen.getByText('{1, 2, 3, 4}')).toBeInTheDocument();
    expect(screen.getByText('2/6 = 1/3')).toBeInTheDocument();
    expect(screen.getByText('4/6 = 2/3')).toBeInTheDocument();
    expect(document.querySelectorAll('.classical-probability-face[data-complement="true"]')).toHaveLength(4);
    expect(screen.getByRole('img', { name: /A 与 A 的补事件互斥且合起来覆盖全部六个结果/ })).toBeInTheDocument();
    expect(screen.getByText(/补事件公式适用于一般概率模型；本动画以结果个数计算概率只适用于所设公平六面骰的等可能模型/)).toBeInTheDocument();
  });

  it('阈值端点正确处理空补事件与单结果事件', () => {
    const { rerender } = render(<ClassicalProbabilityComplementAnimation {...props} params={{ threshold: 1 }} />);
    expect(screen.getByText(/补事件 Aᶜ/)).toBeInTheDocument();
    expect(screen.getByText('0/6 = 0/1')).toBeInTheDocument();
    expect(document.querySelectorAll('.classical-probability-face[data-complement="true"]')).toHaveLength(0);
    rerender(<ClassicalProbabilityComplementAnimation {...props} params={{ threshold: 6 }} />);
    expect(screen.getByText('{1, 2, 3, 4, 5}')).toBeInTheDocument();
    expect(screen.getByText('5/6 = 5/6')).toBeInTheDocument();
    expect(document.querySelectorAll('.classical-probability-face[data-complement="true"]')).toHaveLength(5);
  });
});
