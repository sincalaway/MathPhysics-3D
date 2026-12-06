import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { uniformMagneticFieldParticleState } from '../lib/physics';
import UniformMagneticFieldParticleAnimation from './UniformMagneticFieldParticleAnimation';
import type { AnimationProps } from './types';

const base: AnimationProps = { params: { massKg: 1, chargeSign: 1, speedMPerS: 4, fieldDirection: 1 }, progress: 0, quality: 'medium' };

describe('带电粒子垂直匀强磁场二维运动', () => {
  it('满足半径、周期、动能恒定且磁力不做功', () => {
    const s = uniformMagneticFieldParticleState(1, 1, 4, 1, 0.25);
    expect(s.radiusM).toBe(4); expect(s.period).toBeCloseTo(2 * Math.PI); expect(s.time).toBeCloseTo(Math.PI / 2);
    expect(s.kineticEnergyJ).toBe(8); expect(s.workByMagneticForceJ).toBe(0);
    expect(s.velocityX * s.magneticForceX + s.velocityY * s.magneticForceY).toBeCloseTo(0);
  });
  it('电荷符号或磁场方向反转会反转旋向，大小量不变', () => {
    const positive = uniformMagneticFieldParticleState(1, 1, 4, 1, 0.25);
    const negativeQ = uniformMagneticFieldParticleState(1, -1, 4, 1, 0.25);
    const negativeB = uniformMagneticFieldParticleState(1, 1, 4, -1, 0.25);
    expect(positive.rotation).toBe('clockwise'); expect(negativeQ.rotation).toBe('counterclockwise'); expect(negativeB.rotation).toBe('counterclockwise');
    expect(negativeQ.radiusM).toBe(positive.radiusM); expect(negativeB.period).toBe(positive.period);
  });
  it('周期与速率独立，端点相位回到初始位置', () => {
    expect(uniformMagneticFieldParticleState(2, 3, 2, 0.5, 0).period).toBeCloseTo(uniformMagneticFieldParticleState(2, 3, 9, 0.5, 0).period);
    expect(uniformMagneticFieldParticleState(2, 3, 2, 0.5, 1).positionX).toBeCloseTo(uniformMagneticFieldParticleState(2, 3, 2, 0.5, 0).positionX);
    expect(() => uniformMagneticFieldParticleState(1, 1, 1, 1, -0.01)).toThrow();
    expect(() => uniformMagneticFieldParticleState(1, 1, 1, 1, 1.01)).toThrow();
    expect(() => uniformMagneticFieldParticleState(1, 0, 1, 1, 0)).toThrow();
    expect(() => uniformMagneticFieldParticleState(1, 1, 1, Number.NaN, 0)).toThrow();
  });
  it('SVG 可访问并标出切向速度、向心磁力与相位时间', () => {
    render(<UniformMagneticFieldParticleAnimation {...base} progress={0.25} />);
    expect(screen.getByRole('img', { name: /四分之一周期.*磁力不做功/ })).toBeInTheDocument();
    expect(screen.getByTestId('uniform-magnetic-field-particle-2d')).toHaveAttribute('data-time', String((Math.PI / 2).toFixed(6)));
    expect(screen.getByTestId('magnetic-particle-velocity')).toBeInTheDocument(); expect(screen.getByTestId('magnetic-particle-force')).toBeInTheDocument();
  });
  it('四组电荷和场方向在起点的箭头切向且指向圆心', () => {
    const { rerender } = render(<UniformMagneticFieldParticleAnimation {...base} />);
    for (const chargeSign of [1, -1]) for (const fieldDirection of [1, -1]) {
      rerender(<UniformMagneticFieldParticleAnimation {...base} params={{ ...base.params, chargeSign, fieldDirection }} />);
      const v = screen.getByTestId('magnetic-particle-velocity');
      const force = screen.getByTestId('magnetic-particle-force');
      const x = (el: HTMLElement, attribute: string) => Number(el.getAttribute(attribute));
      expect(x(v, 'x2')).toBeCloseTo(x(v, 'x1'));
      expect(Math.sign(x(v, 'y2') - x(v, 'y1'))).toBe(chargeSign * fieldDirection);
      expect(x(force, 'x2')).toBeLessThan(x(force, 'x1'));
      expect(x(force, 'y2')).toBeCloseTo(x(force, 'y1'));
    }
    expect(screen.getByRole('img')).toHaveAttribute('aria-label', expect.stringContaining('当前时刻 t=0.00 秒'));
    rerender(<UniformMagneticFieldParticleAnimation {...base} progress={0.5} />);
    expect(screen.getByRole('img')).toHaveAttribute('aria-label', expect.stringContaining('当前时刻 t=3.14 秒'));
    expect(screen.getByRole('img')).toHaveAttribute('aria-label', expect.stringContaining('四分之一周期参考时刻为 1.57 秒'));
  });
  it('出屏磁场使用圆点，入屏磁场使用叉号', () => {
    const { rerender } = render(<UniformMagneticFieldParticleAnimation {...base} />);
    for (const symbol of screen.getAllByTestId('particle-field-symbol')) {
      expect(symbol).toHaveAttribute('data-direction', 'out');
      expect(symbol.querySelector('.particle-field-center')).toBeInTheDocument();
      expect(symbol.querySelector('.particle-field-cross')).not.toBeInTheDocument();
    }
    rerender(<UniformMagneticFieldParticleAnimation {...base} params={{ ...base.params, fieldDirection: -1 }} />);
    for (const symbol of screen.getAllByTestId('particle-field-symbol')) {
      expect(symbol).toHaveAttribute('data-direction', 'in');
      expect(symbol.querySelector('.particle-field-cross')).toBeInTheDocument();
      expect(symbol.querySelector('.particle-field-center')).not.toBeInTheDocument();
    }
  });
});
