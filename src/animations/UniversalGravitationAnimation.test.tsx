import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import UniversalGravitationAnimation from './UniversalGravitationAnimation';

describe('两点质量万有引力动画', () => {
  it('显示科学记数法、等大反向关系和静态边界', () => {
    const { container } = render(<UniversalGravitationAnimation params={{ mass1Kg: 1, mass2Kg: 1, distanceM: 1 }} progress={0.5} quality="medium" />);
    expect(screen.getByRole('img', { name: /引力 6\.674e-11 牛顿/ })).toBeInTheDocument();
    expect(container.querySelector('[data-testid="universal-gravitation-stage"]')).toHaveAttribute('data-force-n', '6.674300e-11');
    expect(screen.getByText(/不表示真实运动/)).toBeInTheDocument();
    expect(screen.getByRole('region')).toHaveAttribute('tabindex', '0');
  });

  it('两支力箭头指向对方，讲解进度不移动质点', () => {
    const { container, rerender } = render(<UniversalGravitationAnimation params={{ mass1Kg: 5, mass2Kg: 10, distanceM: 2 }} progress={0.2} quality="medium" />);
    const masses = [...container.querySelectorAll<SVGCircleElement>('.universal-gravitation-mass')];
    const forceOne = container.querySelector<SVGLineElement>('.universal-gravitation-force--one');
    const forceTwo = container.querySelector<SVGLineElement>('.universal-gravitation-force--two');
    expect(masses).toHaveLength(2);
    expect(forceOne).not.toBeNull();
    expect(forceTwo).not.toBeNull();
    expect(Number(forceOne?.getAttribute('x2'))).toBeGreaterThan(Number(forceOne?.getAttribute('x1')));
    expect(Number(forceTwo?.getAttribute('x2'))).toBeLessThan(Number(forceTwo?.getAttribute('x1')));
    const initialCenters = masses.map((mass) => mass.getAttribute('cx'));
    const initialLengthOne = Math.abs(Number(forceOne?.getAttribute('x2')) - Number(forceOne?.getAttribute('x1')));
    const initialLengthTwo = Math.abs(Number(forceTwo?.getAttribute('x2')) - Number(forceTwo?.getAttribute('x1')));
    expect(initialCenters).toEqual(['150', '530']);

    rerender(<UniversalGravitationAnimation params={{ mass1Kg: 5, mass2Kg: 10, distanceM: 2 }} progress={0.9} quality="medium" />);
    const progressedMasses = [...container.querySelectorAll<SVGCircleElement>('.universal-gravitation-mass')];
    const progressedArrows = [...container.querySelectorAll<SVGLineElement>('.universal-gravitation-force')];
    expect(progressedMasses.map((mass) => mass.getAttribute('cx'))).toEqual(initialCenters);
    expect(Math.abs(Number(progressedArrows[0].getAttribute('x2')) - Number(progressedArrows[0].getAttribute('x1')))).toBeGreaterThan(initialLengthOne);
    expect(Math.abs(Number(progressedArrows[1].getAttribute('x2')) - Number(progressedArrows[1].getAttribute('x1')))).toBeGreaterThan(initialLengthTwo);
    expect(screen.getByRole('img')).toHaveAccessibleName(/只改变讲解箭头的显现长度/);
    expect(screen.getByText(/不表示真实运动或力大小比例/)).toBeInTheDocument();
  });

  it('质点和文字标注位于 SVG 画布边界内', () => {
    const { container } = render(<UniversalGravitationAnimation params={{ mass1Kg: 5, mass2Kg: 10, distanceM: 2 }} progress={1} quality="medium" />);
    const svg = container.querySelector('svg');
    expect(svg).toHaveAttribute('viewBox', '0 0 680 315');
    for (const circle of container.querySelectorAll<SVGCircleElement>('.universal-gravitation-mass')) {
      const cx = Number(circle.getAttribute('cx'));
      const radius = Number(circle.getAttribute('r'));
      expect(cx - radius).toBeGreaterThanOrEqual(0);
      expect(cx + radius).toBeLessThanOrEqual(680);
    }
    for (const text of container.querySelectorAll<SVGTextElement>('svg text')) {
      const x = Number(text.getAttribute('x'));
      expect(x).toBeGreaterThanOrEqual(0);
      expect(x).toBeLessThanOrEqual(680);
    }
    expect(screen.getByText(/进度 100%/)).toBeInTheDocument();
  });

  it('非法参数与非有限进度安全回退到有效静态示意', () => {
    const { container, rerender } = render(<UniversalGravitationAnimation params={{ mass1Kg: Number.NaN, mass2Kg: Number.POSITIVE_INFINITY, distanceM: -1 }} progress={Number.NaN} quality="medium" />);
    expect(screen.getByRole('img')).toHaveAccessibleName(/质量一 5 千克，质量二 10 千克，距离 2 米/);
    expect(container.querySelector('[data-testid="universal-gravitation-stage"]')).toHaveAttribute('data-progress', '0.000');
    expect(container.querySelector('[data-testid="universal-gravitation-stage"]')).toHaveAttribute('data-force-n', '8.342875e-10');
    rerender(<UniversalGravitationAnimation params={{ mass1Kg: 1e308, mass2Kg: 10, distanceM: 2 }} progress={1.5} quality="medium" />);
    expect(screen.getByRole('img')).toHaveAccessibleName(/质量一 5 千克/);
    expect(container.querySelector('[data-testid="universal-gravitation-stage"]')).toHaveAttribute('data-progress', '1.000');
  });
});
