import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import ThermalEquilibriumMixingAnimation from './ThermalEquilibriumMixingAnimation';

const defaults = { hotMassKg: 0.2, coldMassKg: 0.4, hotTemperatureC: 80, coldTemperatureC: 20 };

describe('ThermalEquilibriumMixingAnimation', () => {
  it('shows the default mass-weighted equilibrium and equal heat exchange', () => {
    render(<ThermalEquilibriumMixingAnimation params={defaults} progress={1} quality="high" />);
    expect(screen.getByTestId('thermal-equilibrium-readout')).toHaveTextContent('40°C');
    expect(screen.getByTestId('thermal-equilibrium-readout')).toHaveTextContent('33,472 J');
    expect(screen.getByTestId('thermal-equilibrium-equation')).toHaveTextContent('T_f=');
    expect(screen.getByRole('img', { name: /热水 0.20 千克、80°C，冷水 0.40 千克、20°C；达到热平衡后的共同温度为 40°C/ })).toBeVisible();
  });

  it('updates when masses and initial temperatures change', () => {
    render(<ThermalEquilibriumMixingAnimation params={{ hotMassKg: 0.4, coldMassKg: 0.2, hotTemperatureC: 80, coldTemperatureC: 20 }} progress={0.8} quality="medium" />);
    expect(screen.getByTestId('thermal-equilibrium-readout')).toHaveTextContent('60°C');
    expect(screen.getByTestId('thermal-equilibrium-readout')).toHaveTextContent('33,472 J');
  });

  it('changes the explanation with bounded animation progress', () => {
    const { rerender } = render(<ThermalEquilibriumMixingAnimation params={defaults} progress={-1} quality="medium" />);
    expect(screen.getByTestId('thermal-equilibrium-step')).toHaveTextContent('第 1 步 / 3');
    rerender(<ThermalEquilibriumMixingAnimation params={defaults} progress={0.5} quality="medium" />);
    expect(screen.getByTestId('thermal-equilibrium-step')).toHaveTextContent('第 2 步 / 3');
    rerender(<ThermalEquilibriumMixingAnimation params={defaults} progress={1} quality="medium" />);
    expect(screen.getByTestId('thermal-equilibrium-step')).toHaveTextContent('第 3 步 / 3');
  });
});
