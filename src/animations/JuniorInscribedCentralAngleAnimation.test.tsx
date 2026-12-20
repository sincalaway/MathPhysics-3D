import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import JuniorInscribedCentralAngleAnimation from './JuniorInscribedCentralAngleAnimation';

const quality = 'medium' as const;

describe('JuniorInscribedCentralAngleAnimation', () => {
  it('renders an accessible, keyboard-focusable horizontally scrollable stage', () => {
    render(<JuniorInscribedCentralAngleAnimation params={{ angle: 80, vertexAngle: 180 }} progress={1} quality={quality} />);
    const stage = screen.getByTestId('junior-inscribed-central-angle-stage');
    expect(stage).toHaveAttribute('role', 'region');
    expect(stage).toHaveAttribute('tabindex', '0');
    expect(stage).toHaveClass('junior-inscribed-central-angle-stage');
    expect(stage).toHaveStyle({ overflowX: 'auto' });
    expect(screen.getByRole('img')).toHaveStyle({ minWidth: '820px' });
    expect(screen.getByRole('img')).toHaveAccessibleName(expect.stringContaining('∠AOB=80°'));
    expect(screen.getByRole('img')).toHaveAccessibleName(expect.stringContaining('∠ACB=40°'));
  });

  it('keeps displayed central and inscribed angles synchronized for non-default parameters', () => {
    render(<JuniorInscribedCentralAngleAnimation params={{ angle: 135, vertexAngle: 207.5 }} progress={0.5} quality={quality} />);
    const readout = screen.getByTestId('junior-inscribed-central-angle-readout');
    expect(readout).toHaveTextContent('圆心角 ∠AOB135°');
    expect(readout).toHaveTextContent('圆周角 ∠ACB67.5°');
    expect(readout).toHaveTextContent('angle=135° · vertexAngle=207.5°');
    expect(screen.getByTestId('junior-inscribed-central-angle-step')).toHaveTextContent('第 2 步');
    expect(screen.getByRole('img')).toHaveAccessibleName(expect.stringContaining('圆周角是圆心角的一半'));
  });

  it.each([[0, '第 1 步'], [0.4, '第 2 步'], [0.8, '第 3 步']])('maps progress to explanation only, not time (%s)', (progress, step) => {
    render(<JuniorInscribedCentralAngleAnimation params={{ angle: 40, vertexAngle: 140 }} progress={progress} quality={quality} />);
    expect(screen.getByTestId('junior-inscribed-central-angle-step')).toHaveTextContent(step);
    expect(screen.getByTestId('junior-inscribed-central-angle-step')).not.toHaveTextContent('秒');
  });

  it('accepts both inclusive parameter endpoints', () => {
    render(<JuniorInscribedCentralAngleAnimation params={{ angle: 160, vertexAngle: 220 }} progress={1} quality={quality} />);
    expect(screen.getByRole('img')).toHaveAccessibleName(expect.stringContaining('∠AOB=160°'));
    expect(screen.getByRole('img')).toHaveAccessibleName(expect.stringContaining('∠ACB=80°'));
    expect(screen.getByTestId('junior-inscribed-central-angle-readout')).toHaveTextContent('vertexAngle=220°');
  });

  it('falls back explicitly when animation parameters are malformed', () => {
    render(<JuniorInscribedCentralAngleAnimation params={{ angle: 161, vertexAngle: Number.NaN }} progress={Number.NaN} quality={quality} />);
    expect(screen.getByRole('img')).toHaveAccessibleName(expect.stringContaining('∠AOB=80°'));
    expect(screen.getByRole('img')).toHaveAccessibleName(expect.stringContaining('∠ACB=40°'));
    expect(screen.getByTestId('junior-inscribed-central-angle-readout')).toHaveTextContent('angle=80° · vertexAngle=180°');
  });
});
