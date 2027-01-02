import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import JuniorSameSideInteriorAnglesSupplementaryAnimation from './JuniorSameSideInteriorAnglesSupplementaryAnimation';

const quality = 'medium' as const;

describe('JuniorSameSideInteriorAnglesSupplementaryAnimation', () => {
  it('renders a supplementary same-side interior pair in a named keyboard-focusable scroll region', () => {
    render(<JuniorSameSideInteriorAnglesSupplementaryAnimation params={{ angle: 60 }} progress={1} quality={quality} />);
    const stage = screen.getByTestId('junior-same-side-interior-angles-supplementary-stage');
    expect(stage).toHaveAttribute('role', 'region');
    expect(stage).toHaveAttribute('tabindex', '0');
    expect(stage).toHaveStyle({ overflowX: 'auto' });
    expect(screen.getByRole('img')).toHaveStyle({ minWidth: '1030px' });
    expect(screen.getByRole('img')).toHaveAccessibleName(expect.stringContaining('∠APQ 为 60°，∠BQP 为 120°，两角和为 180°'));
    expect(stage).toHaveTextContent('ℓ₁ ∥ ℓ₂');
    expect(stage).toHaveTextContent('m(∠APQ)+m(∠BQP)=180°');
    expect(stage).toHaveTextContent('θ + (180°−θ) = 180°');
  });

  it.each([
    [30, 150],
    [150, 30],
  ])('keeps the angle sum at 180° on the inclusive endpoint %s°', (angle, supplement) => {
    render(<JuniorSameSideInteriorAnglesSupplementaryAnimation params={{ angle }} progress={1} quality={quality} />);
    expect(screen.getByRole('img')).toHaveAccessibleName(expect.stringContaining(`∠APQ 为 ${angle}°，∠BQP 为 ${supplement}°`));
    const readout = screen.getByTestId('junior-same-side-interior-angles-supplementary-readout');
    expect(readout).toHaveTextContent(`m(∠APQ)${angle}°`);
    expect(readout).toHaveTextContent(`m(∠BQP)${supplement}°`);
    expect(readout).toHaveTextContent('两角和180°');
  });

  it.each([
    [0, '第 1 步', '截线 t 分别交于 P、Q'],
    [0.25, '第 2 步', '位于截线 t 同一侧'],
    [0.5, '第 3 步', '∠APD 与 ∠BQP 为对应角'],
    [0.75, '第 4 步', '60° + 120° = 180°'],
  ] as const)('shows proof stage %s without presenting progress as elapsed time', (progress, stageText, expected) => {
    render(<JuniorSameSideInteriorAnglesSupplementaryAnimation params={{ angle: 60 }} progress={progress} quality={quality} />);
    const note = screen.getByTestId('junior-same-side-interior-angles-supplementary-step');
    expect(note).toHaveTextContent(stageText);
    expect(note).toHaveTextContent(expected);
    expect(note).not.toHaveTextContent('秒');
  });

  it('uses documented defaults when angle or progress is malformed', () => {
    render(<JuniorSameSideInteriorAnglesSupplementaryAnimation params={{ angle: Number.NaN }} progress={Number.NaN} quality={quality} />);
    expect(screen.getByRole('img')).toHaveAccessibleName(expect.stringContaining('∠APQ 为 60°，∠BQP 为 120°'));
    expect(screen.getByTestId('junior-same-side-interior-angles-supplementary-step')).toHaveTextContent('第 1 步');
  });
});
