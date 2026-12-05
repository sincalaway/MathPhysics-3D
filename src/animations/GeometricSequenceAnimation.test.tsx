import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import GeometricSequenceAnimation from './GeometricSequenceAnimation';
import type { AnimationProps } from './types';

const baseProps: AnimationProps = { params: {}, progress: 1, quality: 'medium' };

describe('GeometricSequenceAnimation', () => {
  it('shows the default growth sequence and current term formula', () => {
    render(<GeometricSequenceAnimation {...baseProps} params={{ firstTerm: 3, ratio: 2, termCount: 6 }} />);
    expect(screen.getByRole('img', { name: /6 项等比数列，首项 3，公比 2，增长，第 6 项为 96/ })).toBeInTheDocument();
    expect(screen.getByText('a₆ = 3 × 2^5 = 96')).toBeInTheDocument();
    expect(screen.getByText('r = 2（增长）')).toBeInTheDocument();
    expect(screen.getByText('n = 1…6（正整数项号）')).toBeInTheDocument();
    expect(screen.getByText('图中显示第 1 至第 6 项，不代表数列在此处结束')).toBeInTheDocument();
  });
  it('classifies decay and constant sequences', () => {
    const { rerender } = render(<GeometricSequenceAnimation {...baseProps} progress={0.6} params={{ firstTerm: 8, ratio: 0.5, termCount: 4 }} />);
    expect(screen.getByText('a₃ = 8 × 0.5^2 = 2')).toBeInTheDocument();
    expect(screen.getByText('r = 0.5（衰减）')).toBeInTheDocument();
    rerender(<GeometricSequenceAnimation {...baseProps} params={{ firstTerm: 4, ratio: 1, termCount: 3 }} />);
    expect(screen.getByText('r = 1（恒定）')).toBeInTheDocument();
    expect(screen.getByText('a₃ = 4 × 1^2 = 4')).toBeInTheDocument();
  });
  it('keeps direct out-of-range inputs finite and inside the display window', () => {
    render(<GeometricSequenceAnimation {...baseProps} params={{ firstTerm: -3, ratio: 10, termCount: 99 }} progress={0} />);
    expect(screen.getByRole('img', { name: /8 项等比数列，首项 1，公比 3，增长，第 1 项为 1/ })).toBeInTheDocument();
    expect(screen.getByText('n = 1…8（正整数项号）')).toBeInTheDocument();
    expect(screen.queryByText('NaN')).not.toBeInTheDocument();
  });
});
