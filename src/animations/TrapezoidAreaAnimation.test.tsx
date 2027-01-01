import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { TrapezoidAreaAnimation } from './TrapezoidAreaAnimation';
import type { AnimationProps } from './types';

const base: AnimationProps = { params: { baseA: 4, baseB: 8, height: 3 }, progress: 0, quality: 'medium' };

describe('TrapezoidAreaAnimation', () => {
  it('shows the parallel bases, perpendicular height, default area, and accessible diagram name', () => {
    render(<TrapezoidAreaAnimation {...base} />);
    expect(screen.getByRole('img', { name: /短底边 a=4 厘米.*长底边 b=8 厘米.*垂直高 h=3 厘米/ })).toBeInTheDocument();
    expect(screen.getByTestId('trapezoid-area-stage')).toHaveTextContent('第 1 步');
    expect(screen.getByTestId('trapezoid-area-shape')).toBeInTheDocument();
    expect(screen.getByText('S = ½(a+b)h = 18 cm²')).toBeInTheDocument();
    expect(screen.getByText('斜边不是高；h 是两条平行底边之间的垂直距离。面积单位是平方单位。')).toBeInTheDocument();
  });

  it('reveals the diagonal and the two triangle areas at the second stage', () => {
    render(<TrapezoidAreaAnimation {...base} progress={0.5} />);
    expect(screen.getByTestId('trapezoid-area-stage')).toHaveTextContent('第 2 步');
    expect(screen.getByTestId('trapezoid-area-diagonal')).toBeInTheDocument();
    expect(screen.getByTestId('trapezoid-area-triangle-a')).toBeInTheDocument();
    expect(screen.getByTestId('trapezoid-area-triangle-b')).toBeInTheDocument();
    expect(screen.getByTestId('trapezoid-area-formula')).toHaveTextContent('½ah + ½bh = 6 + 12');
  });

  it('combines both triangle areas into the formula and preserves half-square-unit results', () => {
    render(<TrapezoidAreaAnimation {...base} params={{ baseA: 3, baseB: 8, height: 3 }} progress={1} />);
    expect(screen.getByTestId('trapezoid-area-stage')).toHaveTextContent('第 3 步');
    expect(screen.getByRole('img', { name: /面积分别为 4.5 和 12 平方厘米.*面积 S=½\(a\+b\)h=16.5 平方厘米/ })).toBeInTheDocument();
    expect(screen.getByTestId('trapezoid-area-formula')).toHaveTextContent('S = ½(a+b)h = ½(3+8)×3 = 16.5 cm²');
  });

  it('clamps invalid or out-of-range parameter values to the supported diagram range', () => {
    render(<TrapezoidAreaAnimation {...base} params={{ baseA: Number.NaN, baseB: 99, height: -5 }} progress={1} />);
    expect(screen.getByRole('img', { name: /a=4 厘米.*b=12 厘米.*h=2 厘米/ })).toBeInTheDocument();
    expect(screen.getByTestId('trapezoid-area-formula')).toHaveTextContent('S = ½(a+b)h = ½(4+12)×2 = 16 cm²');
  });
});
