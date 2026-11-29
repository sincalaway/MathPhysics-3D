import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import JouleHeatingAnimation from './JouleHeatingAnimation';

const defaults = { currentA: 0.5, resistanceOhm: 20, durationMinutes: 1 };

describe('JouleHeatingAnimation', () => {
  it('shows the steady-resistor default power and heat without implying temperature', () => {
    render(<JouleHeatingAnimation params={defaults} progress={0.1} quality="high" />);
    expect(screen.getByTestId('joule-heating-readout')).toHaveTextContent('5.00 W');
    expect(screen.getByTestId('joule-heating-readout')).toHaveTextContent('300 J');
    expect(screen.getByTestId('joule-heating-readout')).toHaveTextContent('0.0833 Wh');
    expect(screen.getByRole('img', { name: /Q 是熱量|产生热量 300 焦耳/ })).toBeInTheDocument();
    expect(screen.getByText(/不预测温度、热容量或散热/)).toBeInTheDocument();
  });

  it('steps from the object and resistor power to Joule heating', () => {
    const { rerender } = render(<JouleHeatingAnimation params={defaults} progress={0.1} quality="medium" />);
    expect(screen.getByTestId('joule-heating-step')).toHaveTextContent('第 1 步 / 3');
    rerender(<JouleHeatingAnimation params={defaults} progress={0.5} quality="medium" />);
    expect(screen.getByTestId('joule-heating-step')).toHaveTextContent('第 2 步 / 3');
    rerender(<JouleHeatingAnimation params={defaults} progress={1} quality="medium" />);
    expect(screen.getByTestId('joule-heating-step')).toHaveTextContent('第 3 步 / 3');
    expect(screen.getByTestId('joule-heating-equation')).toHaveTextContent('Q = PΔt = 300 J');
  });

  it('updates the displayed heat with parameters and handles zero current', () => {
    const { rerender } = render(<JouleHeatingAnimation params={defaults} progress={1} quality="low" />);
    rerender(<JouleHeatingAnimation params={{ currentA: 1, resistanceOhm: 30, durationMinutes: 2 }} progress={1} quality="low" />);
    expect(screen.getByTestId('joule-heating-readout')).toHaveTextContent('30.0 W');
    expect(screen.getByTestId('joule-heating-readout')).toHaveTextContent('3,600 J');
    rerender(<JouleHeatingAnimation params={{ currentA: 0, resistanceOhm: 30, durationMinutes: 2 }} progress={1} quality="low" />);
    expect(screen.getByTestId('joule-heating-readout')).toHaveTextContent('0.00 W');
    expect(screen.getByTestId('joule-heating-readout')).toHaveTextContent('0.00 J');
  });
});
