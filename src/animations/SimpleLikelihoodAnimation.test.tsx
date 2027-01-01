import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import SimpleLikelihoodAnimation from './SimpleLikelihoodAnimation';
import type { AnimationProps } from './types';

const base: AnimationProps = { params: { event: 0 }, progress: 1, quality: 'medium' };

describe('SimpleLikelihoodAnimation', () => {
  it('renders an accessible fixed four-sector wheel and possible explanation', () => {
    render(<SimpleLikelihoodAnimation {...base} />);
    expect(screen.getByRole('img', { name: /四格颜色转盘.*红色.*蓝色.*黄色.*绿色.*转到红色.*可能/ })).toBeInTheDocument();
    expect(screen.getAllByTestId('simple-likelihood-sector')).toHaveLength(4);
    expect(screen.getByTestId('simple-likelihood-classification')).toHaveTextContent('可能');
    expect(screen.getByTestId('simple-likelihood-explanation')).toHaveTextContent('不是必然');
  });

  it('switches between impossible and certain without introducing numeric probability', () => {
    const { rerender } = render(<SimpleLikelihoodAnimation {...base} params={{ event: 1 }} progress={0} />);
    expect(screen.getByTestId('simple-likelihood-stage')).toHaveTextContent('第 1 步');
    expect(screen.getByTestId('simple-likelihood-classification')).toHaveTextContent('不可能');
    rerender(<SimpleLikelihoodAnimation {...base} params={{ event: 2 }} progress={1} />);
    expect(screen.getByTestId('simple-likelihood-classification')).toHaveTextContent('必然');
    expect(screen.getByTestId('simple-likelihood-explanation')).not.toHaveTextContent('概率');
  });
});
