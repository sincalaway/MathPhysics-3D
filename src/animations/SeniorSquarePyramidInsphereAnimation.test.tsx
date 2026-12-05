import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import SeniorSquarePyramidInsphereAnimation from './SeniorSquarePyramidInsphereAnimation';

describe('SeniorSquarePyramidInsphereAnimation', () => {
  it('显示示例数值、边中点截面和不混淆外接球的说明', () => {
    render(<SeniorSquarePyramidInsphereAnimation params={{ side: 6, height: 4 }} progress={1} quality="low" />);
    expect(screen.getByTestId('insphere-radius')).toHaveTextContent('1.50');
    expect(screen.getByTestId('insphere-readout')).toHaveTextContent('ℓ = √(h²+(a/2)²) = 5.00');
    expect(screen.getByTestId('insphere-section-triangle')).toBeVisible();
    expect(screen.getByRole('img', { name: /底边截距为 ±a\/2/ })).toBeInTheDocument();
    expect(screen.getByText(/不同于外接球/)).toBeInTheDocument();
    expect(screen.getByTestId('insphere-left-tangent')).toBeVisible();
  });
  it('按讲解进度分阶段显隐几何构造，而非只改变数字', () => {
    const { rerender } = render(<SeniorSquarePyramidInsphereAnimation params={{ side: 6, height: 4 }} progress={0} quality="low" />);
    expect(screen.getByTestId('insphere-circle')).toHaveAttribute('visibility', 'hidden');
    expect(screen.getByTestId('insphere-section-triangle')).toHaveAttribute('visibility', 'hidden');
    rerender(<SeniorSquarePyramidInsphereAnimation params={{ side: 6, height: 4 }} progress={0.5} quality="low" />);
    expect(screen.getByTestId('insphere-section-triangle')).toHaveAttribute('visibility', 'visible');
    expect(screen.getByTestId('insphere-circle')).toHaveAttribute('visibility', 'hidden');
    rerender(<SeniorSquarePyramidInsphereAnimation params={{ side: 6, height: 4 }} progress={0.9} quality="low" />);
    expect(screen.getByTestId('insphere-left-tangent')).toHaveAttribute('visibility', 'visible');
  });
});
