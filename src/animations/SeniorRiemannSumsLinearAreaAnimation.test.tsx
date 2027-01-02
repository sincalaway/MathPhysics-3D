import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import SeniorRiemannSumsLinearAreaAnimation from './SeniorRiemannSumsLinearAreaAnimation';
import type { AnimationProps } from './types';

const base: AnimationProps = { params: { partitionCount: 4 }, progress: 0, quality: 'medium' };

describe('SeniorRiemannSumsLinearAreaAnimation', () => {
  it('shows the exact n=4 left/right sums and the dedicated two-plot geometry', () => {
    render(<SeniorRiemannSumsLinearAreaAnimation {...base} />);
    const stage = screen.getByTestId('senior-riemann-sums-stage');
    expect(stage).toHaveAttribute('data-partition-count', '4');
    expect(stage).toHaveAttribute('data-delta-x', '0.5');
    expect(stage).toHaveAttribute('data-left-sum', '1.5');
    expect(stage).toHaveAttribute('data-right-sum', '2.5');
    expect(stage).toHaveAttribute('data-gap', '1');
    expect(stage).toHaveAttribute('data-exact-area', '2');
    expect(stage.querySelectorAll('[data-step]')).toHaveLength(5);
    expect(screen.getByRole('img', { name: /L_n=1\.5.*R_n=2\.5.*面积为 2/ })).toBeInTheDocument();
    expect(screen.queryByTestId('riemann-left-rectangle')).not.toBeInTheDocument();
    expect(screen.queryByTestId('riemann-right-rectangle')).not.toBeInTheDocument();
  });

  it('reveals left rectangles, then right rectangles, with the correct endpoint heights', () => {
    const { rerender } = render(<SeniorRiemannSumsLinearAreaAnimation {...base} progress={0.3} />);
    const leftRectangles = screen.getAllByTestId('riemann-left-rectangle');
    expect(leftRectangles).toHaveLength(4);
    expect(leftRectangles[0]).toHaveAttribute('data-endpoint-x', '0');
    expect(screen.queryByTestId('riemann-right-rectangle')).not.toBeInTheDocument();

    rerender(<SeniorRiemannSumsLinearAreaAnimation {...base} progress={0.5} />);
    const completedLeftRectangles = screen.getAllByTestId('riemann-left-rectangle');
    const rightRectangles = screen.getAllByTestId('riemann-right-rectangle');
    expect(completedLeftRectangles).toHaveLength(4);
    expect(rightRectangles).toHaveLength(4);
    expect(rightRectangles[0]).toHaveAttribute('data-endpoint-x', '0.5');
    expect(screen.getByTestId('senior-riemann-sums-stage')).toHaveTextContent('两和之差 Rₙ−Lₙ=4/n=1');
  });

  it('clamps the display control to 1…16 and completes the limit explanation', () => {
    render(<SeniorRiemannSumsLinearAreaAnimation {...base} params={{ partitionCount: 99 }} progress={1} />);
    const stage = screen.getByTestId('senior-riemann-sums-stage');
    expect(stage).toHaveAttribute('data-partition-count', '16');
    expect(stage).toHaveAttribute('data-left-sum', '1.875');
    expect(stage).toHaveAttribute('data-right-sum', '2.125');
    expect(stage).toHaveAttribute('data-gap', '0.25');
    expect(screen.getAllByTestId('riemann-left-rectangle')).toHaveLength(16);
    expect(screen.getAllByTestId('riemann-right-rectangle')).toHaveLength(16);
    expect(stage.querySelector('[data-step="5"]')).toHaveAttribute('data-completed', 'true');
    expect(stage).toHaveTextContent('n→∞ 时两和都趋于 2');
  });
});
