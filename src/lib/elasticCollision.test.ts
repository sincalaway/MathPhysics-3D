import { describe, expect, it } from 'vitest';
import { elasticCollisionState } from './elasticCollision';

describe('一维理想弹性碰撞模型', () => {
  it('用动量与平动动能守恒联立求解带符号的碰后速度', () => {
    const state = elasticCollisionState(2, 3, 5, -1);
    expect(state.velocity1After).toBeCloseTo(-2.2, 12);
    expect(state.velocity2After).toBeCloseTo(3.8, 12);
    expect(state.momentumChange1).toBeCloseTo(-14.4, 12);
    expect(state.momentumChange2).toBeCloseTo(14.4, 12);
    expect(state.momentumChangeTotal).toBeCloseTo(0, 12);
    expect(state.momentumBefore).toBe(7);
    expect(state.momentumAfter).toBeCloseTo(7, 12);
    expect(state.kineticEnergyBefore).toBe(26.5);
    expect(state.kineticEnergyAfter).toBeCloseTo(26.5, 12);
    expect(state.relativeVelocityBefore).toBe(6);
    expect(state.relativeVelocityAfter).toBeCloseTo(-6, 12);
  });

  it('等质量物体交换速度，碰前同速时两物体速度保持不变', () => {
    const exchange = elasticCollisionState(1, 1, 7, -2);
    expect(exchange.velocity1After).toBe(-2);
    expect(exchange.velocity2After).toBe(7);

    const sameSpeed = elasticCollisionState(0.5, 4, -3, -3);
    expect(sameSpeed.velocity1After).toBe(-3);
    expect(sameSpeed.velocity2After).toBe(-3);
    expect(sameSpeed.relativeVelocityBefore).toBe(0);
    expect(sameSpeed.relativeVelocityAfter).toBe(0);
    expect(sameSpeed.momentumChange1).toBe(0);
    expect(sameSpeed.momentumChange2).toBe(0);
    expect(sameSpeed.momentumChangeTotal).toBe(0);
  });

  it('轻物体撞向静止重物体时可反弹，守恒式仍成立', () => {
    const state = elasticCollisionState(1, 4, 6, 0);
    expect(state.velocity1After).toBeCloseTo(-3.6, 12);
    expect(state.velocity2After).toBeCloseTo(2.4, 12);
    expect(state.momentumAfter).toBeCloseTo(state.momentumBefore, 12);
    expect(state.momentumChange1).toBeCloseTo(-9.6, 12);
    expect(state.momentumChange2).toBeCloseTo(9.6, 12);
    expect(state.momentumChangeTotal).toBeCloseTo(0, 12);
    expect(state.kineticEnergyAfter).toBeCloseTo(state.kineticEnergyBefore, 12);
  });

  it('拒绝非正质量、非有限输入、总质量溢出和非有限结果', () => {
    expect(() => elasticCollisionState(0, 1, 1, 0)).toThrow(RangeError);
    expect(() => elasticCollisionState(1, -1, 1, 0)).toThrow(RangeError);
    expect(() => elasticCollisionState(1, 1, Number.NaN, 0)).toThrow(RangeError);
    expect(() => elasticCollisionState(1, 1, Number.POSITIVE_INFINITY, 0)).toThrow(RangeError);
    expect(() => elasticCollisionState(Number.MAX_VALUE, Number.MAX_VALUE, 1, 0)).toThrow(RangeError);
    expect(() => elasticCollisionState(1, 1, Number.MAX_VALUE, -Number.MAX_VALUE)).toThrow(RangeError);
  });
});
