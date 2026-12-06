import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import MagneticWireForceAnimation from './MagneticWireForceAnimation';
import type { AnimationProps } from './types';
import '../styles.css';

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
    const fieldArrow = () => container.querySelector('.magnetic-field-arrow') as SVGLineElement;
    const currentArrow = () => container.querySelector('.magnetic-current') as SVGLineElement;
    const angleArc = () => container.querySelector('.magnetic-angle-arc') as SVGPathElement;
    expect(container.querySelector('[data-testid="magnetic-wire-force-stage"]')).toHaveAttribute('data-explanation-stage', 'vectors');
    expect(getComputedStyle(fieldArrow()).strokeWidth).toBe('4.5');
    expect(getComputedStyle(currentArrow()).stroke).toBe('#b8ffe9');
    rerender(<MagneticWireForceAnimation {...base} progress={0.5} />);
    expect(container.querySelector('[data-testid="magnetic-wire-force-stage"]')).toHaveAttribute('data-explanation-stage', 'angle-force');
    expect(getComputedStyle(fieldArrow()).strokeWidth).toBe('2');
    expect(getComputedStyle(angleArc()).strokeWidth).toBe('5');
    rerender(<MagneticWireForceAnimation {...base} progress={1} />);
    expect(container.querySelector('[data-testid="magnetic-wire-force-stage"]')).toHaveAttribute('data-explanation-stage', 'result');
    expect(container.querySelector('[data-testid="magnetic-wire-force-stage"]')).toHaveAttribute('data-force-n', '0.400000');
    expect(getComputedStyle(angleArc()).strokeWidth).toBe('2');
    expect(getComputedStyle(container.querySelector('.magnetic-force-vector circle')!).strokeWidth).toBe('4');
    expect(getComputedStyle(container.querySelector('.magnetic-force-out circle[fill="#edc879"]')!).fill).toBe('#edc879');
  });

  it('reports zero directly without displaying an undefined-angle sine formula', () => {
    const { container, rerender } = render(<MagneticWireForceAnimation {...base} params={{ ...base.params, currentA: 0 }} />);
    expect(container.querySelector('svg')?.textContent).toContain('|F| = 0 N');
    expect(container.querySelector('svg')?.textContent).not.toContain('sinθ');
    expect(container.querySelector('svg')?.getAttribute('aria-label')).toContain('不能代入角度形式');
    rerender(<MagneticWireForceAnimation {...base} params={{ ...base.params, magneticFieldT: 0 }} />);
    expect(container.querySelector('svg')?.textContent).toContain('|F| = 0 N');
    expect(container.querySelector('svg')?.textContent).not.toContain('sinθ');
  });

  it('keeps the polite live readout subtree stable during progress-only changes', () => {
    const { rerender } = render(<MagneticWireForceAnimation {...base} progress={0} />);
    const readout = screen.getByTestId('magnetic-wire-readouts');
    const before = readout.innerHTML;
    expect(readout).toHaveAttribute('aria-live', 'polite');
    rerender(<MagneticWireForceAnimation {...base} progress={0.5} />);
    expect(readout.innerHTML).toBe(before);
    rerender(<MagneticWireForceAnimation {...base} params={{ ...base.params, currentA: 3 }} progress={0.5} />);
    expect(readout.innerHTML).not.toBe(before);
  });
});
