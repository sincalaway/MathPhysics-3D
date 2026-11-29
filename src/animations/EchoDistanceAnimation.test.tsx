import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import EchoDistanceAnimation from './EchoDistanceAnimation';

const baseProps = { params: {}, quality: 'medium' as const };

describe('EchoDistanceAnimation', () => {
  it('shows the default air reference values and formula readout', () => {
    render(<EchoDistanceAnimation {...baseProps} progress={0} />);

    expect(screen.getByTestId('echo-distance-readouts')).toHaveTextContent('68.60 m');
    expect(screen.getByTestId('echo-distance-readouts')).toHaveTextContent('137.20 m');
    expect(screen.getByTestId('echo-distance-readouts')).toHaveTextContent('0.40 s');
    expect(screen.getByText('d = v tₑ / 2')).toBeInTheDocument();
    expect(screen.getByRole('img', { name: /单程距离 d 为 68\.60 米.*往返总路程 2d 为 137\.20 米/i })).toBeInTheDocument();
    expect(screen.getByText(/20°C 左右的空气中，声音速度约为 343 m\/s/)).toBeInTheDocument();
  });

  it('places the pulse at the reflector at halfway and back at the source at the end', () => {
    const { rerender } = render(<EchoDistanceAnimation {...baseProps} progress={0.5} />);
    expect(screen.getByTestId('echo-distance-pulse')).toHaveAttribute('cx', '548');

    rerender(<EchoDistanceAnimation {...baseProps} progress={1} />);
    expect(screen.getByTestId('echo-distance-pulse')).toHaveAttribute('cx', '72');
  });

  it('clamps nonfinite progress to the start boundary', () => {
    render(<EchoDistanceAnimation {...baseProps} progress={Number.NaN} />);
    expect(screen.getByTestId('echo-distance-pulse')).toHaveAttribute('cx', '72');
    expect(screen.getByTestId('echo-distance-readouts')).toHaveTextContent('0%');
  });
});
