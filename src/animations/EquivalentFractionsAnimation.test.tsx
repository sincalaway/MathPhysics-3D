import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { EquivalentFractionsAnimation } from './EquivalentFractionsAnimation';

const base = { params: { a: 1, n: 2, k: 2 }, progress: 0, quality: 'medium' as const };

describe('EquivalentFractionsAnimation', () => {
  it('starts with one whole divided into n equal parts', () => {
    render(<EquivalentFractionsAnimation {...base} />);
    expect(screen.getByTestId('equivalent-fractions-stage')).toHaveTextContent('第 1 步：先把一个整体平均分成 n=2 份');
    expect(screen.getByTestId('equivalent-fractions-whole')).toBeInTheDocument();
    expect(screen.getByTestId('equivalent-fractions-formula')).toHaveTextContent('整体不变');
    expect(screen.getByTestId('equivalent-fractions-live-status')).toHaveTextContent('第 1 步。参数合法。');
  });

  it('refines each original part into k smaller parts before showing equality', () => {
    const { rerender } = render(<EquivalentFractionsAnimation {...base} progress={0.5} />);
    expect(screen.getByTestId('equivalent-fractions-refined-whole')).toBeInTheDocument();
    expect(screen.getByTestId('equivalent-fractions-stage')).toHaveTextContent('每一份再平均分成 k=2 份');
    expect(screen.getByTestId('equivalent-fractions-formula')).toHaveTextContent('整体不变');
    rerender(<EquivalentFractionsAnimation {...base} progress={1} />);
    expect(screen.getByTestId('equivalent-fractions-formula')).toHaveTextContent('1/2 = 2/4');
    expect(screen.getByTestId('equivalent-fractions-accessible-description')).toHaveTextContent('1/2 等于 2/4');
    expect(screen.getByTestId('equivalent-fractions-readout')).toHaveTextContent('× 2 / × 2');
  });

  it('updates to valid endpoint and maximum examples', () => {
    const { rerender } = render(<EquivalentFractionsAnimation {...base} params={{ a: 0, n: 2, k: 2 }} progress={1} />);
    expect(screen.getByTestId('equivalent-fractions-formula')).toHaveTextContent('0/2 = 0/4');
    rerender(<EquivalentFractionsAnimation {...base} params={{ a: 10, n: 10, k: 6 }} progress={1} />);
    expect(screen.getByTestId('equivalent-fractions-formula')).toHaveTextContent('10/10 = 60/60');
    expect(screen.getByTestId('equivalent-fractions-readout')).toHaveTextContent('60/60');
  });

  it('does not draw an invalid fraction or show a false equation', () => {
    render(<EquivalentFractionsAnimation {...base} params={{ a: 5, n: 4, k: 2 }} progress={1} />);
    expect(screen.getByTestId('equivalent-fractions-error')).toHaveTextContent(/需要 n 为 2 到 10/);
    expect(screen.queryByTestId('equivalent-fractions-whole')).not.toBeInTheDocument();
    expect(screen.getByTestId('equivalent-fractions-formula')).toHaveTextContent('等式暂不显示');
    expect(screen.getByTestId('equivalent-fractions-live-status')).toHaveTextContent('参数不合法');
  });
});
