import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import JuniorPerpendicularChordBisectorAnimation from './JuniorPerpendicularChordBisectorAnimation';

const quality = 'medium' as const;

describe('JuniorPerpendicularChordBisectorAnimation', () => {
  it('renders an accessible, keyboard-focusable scrollable stage and the theorem at the default 3-4-5 geometry', () => {
    render(<JuniorPerpendicularChordBisectorAnimation params={{ radius: 5, distanceRatio: 0.6 }} progress={1} quality={quality} />);
    const stage = screen.getByTestId('junior-perpendicular-chord-bisector-stage');
    expect(stage).toHaveAttribute('role', 'region');
    expect(stage).toHaveAttribute('tabindex', '0');
    expect(stage).toHaveStyle({ overflowX: 'auto' });
    expect(screen.getByRole('img')).toHaveStyle({ minWidth: '820px' });
    expect(screen.getByRole('img')).toHaveAccessibleName(expect.stringContaining('AM=MB=4 cm'));
    expect(screen.getByRole('img')).toHaveAccessibleName(expect.stringContaining('AB=8 cm'));
    expect(screen.getByTestId('junior-perpendicular-chord-bisector-readout')).toHaveTextContent('弦心距 OM=d3 cm');
    expect(screen.getByTestId('junior-perpendicular-chord-bisector-readout')).toHaveTextContent('半弦 AM=MB4 cm');
    expect(screen.getByTestId('junior-perpendicular-chord-bisector-readout')).toHaveTextContent('整弦 AB8 cm');
  });

  it.each([[0, '第 1 步'], [0.5, '第 2 步'], [1, '第 3 步']])('uses progress to select explanations only (%s)', (progress, step) => {
    render(<JuniorPerpendicularChordBisectorAnimation params={{ radius: 5, distanceRatio: 0.6 }} progress={progress} quality={quality} />);
    expect(screen.getByTestId('junior-perpendicular-chord-bisector-step')).toHaveTextContent(step);
    expect(screen.getByTestId('junior-perpendicular-chord-bisector-step')).not.toHaveTextContent('秒');
  });

  it('updates the chord from valid inclusive parameter boundaries', () => {
    render(<JuniorPerpendicularChordBisectorAnimation params={{ radius: 6, distanceRatio: 0.8 }} progress={1} quality={quality} />);
    const readout = screen.getByTestId('junior-perpendicular-chord-bisector-readout');
    expect(readout).toHaveTextContent('圆半径 r6 cm');
    expect(readout).toHaveTextContent('弦心距 OM=d4.8 cm');
    expect(readout).toHaveTextContent('半弦 AM=MB3.6 cm');
    expect(readout).toHaveTextContent('整弦 AB7.2 cm');
    expect(screen.getByRole('img')).toHaveAccessibleName(expect.stringContaining('ρ=d/r=0.8'));
  });

  it('falls back safely for malformed parameters and progress', () => {
    render(<JuniorPerpendicularChordBisectorAnimation params={{ radius: 9, distanceRatio: Number.NaN }} progress={Number.NaN} quality={quality} />);
    expect(screen.getByRole('img')).toHaveAccessibleName(expect.stringContaining('AM=MB=4 cm'));
    expect(screen.getByTestId('junior-perpendicular-chord-bisector-readout')).toHaveTextContent('圆半径 r5 cm');
    expect(screen.getByTestId('junior-perpendicular-chord-bisector-step')).toHaveTextContent('第 1 步');
  });
});
