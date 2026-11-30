import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import VerticalUpwardThrowAnimation from './VerticalUpwardThrowAnimation';

describe('VerticalUpwardThrowAnimation', () => {
  it('shows the apex with zero velocity while keeping acceleration directed downward', () => {
    render(<VerticalUpwardThrowAnimation params={{ initialSpeed: 20, gravity: 9.8 }} progress={1} quality="medium" />);
    expect(screen.getByRole('img', { name: /已到最高点，速度为零，加速度仍向下/ })).toBeInTheDocument();
    expect(screen.getByTestId('vertical-throw-readout')).toHaveTextContent('2.04 s');
    expect(screen.getByTestId('vertical-throw-readout')).toHaveTextContent('20.41 m');
    expect(screen.getByTestId('vertical-throw-readout')).toHaveTextContent('0 m/s');
    expect(screen.getByTestId('vertical-throw-readout')).toHaveTextContent('−9.8 m/s²');
    expect(screen.queryByTestId('vertical-throw-velocity-arrow')).not.toBeInTheDocument();
    expect(screen.getByTestId('vertical-throw-step')).toHaveTextContent('讲解步骤 4/4');
    const gravityArrow = screen.getByTestId('vertical-throw-gravity-arrow');
    expect(Number(gravityArrow.getAttribute('y2'))).toBeGreaterThan(Number(gravityArrow.getAttribute('y1')));
  });

  it('maps the explanatory progress to a calculation time within the ascent', () => {
    render(<VerticalUpwardThrowAnimation params={{ initialSpeed: 20, gravity: 10 }} progress={0.5} quality="medium" />);
    expect(screen.getByTestId('vertical-throw-readout')).toHaveTextContent('1 s');
    expect(screen.getByTestId('vertical-throw-readout')).toHaveTextContent('15 m');
    expect(screen.getByTestId('vertical-throw-readout')).toHaveTextContent('10 m/s');
    expect(screen.getByTestId('vertical-throw-step')).toHaveTextContent('讲解步骤 3/4');
    expect(screen.getByTestId('vertical-throw-status')).toHaveTextContent('讲解用时');
  });

  it('clamps the progress range and keeps an upward velocity arrow before the apex', () => {
    const { rerender } = render(<VerticalUpwardThrowAnimation params={{ initialSpeed: 20, gravity: 10 }} progress={-1} quality="medium" />);
    expect(screen.getByTestId('vertical-throw-readout')).toHaveTextContent('20 m/s');
    expect(screen.getByTestId('vertical-throw-velocity-arrow')).toBeInTheDocument();
    rerender(<VerticalUpwardThrowAnimation params={{ initialSpeed: 20, gravity: 10 }} progress={2} quality="medium" />);
    expect(screen.getByTestId('vertical-throw-readout')).toHaveTextContent('0 m/s');
    expect(screen.queryByTestId('vertical-throw-velocity-arrow')).not.toBeInTheDocument();
  });
});
