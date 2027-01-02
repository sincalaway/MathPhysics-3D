import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import JuniorTriangleInteriorAngleSumAnimation from './JuniorTriangleInteriorAngleSumAnimation';

const quality = 'medium' as const;

describe('JuniorTriangleInteriorAngleSumAnimation', () => {
  it('renders the changing triangle, the parallel proof line, and a keyboard-focusable scroll region', () => {
    render(<JuniorTriangleInteriorAngleSumAnimation params={{ alpha: 50, beta: 60 }} progress={1} quality={quality} />);
    const stage = screen.getByTestId('junior-triangle-interior-angle-sum-stage');
    expect(stage).toHaveAttribute('role', 'region');
    expect(stage).toHaveAttribute('tabindex', '0');
    expect(stage).toHaveStyle({ overflowX: 'auto' });
    expect(screen.getByRole('img')).toHaveStyle({ minWidth: '990px' });
    expect(screen.getByRole('img')).toHaveAccessibleName(expect.stringContaining('内角分别为 50°、60°、70°'));
    expect(stage).toHaveTextContent('ℓ ∥ AB');
    expect(stage).toHaveTextContent('α + β + γ = 180°');
    expect(stage).toHaveTextContent('γ = 180° − α − β = 70°');
    expect(stage).toHaveTextContent('α′+γ+β′=180°');
  });

  it.each([
    [30, 30, 120],
    [70, 60, 50],
  ])('keeps a positive third angle at the documented slider boundary α=%s°, β=%s°', (alpha, beta, gamma) => {
    render(<JuniorTriangleInteriorAngleSumAnimation params={{ alpha, beta }} progress={1} quality={quality} />);
    const readout = screen.getByTestId('junior-triangle-interior-angle-sum-readout');
    expect(screen.getByRole('img')).toHaveAccessibleName(expect.stringContaining(`内角分别为 ${alpha}°、${beta}°、${gamma}°`));
    expect(readout).toHaveTextContent(`m(∠A)${alpha}°`);
    expect(readout).toHaveTextContent(`m(∠B)${beta}°`);
    expect(readout).toHaveTextContent(`m(∠C)${gamma}°`);
    expect(readout).toHaveTextContent('内角和180°');
  });

  it.each([
    [0, '第 1 步', '内角分别记为 α、β、γ'],
    [0.25, '第 2 步', '过顶点 C 作直线 ℓ，使 ℓ ∥ AB'],
    [0.5, '第 3 步', '辅助角 α′=α、β′=β'],
    [0.75, '第 4 步', 'α + β + γ = 180°'],
  ] as const)('shows proof stage %s without presenting progress as elapsed time', (progress, stageText, expected) => {
    render(<JuniorTriangleInteriorAngleSumAnimation params={{ alpha: 50, beta: 60 }} progress={progress} quality={quality} />);
    const note = screen.getByTestId('junior-triangle-interior-angle-sum-step');
    expect(note).toHaveTextContent(stageText);
    expect(note).toHaveTextContent(expected);
    expect(note).not.toHaveTextContent('秒');
  });

  it('uses documented angle defaults when parameters or progress are malformed', () => {
    render(<JuniorTriangleInteriorAngleSumAnimation params={{ alpha: Number.NaN, beta: 180 }} progress={Number.NaN} quality={quality} />);
    expect(screen.getByRole('img')).toHaveAccessibleName(expect.stringContaining('内角分别为 50°、60°、70°'));
    expect(screen.getByTestId('junior-triangle-interior-angle-sum-step')).toHaveTextContent('第 1 步');
  });
});
