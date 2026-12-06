import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import MagneticWireForceAnimation from './MagneticWireForceAnimation';
import type { AnimationProps } from './types';

const base: AnimationProps = { params: { currentA: 2, wireLengthM: 0.5, magneticFieldT: 0.4 }, progress: 0, quality: 'medium' };

describe('MagneticWireForceAnimation geometry contract', () => {
  it.each([[30, '30°'], [90, '90°'], [150, '150°']] as const)('shows actual angle for forward current at α=%s', (alpha, label) => {
    render(<MagneticWireForceAnimation {...base} params={{ ...base.params, angleDeg: alpha, currentDirection: 1 }} />);
    expect(screen.getByTestId('magnetic-wire-force-stage')).toHaveAttribute('data-actual-angle', alpha.toFixed(6));
    expect(screen.getByText(`θ=${label}`)).toBeInTheDocument();
    expect(document.querySelector('.magnetic-wire-field-component')).toHaveAttribute('x2', expect.stringMatching(/./));
    expect(document.querySelectorAll('.magnetic-field-dot')).toHaveLength(0);
  });
  it('reverses current arrow and reports θ=180°−α while field geometry stays α', () => {
    const { container } = render(<MagneticWireForceAnimation {...base} params={{ ...base.params, angleDeg: 30, currentDirection: -1 }} />);
    expect(screen.getByTestId('magnetic-wire-force-stage')).toHaveAttribute('data-actual-angle', '150.000000');
    expect(screen.getByText('θ=150°')).toBeInTheDocument();
    const current = container.querySelector('.magnetic-current');
    expect(current).toHaveAttribute('x2', '298');
    expect(container.querySelector('.magnetic-wire-field-component')).toHaveAttribute('x2', '407.5499814951862');
    expect(container.querySelector('.magnetic-angle-arc')).toHaveAttribute('data-arc-sweep', '1');
  });
  it('draws mutually exclusive out/in glyphs and no glyph for zero force', () => {
    const { container, rerender } = render(<MagneticWireForceAnimation {...base} params={{ ...base.params, angleDeg: 90, currentDirection: 1 }} />);
    expect(container.querySelector('.magnetic-force-out')).toBeInTheDocument();
    expect(container.querySelector('.magnetic-force-out circle[fill="#edc879"]')).toBeInTheDocument();
    expect(container.querySelector('.magnetic-force-into')).not.toBeInTheDocument();
    rerender(<MagneticWireForceAnimation {...base} params={{ ...base.params, angleDeg: 90, currentDirection: -1 }} />);
    expect(container.querySelector('.magnetic-force-out')).not.toBeInTheDocument();
    expect(container.querySelector('.magnetic-force-into')).toBeInTheDocument();
    rerender(<MagneticWireForceAnimation {...base} params={{ ...base.params, angleDeg: 0 }} />);
    expect(container.querySelector('.magnetic-force-vector')).not.toBeInTheDocument();
  });
  it('does not draw field/current direction at zero field/current', () => {
    const { container, rerender } = render(<MagneticWireForceAnimation {...base} params={{ ...base.params, magneticFieldT: 0 }} />);
    expect(container.querySelectorAll('.magnetic-field-arrow, .magnetic-wire-field-component')).toHaveLength(0);
    expect(screen.getAllByText('方向/夹角未定义').length).toBeGreaterThan(0);
    expect(container.querySelector('.magnetic-angle-arc')).not.toBeInTheDocument();
    rerender(<MagneticWireForceAnimation {...base} params={{ ...base.params, currentA: 0 }} />);
    expect(container.querySelector('.magnetic-current')).not.toBeInTheDocument();
  });

  it('uses three explanatory stages without changing the physical result', () => {
    const { container, rerender } = render(<MagneticWireForceAnimation {...base} progress={0} />);
    expect(container.querySelector('[data-testid="magnetic-wire-force-stage"]')).toHaveAttribute('data-explanation-stage', 'vectors');
    rerender(<MagneticWireForceAnimation {...base} progress={0.5} />);
    expect(container.querySelector('[data-testid="magnetic-wire-force-stage"]')).toHaveAttribute('data-explanation-stage', 'angle-force');
    rerender(<MagneticWireForceAnimation {...base} progress={1} />);
    expect(container.querySelector('[data-testid="magnetic-wire-force-stage"]')).toHaveAttribute('data-explanation-stage', 'result');
    expect(container.querySelector('[data-testid="magnetic-wire-force-stage"]')).toHaveAttribute('data-force-n', '0.400000');
  });
});
