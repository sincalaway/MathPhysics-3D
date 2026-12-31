import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import SeniorSquarePyramidSlicingIntegralAnimation from './SeniorSquarePyramidSlicingIntegralAnimation';

describe('SeniorSquarePyramidSlicingIntegralAnimation', () => {
  it('shows the default a=6, h=4 integral result and accessible SVG', () => {
    render(<SeniorSquarePyramidSlicingIntegralAnimation params={{}} progress={1} quality="low" />);
    expect(screen.getByTestId('integral-parameters')).toHaveTextContent('a = 6.00 cm，h = 4.00 cm');
    expect(screen.getByTestId('integral-total')).toHaveTextContent('a²h/3 = 48.00 cm³');
    expect(screen.getByTestId('integral-area')).toHaveTextContent('0.00 cm²');
    expect(screen.getByRole('region', { name: '正四棱锥截面积积分动画' })).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /A\(z\)=a²\(1−z\/h\)²/ })).toBeInTheDocument();
  });

  it('reveals parallel slices and the integral equation in stages', () => {
    const { rerender } = render(<SeniorSquarePyramidSlicingIntegralAnimation params={{ side: 6, height: 4 }} progress={0} quality="low" />);
    expect(screen.queryAllByTestId('integral-slice')).toHaveLength(0);
    expect(screen.queryByTestId('integral-current-section')).not.toBeInTheDocument();
    expect(screen.getByTestId('integral-equation')).toHaveAttribute('visibility', 'hidden');

    rerender(<SeniorSquarePyramidSlicingIntegralAnimation params={{ side: 6, height: 4 }} progress={0.5} quality="low" />);
    expect(screen.queryAllByTestId('integral-slice').length).toBeGreaterThan(0);
    expect(screen.getByTestId('integral-current-section')).toBeInTheDocument();
    expect(screen.getByTestId('integral-equation')).toHaveAttribute('visibility', 'hidden');

    rerender(<SeniorSquarePyramidSlicingIntegralAnimation params={{ side: 6, height: 4 }} progress={0.8} quality="low" />);
    expect(screen.getByTestId('integral-equation')).toHaveAttribute('visibility', 'visible');
  });

  it('updates A(z) and accumulated volume for a custom height', () => {
    render(<SeniorSquarePyramidSlicingIntegralAnimation params={{ side: 8, height: 6 }} progress={0.5} quality="medium" />);
    expect(screen.getByTestId('integral-area')).toHaveTextContent('16.00 cm²');
    expect(screen.getByTestId('integral-accumulated')).toHaveTextContent('∫₀ᶻ A(u)du = 112.00 cm³');
    expect(screen.getByTestId('integral-total')).toHaveTextContent('a²h/3 = 128.00 cm³');
  });

  it('clamps invalid progress and keeps the model within 0≤z≤h', () => {
    const { rerender } = render(<SeniorSquarePyramidSlicingIntegralAnimation params={{ side: 6, height: 4 }} progress={2} quality="low" />);
    expect(screen.getByTestId('integral-progress')).toHaveTextContent('100% · z/h=1.00');
    rerender(<SeniorSquarePyramidSlicingIntegralAnimation params={{ side: 6, height: 4 }} progress={Number.NaN} quality="low" />);
    expect(screen.getByTestId('integral-progress')).toHaveTextContent('0% · z/h=0.00');
  });
});
