import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import VerticalUpwardDescentAnimation from './VerticalUpwardDescentAnimation';

describe('VerticalUpwardDescentAnimation', () => {
  it('starts at the apex with zero velocity and downward acceleration', () => {
    render(<VerticalUpwardDescentAnimation params={{ initialSpeed: 20, gravity: 9.8 }} progress={0} quality="medium" />);
    expect(screen.getByRole('img', { name: /位于最高点，速度为零/ })).toBeInTheDocument();
    expect(screen.getByTestId('vertical-descent-readout')).toHaveTextContent('2.04 s');
    expect(screen.getByTestId('vertical-descent-readout')).toHaveTextContent('20.41 m');
    expect(screen.getByTestId('vertical-descent-readout')).toHaveTextContent('0 m/s');
    expect(screen.getByTestId('vertical-descent-readout')).toHaveTextContent('−9.8 m/s²');
    expect(screen.queryByTestId('vertical-descent-velocity-arrow')).not.toBeInTheDocument();
    expect(screen.getByTestId('vertical-descent-step')).toHaveTextContent('讲解步骤 1/4');
  });

  it('shows signed downward velocity, lower height, and total elapsed time midway', () => {
    render(<VerticalUpwardDescentAnimation params={{ initialSpeed: 20, gravity: 10 }} progress={0.5} quality="medium" />);
    expect(screen.getByTestId('vertical-descent-readout')).toHaveTextContent('1 s');
    expect(screen.getByTestId('vertical-descent-readout')).toHaveTextContent('3 s');
    expect(screen.getByTestId('vertical-descent-readout')).toHaveTextContent('15 m');
    expect(screen.getByTestId('vertical-descent-readout')).toHaveTextContent('-10 m/s');
    expect(screen.getByTestId('vertical-descent-step')).toHaveTextContent('讲解步骤 3/4');
    const velocityArrow = screen.getByTestId('vertical-descent-velocity-arrow');
    expect(Number(velocityArrow.getAttribute('y2'))).toBeGreaterThan(Number(velocityArrow.getAttribute('y1')));
  });

  it('ends at launch height without implying ground impact or rebound', () => {
    render(<VerticalUpwardDescentAnimation params={{ initialSpeed: 20, gravity: 10 }} progress={1} quality="medium" />);
    expect(screen.getByRole('img', { name: /已返回抛出高度，速度向下且大小等于初速度；不表示碰撞/ })).toBeInTheDocument();
    expect(screen.getByTestId('vertical-descent-readout')).toHaveTextContent('4 s');
    expect(screen.getByTestId('vertical-descent-readout')).toHaveTextContent('0 m');
    expect(screen.getByTestId('vertical-descent-readout')).toHaveTextContent('-20 m/s');
    expect(screen.getByTestId('vertical-descent-status')).toHaveTextContent('不表示地面或碰撞');
    expect(screen.getByTestId('vertical-descent-step')).toHaveTextContent('讲解步骤 4/4');
  });

  it('clamps progress and parameters to their illustrative limits', () => {
    const { rerender } = render(<VerticalUpwardDescentAnimation params={{ initialSpeed: 40, gravity: 8 }} progress={-1} quality="medium" />);
    expect(screen.getByTestId('vertical-descent-svg').getAttribute('aria-label')).toMatch(/初速度 30 米每秒/);
    expect(screen.queryByTestId('vertical-descent-velocity-arrow')).not.toBeInTheDocument();
    rerender(<VerticalUpwardDescentAnimation params={{ initialSpeed: 40, gravity: 8 }} progress={2} quality="medium" />);
    expect(screen.getByTestId('vertical-descent-readout')).toHaveTextContent('-30 m/s');
    expect(screen.getByTestId('vertical-descent-status')).toHaveTextContent('不是真实计时');
  });
});
