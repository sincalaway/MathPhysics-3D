import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import LinearThermalExpansionAnimation from './LinearThermalExpansionAnimation';

const baseProps = { params: {}, quality: 'medium' as const };

describe('LinearThermalExpansionAnimation', () => {
  it('shows the default representative coefficient, signed change and final length', () => {
    render(<LinearThermalExpansionAnimation {...baseProps} progress={1} />);
    expect(screen.getByTestId('linear-expansion-readout')).toHaveTextContent('铝 · 25 × 10⁻⁶/°C');
    expect(screen.getByTestId('linear-expansion-readout')).toHaveTextContent('+2.000 mm');
    expect(screen.getByTestId('linear-expansion-readout')).toHaveTextContent('2.002000 m');
    expect(screen.getByTestId('linear-expansion-equation')).toHaveTextContent('ΔL = αL₀ΔT');
    expect(screen.getByRole('img', { name: /长度变化已视觉夸大/ })).toBeInTheDocument();
  });

  it('updates the material, temperature change, and demonstrated rod length', () => {
    render(<LinearThermalExpansionAnimation params={{ alphaMicroPerC: 17, initialLengthM: 3, temperatureChangeC: 50 }} progress={1} quality="high" />);
    expect(screen.getByTestId('linear-expansion-readout')).toHaveTextContent('铜 · 17 × 10⁻⁶/°C');
    expect(screen.getByTestId('linear-expansion-readout')).toHaveTextContent('+2.550 mm');
    expect(screen.getByTestId('linear-expansion-readout')).toHaveTextContent('3.002550 m');
    expect(screen.getByTestId('linear-expansion-current-rod')).toHaveAttribute('width', '275.5');
  });

  it('shows contraction with a negative length change', () => {
    render(<LinearThermalExpansionAnimation params={{ alphaMicroPerC: 12, initialLengthM: 2, temperatureChangeC: -20 }} progress={1} quality="medium" />);
    expect(screen.getByTestId('linear-expansion-readout')).toHaveTextContent('−0.480 mm');
    expect(screen.getByTestId('linear-expansion-readout')).toHaveTextContent('1.999520 m');
    expect(screen.getByTestId('linear-expansion-equation')).toHaveTextContent('−20°C');
    expect(screen.getByTestId('linear-expansion-current-rod')).toHaveAttribute('width', '245.2');
  });

  it('treats the progress as a presentation step and clamps non-finite values to the start', () => {
    const { rerender } = render(<LinearThermalExpansionAnimation {...baseProps} progress={0.5} />);
    expect(screen.getByTestId('linear-expansion-readout')).toHaveTextContent('+1.000 mm');
    expect(screen.getByTestId('linear-expansion-current-rod')).toHaveAttribute('width', '260');
    rerender(<LinearThermalExpansionAnimation {...baseProps} progress={Number.NaN} />);
    expect(screen.getByTestId('linear-expansion-readout')).toHaveTextContent('0.000 mm');
    expect(screen.getByTestId('linear-expansion-current-rod')).toHaveAttribute('width', '250');
    expect(screen.getByText(/不是实际时间或真实尺寸比例/)).toBeInTheDocument();
  });

  it('keeps length unchanged when the temperature difference is zero', () => {
    render(<LinearThermalExpansionAnimation params={{ alphaMicroPerC: 25, initialLengthM: 1, temperatureChangeC: 0 }} progress={1} quality="medium" />);
    expect(screen.getByTestId('linear-expansion-readout')).toHaveTextContent('0.000 mm');
    expect(screen.getByTestId('linear-expansion-readout')).toHaveTextContent('1.000000 m');
    expect(screen.getByText('长度不变')).toBeInTheDocument();
  });
});
