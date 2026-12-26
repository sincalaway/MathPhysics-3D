import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import JuniorCircleTangentSegmentsEqualAnimation from './JuniorCircleTangentSegmentsEqualAnimation';

const quality = 'medium' as const;

describe('JuniorCircleTangentSegmentsEqualAnimation', () => {
  it('renders a named, keyboard-focusable geometry stage and the default equal-tangent example', () => {
    render(<JuniorCircleTangentSegmentsEqualAnimation params={{ radius: 3, clearance: 2 }} progress={1} quality={quality} />);
    const stage = screen.getByTestId('junior-circle-tangent-segments-equal-stage');
    expect(stage).toHaveAttribute('role', 'region');
    expect(stage).toHaveAttribute('tabindex', '0');
    expect(stage).toHaveStyle({ overflowX: 'auto' });
    expect(screen.getByRole('img')).toHaveStyle({ minWidth: '820px' });
    expect(screen.getByRole('img')).toHaveAccessibleName(expect.stringContaining('PA=PB=4 cm'));
    expect(screen.getByRole('img')).toHaveAccessibleName(expect.stringContaining('HL/RHS'));
    const readout = screen.getByTestId('junior-circle-tangent-segments-equal-readout');
    expect(readout).toHaveTextContent('中心距 OP5 cm');
    expect(readout).toHaveTextContent('上方切线 PA4 cm');
    expect(readout).toHaveTextContent('下方切线 PB4 cm');
    expect(stage).toHaveTextContent('OA ⟂ PA，OB ⟂ PB');
  });

  it('updates the right-triangle measurements together with the parameters', () => {
    render(<JuniorCircleTangentSegmentsEqualAnimation params={{ radius: 4, clearance: 3 }} progress={0.5} quality={quality} />);
    const readout = screen.getByTestId('junior-circle-tangent-segments-equal-readout');
    expect(readout).toHaveTextContent('圆半径 r4 cm');
    expect(readout).toHaveTextContent('外点间隙 δ3 cm');
    expect(readout).toHaveTextContent('中心距 OP7 cm');
    expect(readout).toHaveTextContent('上方切线 PA5.74 cm');
    expect(readout).toHaveTextContent('下方切线 PB5.74 cm');
    expect(screen.getByTestId('junior-circle-tangent-segments-equal-step')).toHaveTextContent('第 2 步');
  });

  it.each([[0, '第 1 步'], [0.5, '第 2 步'], [1, '第 3 步']])('maps progress only to a proof step (%s)', (progress, step) => {
    render(<JuniorCircleTangentSegmentsEqualAnimation params={{ radius: 3, clearance: 2 }} progress={progress} quality={quality} />);
    const stepText = screen.getByTestId('junior-circle-tangent-segments-equal-step');
    expect(stepText).toHaveTextContent(step);
    expect(stepText).not.toHaveTextContent('秒');
    if (progress === 1) expect(stepText).toHaveTextContent('HL/RHS');
  });

  it('accepts inclusive parameter endpoints while preserving equal tangent lengths', () => {
    render(<JuniorCircleTangentSegmentsEqualAnimation params={{ radius: 6, clearance: 4 }} progress={1} quality={quality} />);
    expect(screen.getByRole('img')).toHaveAccessibleName(expect.stringContaining('r=6 cm'));
    expect(screen.getByRole('img')).toHaveAccessibleName(expect.stringContaining('OP=10 cm'));
    expect(screen.getByRole('img')).toHaveAccessibleName(expect.stringContaining('PA=PB=8 cm'));
  });

  it('uses documented defaults for malformed animation inputs', () => {
    render(<JuniorCircleTangentSegmentsEqualAnimation params={{ radius: Number.NaN, clearance: 8 }} progress={Number.NaN} quality={quality} />);
    expect(screen.getByRole('img')).toHaveAccessibleName(expect.stringContaining('r=3 cm'));
    expect(screen.getByRole('img')).toHaveAccessibleName(expect.stringContaining('OP=5 cm'));
    expect(screen.getByTestId('junior-circle-tangent-segments-equal-step')).toHaveTextContent('第 1 步');
  });
});
