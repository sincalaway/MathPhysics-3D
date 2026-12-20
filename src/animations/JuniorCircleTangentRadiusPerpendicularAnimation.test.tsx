import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import JuniorCircleTangentRadiusPerpendicularAnimation from './JuniorCircleTangentRadiusPerpendicularAnimation';

const quality = 'medium' as const;

describe('JuniorCircleTangentRadiusPerpendicularAnimation', () => {
  it('renders a named, keyboard-focusable horizontally scrollable geometry stage', () => {
    render(<JuniorCircleTangentRadiusPerpendicularAnimation params={{ radius: 5, angleDeg: 60 }} progress={1} quality={quality} />);
    const stage = screen.getByTestId('junior-circle-tangent-radius-perpendicular-stage');
    expect(stage).toHaveAttribute('role', 'region');
    expect(stage).toHaveAttribute('tabindex', '0');
    expect(stage).toHaveClass('junior-circle-tangent-radius-perpendicular-stage');
    expect(stage).toHaveStyle({ overflowX: 'auto' });
    expect(screen.getByRole('img')).toHaveStyle({ minWidth: '820px' });
    expect(screen.getByRole('img')).toHaveAccessibleName(expect.stringContaining('OT 与切线 ℓ 垂直'));
    expect(screen.getByRole('img')).toHaveAccessibleName(expect.stringContaining('90°'));
    expect(stage).toHaveTextContent('OT ⟂ ℓ');
  });

  it('updates radius, tangent point, angle and dot-product readouts together', () => {
    render(<JuniorCircleTangentRadiusPerpendicularAnimation params={{ radius: 4, angleDeg: 90 }} progress={0.5} quality={quality} />);
    const readout = screen.getByTestId('junior-circle-tangent-radius-perpendicular-readout');
    expect(readout).toHaveTextContent('圆半径 OT4 cm');
    expect(readout).toHaveTextContent('切点位置 θ90°');
    expect(readout).toHaveTextContent('切点 T(0, 4) cm');
    expect(readout).toHaveTextContent('夹角90°');
    expect(readout).toHaveTextContent('OT·uℓ0');
    expect(screen.getByRole('img')).toHaveAccessibleName(expect.stringContaining('θ=90°'));
    expect(screen.getByTestId('junior-circle-tangent-radius-perpendicular-step')).toHaveTextContent('第 2 步');
  });

  it.each([[0, '第 1 步'], [0.5, '第 2 步'], [1, '第 3 步']])('maps progress only to an explanation step (%s)', (progress, step) => {
    render(<JuniorCircleTangentRadiusPerpendicularAnimation params={{ radius: 5, angleDeg: 60 }} progress={progress} quality={quality} />);
    const stepText = screen.getByTestId('junior-circle-tangent-radius-perpendicular-step');
    expect(stepText).toHaveTextContent(step);
    expect(stepText).not.toHaveTextContent('秒');
  });

  it('accepts inclusive parameter endpoints and keeps the perpendicular result', () => {
    render(<JuniorCircleTangentRadiusPerpendicularAnimation params={{ radius: 6, angleDeg: 150 }} progress={1} quality={quality} />);
    expect(screen.getByRole('img')).toHaveAccessibleName(expect.stringContaining('r=6 cm'));
    expect(screen.getByRole('img')).toHaveAccessibleName(expect.stringContaining('θ=150°'));
    expect(screen.getByTestId('junior-circle-tangent-radius-perpendicular-readout')).toHaveTextContent('OT·uℓ0');
  });

  it('uses documented defaults for malformed animation inputs', () => {
    render(<JuniorCircleTangentRadiusPerpendicularAnimation params={{ radius: Number.NaN, angleDeg: 151 }} progress={Number.NaN} quality={quality} />);
    expect(screen.getByRole('img')).toHaveAccessibleName(expect.stringContaining('r=5 cm'));
    expect(screen.getByRole('img')).toHaveAccessibleName(expect.stringContaining('θ=60°'));
    expect(screen.getByTestId('junior-circle-tangent-radius-perpendicular-step')).toHaveTextContent('第 1 步');
  });
});
