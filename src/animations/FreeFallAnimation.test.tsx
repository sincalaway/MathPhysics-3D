import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import FreeFallAnimation from './FreeFallAnimation';

const props = { params: { timeS: 2 }, progress: 1, quality: 'medium' as const };

describe('FreeFallAnimation', () => {
  it('shows the endpoint state for h=1/2gt² and v=gt', () => {
    render(<FreeFallAnimation {...props} />);
    expect(screen.getByRole('img', { name: /目标时间 2 秒.*下落距离 19\.6 米，向下速度 19\.6 米每秒/ })).toBeInTheDocument();
    expect(screen.getByTestId('free-fall-readout')).toHaveTextContent('19.6 m');
    expect(screen.getByTestId('free-fall-readout')).toHaveTextContent('19.6 m/s');
    expect(screen.getByTestId('free-fall-step')).toHaveTextContent('讲解步骤 4/4');

    const velocityArrow = screen.getByTestId('free-fall-velocity-arrow');
    expect(Number(velocityArrow.getAttribute('y2'))).toBeGreaterThan(Number(velocityArrow.getAttribute('y1')));
  });

  it('starts at rest with no velocity vector and keeps gravity directed downward', () => {
    render(<FreeFallAnimation params={{ timeS: 2 }} progress={0} quality="medium" />);
    expect(screen.getByTestId('free-fall-readout')).toHaveTextContent('0 m');
    expect(screen.getByTestId('free-fall-readout')).toHaveTextContent('0 m/s');
    expect(screen.queryByTestId('free-fall-velocity-arrow')).not.toBeInTheDocument();
    const gravityArrow = screen.getByTestId('free-fall-gravity-arrow');
    expect(Number(gravityArrow.getAttribute('y2'))).toBeGreaterThan(Number(gravityArrow.getAttribute('y1')));
    expect(screen.getByTestId('free-fall-step')).toHaveTextContent('讲解步骤 1/4');
  });

  it('normalizes any positive target distance to the full drawing path and handles invalid parameters safely', () => {
    const { rerender } = render(<FreeFallAnimation params={{ timeS: 0.1 }} progress={1} quality="medium" />);
    expect(screen.getByTestId('free-fall-object')).toHaveAttribute('cy', '202');
    expect(screen.getByTestId('free-fall-readout')).toHaveTextContent('0.05 m');
    expect(screen.getByTestId('free-fall-readout')).toHaveTextContent('0.98 m/s');

    rerender(<FreeFallAnimation params={{ timeS: 0 }} progress={1} quality="medium" />);
    expect(screen.getByTestId('free-fall-readout')).toHaveTextContent('0 s');
    expect(screen.getByTestId('free-fall-readout')).toHaveTextContent('0 m/s');
    expect(screen.queryByTestId('free-fall-velocity-arrow')).not.toBeInTheDocument();

    rerender(<FreeFallAnimation params={{ timeS: 99 }} progress={Number.NaN} quality="medium" />);
    expect(screen.getByTestId('free-fall-readout')).toHaveTextContent('2 s');
    expect(screen.getByTestId('free-fall-readout')).toHaveTextContent('0 m');
  });

  it('rounds half-hundredth display values consistently', () => {
    render(<FreeFallAnimation params={{ timeS: 3 }} progress={0.5} quality="medium" />);
    expect(screen.getByTestId('free-fall-readout')).toHaveTextContent('11.03 m');
    expect(screen.getByTestId('free-fall-step')).toHaveTextContent('讲解步骤 3/4');
  });
});
