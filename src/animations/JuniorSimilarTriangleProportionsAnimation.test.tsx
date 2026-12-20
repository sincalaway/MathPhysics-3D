import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import JuniorSimilarTriangleProportionsAnimation from './JuniorSimilarTriangleProportionsAnimation';

describe('JuniorSimilarTriangleProportionsAnimation', () => {
  it('shows ordered corresponding sides, proportion, solution, and accessible diagram', () => {
    render(<JuniorSimilarTriangleProportionsAnimation params={{ scaleNumerator: 3 }} progress={1} quality="medium" />);
    const stage = screen.getByTestId('junior-similar-triangle-proportions-stage');
    expect(stage).toHaveAttribute('role', 'region');
    expect(stage).toHaveAttribute('tabindex', '0');
    expect(screen.getByRole('img')).toHaveAttribute('aria-label', expect.stringContaining('AB=4 cm 对应 DE=6 cm'));
    expect(screen.getByTestId('junior-similar-triangle-proportions-readout')).toHaveTextContent('λ = 3/2');
    expect(screen.getByTestId('junior-similar-triangle-proportions-readout')).toHaveTextContent('4/6 = 3/x');
    expect(screen.getByTestId('junior-similar-triangle-proportions-readout')).toHaveTextContent('EF = 4.5 cm');
    expect(screen.getByTestId('junior-similar-triangle-proportions-step')).toHaveTextContent('4x = 18');
  });

  it.each([1, 2, 3, 4])('renders both triangles and updates the unknown side for scale numerator %s', (scaleNumerator) => {
    render(<JuniorSimilarTriangleProportionsAnimation params={{ scaleNumerator }} progress={0.5} quality="medium" />);
    const stage = screen.getByTestId('junior-similar-triangle-proportions-stage');
    expect(stage.querySelectorAll('path')).toHaveLength(4);
    expect(stage.querySelector('svg')).toHaveAttribute('aria-label', expect.stringContaining(`λ=${['1/2', '1', '3/2', '2'][scaleNumerator - 1]}`));
    expect(screen.getByTestId('junior-similar-triangle-proportions-readout')).toHaveTextContent(`EF = ${['1.5', '3', '4.5', '6'][scaleNumerator - 1]} cm`);
    expect(screen.getByTestId('junior-similar-triangle-proportions-step')).toHaveTextContent('第 2 步');
  });

  it('falls back safely for a malformed animation parameter', () => {
    render(<JuniorSimilarTriangleProportionsAnimation params={{ scaleNumerator: 9 }} progress={0} quality="medium" />);
    expect(screen.getByTestId('junior-similar-triangle-proportions-readout')).toHaveTextContent('λ = 3/2');
  });
});
