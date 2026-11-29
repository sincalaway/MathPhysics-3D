import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import SpecificHeatAnimation from './SpecificHeatAnimation';

const defaults = { materialSpecificHeat: 4184, massKg: 0.5, temperatureChangeC: 50 };

describe('SpecificHeatAnimation', () => {
  it('shows the water example and labels Q as transferred energy', () => {
    render(<SpecificHeatAnimation params={defaults} progress={0.1} quality="high" />);
    expect(screen.getByTestId('specific-heat-readout')).toHaveTextContent('水');
    expect(screen.getByTestId('specific-heat-readout')).toHaveTextContent('0.50 kg');
    expect(screen.getByTestId('specific-heat-readout')).toHaveTextContent('4,184 J/(kg·°C)');
    expect(screen.getByTestId('specific-heat-readout')).toHaveTextContent('104,600 J');
    expect(screen.getByRole('img', { name: /从 20 摄氏度升高 50 摄氏度至 70 摄氏度，传入能量 Q 等于 104,600 焦耳/ })).toBeInTheDocument();
    expect(screen.getByText(/不是物体储存的“热量”/)).toBeInTheDocument();
  });

  it('steps from sample values to the formula and final energy', () => {
    const { rerender } = render(<SpecificHeatAnimation params={defaults} progress={0.1} quality="medium" />);
    expect(screen.getByTestId('specific-heat-step')).toHaveTextContent('第 1 步 / 3');
    rerender(<SpecificHeatAnimation params={defaults} progress={0.5} quality="medium" />);
    expect(screen.getByTestId('specific-heat-step')).toHaveTextContent('第 2 步 / 3');
    expect(screen.getByTestId('specific-heat-equation')).toHaveTextContent('Q = 0.50 × 4,184 × 50');
    rerender(<SpecificHeatAnimation params={defaults} progress={1} quality="medium" />);
    expect(screen.getByTestId('specific-heat-step')).toHaveTextContent('第 3 步 / 3');
    expect(screen.getByTestId('specific-heat-equation')).toHaveTextContent('Q = 104,600 J = 104.6 kJ');
  });

  it('updates material and mass values, and preserves the zero-rise boundary', () => {
    const { rerender } = render(<SpecificHeatAnimation params={defaults} progress={1} quality="low" />);
    rerender(<SpecificHeatAnimation params={{ materialSpecificHeat: 385, massKg: 1, temperatureChangeC: 50 }} progress={1} quality="low" />);
    expect(screen.getByTestId('specific-heat-readout')).toHaveTextContent('铜');
    expect(screen.getByTestId('specific-heat-readout')).toHaveTextContent('19,250 J');
    expect(screen.getByTestId('specific-heat-readout')).toHaveTextContent('19.25 kJ');
    rerender(<SpecificHeatAnimation params={{ materialSpecificHeat: 385, massKg: 1, temperatureChangeC: 0 }} progress={1} quality="low" />);
    expect(screen.getByTestId('specific-heat-readout')).toHaveTextContent('0 J');
    expect(screen.getByRole('img', { name: /传入能量 Q 等于 0 焦耳/ })).toBeInTheDocument();
  });
});
