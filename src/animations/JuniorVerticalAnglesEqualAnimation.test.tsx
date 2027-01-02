import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import JuniorVerticalAnglesEqualAnimation from './JuniorVerticalAnglesEqualAnimation';

const quality = 'medium' as const;

describe('JuniorVerticalAnglesEqualAnimation', () => {
  it('renders a named, keyboard-focusable horizontally scrollable intersection diagram', () => {
    render(<JuniorVerticalAnglesEqualAnimation params={{ angle: 60 }} progress={1} quality={quality} />);
    const stage = screen.getByTestId('junior-vertical-angles-equal-stage');
    expect(stage).toHaveAttribute('role', 'region');
    expect(stage).toHaveAttribute('tabindex', '0');
    expect(stage).toHaveStyle({ overflowX: 'auto' });
    expect(screen.getByRole('img')).toHaveStyle({ minWidth: '820px' });
    expect(screen.getByRole('img')).toHaveAccessibleName(expect.stringContaining('∠BOC=∠DOA=60°'));
    expect(screen.getByRole('img')).toHaveAccessibleName(expect.stringContaining('∠AOB=∠COD=120°'));
    expect(stage).toHaveTextContent('对顶角 ∠BOC=∠DOA=60°');
    expect(stage).toHaveTextContent('另一组对顶角 ∠AOB=∠COD=120°');
  });

  it('keeps both opposite-angle pairs synchronized when the angle changes', () => {
    render(<JuniorVerticalAnglesEqualAnimation params={{ angle: 135 }} progress={0.5} quality={quality} />);
    const readout = screen.getByTestId('junior-vertical-angles-equal-readout');
    expect(readout).toHaveTextContent('∠BOC135°');
    expect(readout).toHaveTextContent('对顶角 ∠DOA135°');
    expect(readout).toHaveTextContent('∠AOB45°');
    expect(readout).toHaveTextContent('对顶角 ∠COD45°');
    expect(screen.getByTestId('junior-vertical-angles-equal-step')).toHaveTextContent('第 3 步');
  });

  it.each([
    [0, '第 1 步', '两组对顶角'],
    [0.2, '第 2 步', 'm(∠BOC)+m(∠COD)=180°'],
    [0.4, '第 3 步', 'm(∠AOB)=m(∠COD)'],
    [0.6, '第 4 步', 'm(∠AOB)+m(∠DOA)=180°'],
    [0.8, '第 5 步', 'm(∠BOC)=m(∠DOA)'],
  ] as const)('shows proof stage %s as an explanation rather than elapsed time', (progress, step, expected) => {
    render(<JuniorVerticalAnglesEqualAnimation params={{ angle: 60 }} progress={progress} quality={quality} />);
    const stepNote = screen.getByTestId('junior-vertical-angles-equal-step');
    expect(stepNote).toHaveTextContent(step);
    expect(stepNote).not.toHaveTextContent('秒');
    expect(screen.getByTestId('junior-vertical-angles-equal-stage')).toHaveTextContent(expected);
  });

  it.each([30, 150])('accepts inclusive angle endpoint %s° without changing opposite-angle equality', (angle) => {
    render(<JuniorVerticalAnglesEqualAnimation params={{ angle }} progress={1} quality={quality} />);
    const adjacent = 180 - angle;
    expect(screen.getByRole('img')).toHaveAccessibleName(expect.stringContaining(`∠BOC=∠DOA=${angle}°`));
    expect(screen.getByRole('img')).toHaveAccessibleName(expect.stringContaining(`∠AOB=∠COD=${adjacent}°`));
  });

  it('falls back to documented defaults for malformed angle and progress inputs', () => {
    render(<JuniorVerticalAnglesEqualAnimation params={{ angle: Number.NaN }} progress={Number.NaN} quality={quality} />);
    expect(screen.getByRole('img')).toHaveAccessibleName(expect.stringContaining('∠BOC=∠DOA=60°'));
    expect(screen.getByRole('img')).toHaveAccessibleName(expect.stringContaining('∠AOB=∠COD=120°'));
    expect(screen.getByTestId('junior-vertical-angles-equal-step')).toHaveTextContent('第 1 步');
  });
});
