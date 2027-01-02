import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import JuniorAlternateInteriorAnglesEqualAnimation from './JuniorAlternateInteriorAnglesEqualAnimation';

const quality = 'medium' as const;

describe('JuniorAlternateInteriorAnglesEqualAnimation', () => {
  it('renders the parallel-line transversal diagram in a named keyboard-focusable scroll region', () => {
    render(<JuniorAlternateInteriorAnglesEqualAnimation params={{ angle: 60 }} progress={1} quality={quality} />);
    const stage = screen.getByTestId('junior-alternate-interior-angles-equal-stage');
    expect(stage).toHaveAttribute('role', 'region');
    expect(stage).toHaveAttribute('tabindex', '0');
    expect(stage).toHaveStyle({ overflowX: 'auto' });
    expect(screen.getByRole('img')).toHaveStyle({ minWidth: '1030px' });
    expect(screen.getByRole('img')).toHaveAccessibleName(expect.stringContaining('∠APQ 与 ∠PQR 相等，均为 60°'));
    expect(stage).toHaveTextContent('ℓ₁ ∥ ℓ₂');
    expect(stage).toHaveTextContent('m(∠APQ) = m(∠PQR)');
  });

  it.each([30, 150])('keeps the alternate interior pair equal at the inclusive endpoint %s°', (angle) => {
    render(<JuniorAlternateInteriorAnglesEqualAnimation params={{ angle }} progress={1} quality={quality} />);
    expect(screen.getByRole('img')).toHaveAccessibleName(expect.stringContaining(`均为 ${angle}°`));
    expect(screen.getByTestId('junior-alternate-interior-angles-equal-readout')).toHaveTextContent(`m(∠APQ)${angle}°`);
    expect(screen.getByTestId('junior-alternate-interior-angles-equal-readout')).toHaveTextContent(`m(∠PQR)${angle}°`);
  });

  it.each([
    [0, '第 1 步', 'ℓ₁ 与 ℓ₂ 平行'],
    [0.25, '第 2 步', '都在两平行线之间'],
    [0.5, '第 3 步', '构成一对内错角'],
    [0.75, '第 4 步', 'm(∠APQ)=m(∠PQR)=60°'],
  ] as const)('shows explanation stage %s without presenting progress as elapsed time', (progress, stageText, expected) => {
    render(<JuniorAlternateInteriorAnglesEqualAnimation params={{ angle: 60 }} progress={progress} quality={quality} />);
    const note = screen.getByTestId('junior-alternate-interior-angles-equal-step');
    expect(note).toHaveTextContent(stageText);
    expect(note).toHaveTextContent(expected);
    expect(note).not.toHaveTextContent('秒');
  });

  it('uses documented defaults when angle or progress is malformed', () => {
    render(<JuniorAlternateInteriorAnglesEqualAnimation params={{ angle: Number.NaN }} progress={Number.NaN} quality={quality} />);
    expect(screen.getByRole('img')).toHaveAccessibleName(expect.stringContaining('均为 60°'));
    expect(screen.getByTestId('junior-alternate-interior-angles-equal-step')).toHaveTextContent('第 1 步');
  });
});
