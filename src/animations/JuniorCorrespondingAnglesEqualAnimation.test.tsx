import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import JuniorCorrespondingAnglesEqualAnimation from './JuniorCorrespondingAnglesEqualAnimation';

const quality = 'medium' as const;

describe('JuniorCorrespondingAnglesEqualAnimation', () => {
  it('renders one corresponding pair in a named keyboard-focusable scroll region', () => {
    render(<JuniorCorrespondingAnglesEqualAnimation params={{ angle: 60 }} progress={1} quality={quality} />);
    const stage = screen.getByTestId('junior-corresponding-angles-equal-stage');
    expect(stage).toHaveAttribute('role', 'region');
    expect(stage).toHaveAttribute('tabindex', '0');
    expect(stage).toHaveStyle({ overflowX: 'auto' });
    expect(screen.getByRole('img')).toHaveStyle({ minWidth: '1030px' });
    expect(screen.getByRole('img')).toHaveAccessibleName(expect.stringContaining('∠BPR 与 ∠DQP 相等，均为 60°'));
    expect(stage).toHaveTextContent('ℓ₁ ∥ ℓ₂');
    expect(stage).toHaveTextContent('m(∠BPR) = m(∠DQP)');
  });

  it.each([30, 150])('keeps the corresponding pair equal at the inclusive endpoint %s°', (angle) => {
    render(<JuniorCorrespondingAnglesEqualAnimation params={{ angle }} progress={1} quality={quality} />);
    expect(screen.getByRole('img')).toHaveAccessibleName(expect.stringContaining(`均为 ${angle}°`));
    expect(screen.getByTestId('junior-corresponding-angles-equal-readout')).toHaveTextContent(`m(∠BPR)${angle}°`);
    expect(screen.getByTestId('junior-corresponding-angles-equal-readout')).toHaveTextContent(`m(∠DQP)${angle}°`);
  });

  it.each([
    [0, '第 1 步', 'ℓ₁ 与 ℓ₂ 平行'],
    [0.25, '第 2 步', '相同相对位置'],
    [0.5, '第 3 步', '一对同位角'],
    [0.75, '第 4 步', '同位角相等；当前 θ=60°'],
  ] as const)('shows explanation stage %s without presenting progress as elapsed time', (progress, stageText, expected) => {
    render(<JuniorCorrespondingAnglesEqualAnimation params={{ angle: 60 }} progress={progress} quality={quality} />);
    const note = screen.getByTestId('junior-corresponding-angles-equal-step');
    expect(note).toHaveTextContent(stageText);
    expect(note).toHaveTextContent(expected);
    expect(note).not.toHaveTextContent('秒');
  });

  it('uses documented defaults when angle or progress is malformed', () => {
    render(<JuniorCorrespondingAnglesEqualAnimation params={{ angle: Number.NaN }} progress={Number.NaN} quality={quality} />);
    expect(screen.getByRole('img')).toHaveAccessibleName(expect.stringContaining('均为 60°'));
    expect(screen.getByTestId('junior-corresponding-angles-equal-step')).toHaveTextContent('第 1 步');
  });
});
