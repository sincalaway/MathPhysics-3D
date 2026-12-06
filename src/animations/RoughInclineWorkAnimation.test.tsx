import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import RoughInclineWorkAnimation from './RoughInclineWorkAnimation';
import type { AnimationProps } from './types';

const baseProps: AnimationProps = { params: {}, progress: 1, quality: 'medium' };

describe('粗糙斜面动画的动摩擦零值边界', () => {
  it('μₖ=0 时字幕、可访问名称与图形均明确表示摩擦力为零', () => {
    const { container } = render(
      <RoughInclineWorkAnimation {...baseProps} params={{ frictionCoefficient: 0 }} />,
    );
    const image = screen.getByRole('img', { name: /动摩擦力为零/ });

    expect(screen.getByText('动摩擦力为零，位移沿斜面向下')).toBeInTheDocument();
    expect(image).toHaveAttribute('aria-label', expect.stringContaining('摩擦做功 0.00 焦耳'));
    expect(container.querySelector('[data-testid="rough-incline-friction-force"]')).toBeNull();
    expect(container.querySelector('.rough-incline-force-label--friction')).toBeNull();
  });

  it('极小但非零 μₖ 仍显示反向动摩擦及非零力值，而不误报为零', () => {
    const { container } = render(
      <RoughInclineWorkAnimation {...baseProps} params={{ frictionCoefficient: 1e-10 }} />,
    );
    const image = screen.getByRole('img');
    const ariaLabel = image.getAttribute('aria-label') ?? '';
    const forceLabel = container.querySelector('.rough-incline-force-label--friction');

    expect(screen.getByText('滑动期间，动摩擦力与运动方向相反')).toBeInTheDocument();
    expect(ariaLabel).toMatch(/动摩擦力 1\.70e-9 牛顿且方向向上坡/);
    expect(ariaLabel).not.toContain('动摩擦力为零');
    expect(ariaLabel).toContain('摩擦做功 0.00 焦耳');
    expect(forceLabel).toHaveTextContent('摩擦力 1.70e-9 N');
    expect(container.querySelector('[data-testid="rough-incline-friction-force"]')).not.toBeNull();
  });
});
