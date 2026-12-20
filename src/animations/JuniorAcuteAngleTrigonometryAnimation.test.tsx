import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import JuniorAcuteAngleTrigonometryAnimation from './JuniorAcuteAngleTrigonometryAnimation';

const quality = 'medium' as const;

describe('JuniorAcuteAngleTrigonometryAnimation', () => {
  it('shows the relative side names and the three ratios for the default 3:4:5 example', () => {
    render(<JuniorAcuteAngleTrigonometryAnimation params={{ angleDeg: 36.87, hypotenuseCm: 5 }} progress={1} quality={quality} />);

    const stage = screen.getByTestId('junior-acute-angle-trigonometry-stage');
    expect(stage).toHaveAttribute('role', 'region');
    expect(stage).toHaveAttribute('tabindex', '0');
    expect(screen.getByRole('img')).toHaveAttribute('aria-label', expect.stringContaining('对边 3.00 cm，邻边 4.00 cm，斜边 5.00 cm'));
    expect(screen.getByTestId('junior-acute-angle-trigonometry-readout')).toHaveTextContent('sin θ ≈ 0.600');
    expect(screen.getByTestId('junior-acute-angle-trigonometry-readout')).toHaveTextContent('cos θ ≈ 0.800');
    expect(screen.getByTestId('junior-acute-angle-trigonometry-readout')).toHaveTextContent('tan θ ≈ 0.750');
    expect(screen.getByTestId('junior-acute-angle-trigonometry-step')).toHaveTextContent('固定 θ');
  });

  it('updates the triangle dimensions and ratios with the angle and scale parameters', () => {
    render(<JuniorAcuteAngleTrigonometryAnimation params={{ angleDeg: 60, hypotenuseCm: 8 }} progress={0.5} quality={quality} />);

    expect(screen.getByRole('img')).toHaveAttribute('aria-label', expect.stringContaining('对边 6.93 cm，邻边 4.00 cm，斜边 8.00 cm'));
    expect(screen.getByTestId('junior-acute-angle-trigonometry-readout')).toHaveTextContent('sin θ ≈ 0.866');
    expect(screen.getByTestId('junior-acute-angle-trigonometry-readout')).toHaveTextContent('cos θ ≈ 0.500');
    expect(screen.getByTestId('junior-acute-angle-trigonometry-readout')).toHaveTextContent('tan θ ≈ 1.732');
    expect(screen.getByTestId('junior-acute-angle-trigonometry-step')).toHaveTextContent('第 2 步');
  });

  it.each([[0, '第 1 步'], [0.4, '第 2 步'], [0.8, '第 3 步']])('maps progress to an explanation step', (progress, step) => {
    render(<JuniorAcuteAngleTrigonometryAnimation params={{ angleDeg: 36.87, hypotenuseCm: 5 }} progress={progress} quality={quality} />);
    expect(screen.getByTestId('junior-acute-angle-trigonometry-step')).toHaveTextContent(step);
  });

  it('falls back safely when animation parameters are malformed', () => {
    render(<JuniorAcuteAngleTrigonometryAnimation params={{ angleDeg: 90, hypotenuseCm: Number.NaN }} progress={Number.NaN} quality={quality} />);
    expect(screen.getByRole('img')).toHaveAttribute('aria-label', expect.stringContaining('θ=36.87°'));
    expect(screen.getByTestId('junior-acute-angle-trigonometry-readout')).toHaveTextContent('sin θ ≈ 0.600');
  });
});
