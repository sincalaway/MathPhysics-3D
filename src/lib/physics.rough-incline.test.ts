import { describe, expect, it } from 'vitest';
import { roughInclineWorkState } from './physics.rough-incline';

describe('roughInclineWorkState', () => {
  it('净力为正时加速，并分别计算两种功', () => {
    const state = roughInclineWorkState(2, 3, 30, 0.1, 2, 0.5);

    expect(state.progress).toBe(0.5);
    expect(state.requestedDisplacement).toBe(1);
    expect(state.displacement).toBe(1);
    expect(state.gravityForce).toBeCloseTo(9.8);
    expect(state.normalForce).toBeCloseTo(2 * 9.8 * Math.cos(Math.PI / 6));
    expect(state.frictionForce).toBeCloseTo(0.1 * state.normalForce);
    expect(state.netForce).toBeGreaterThan(0);
    expect(state.gravityWork).toBeCloseTo(state.gravityForce);
    expect(state.frictionWork).toBeCloseTo(-state.frictionForce);
    expect(state.netWork).toBeCloseTo(state.gravityWork + state.frictionWork);
    expect(state.kineticEnergy).toBeCloseTo(state.initialKineticEnergy + state.netWork);
    expect(state.speed).toBeGreaterThan(3);
    expect(state.stopped).toBe(false);
    expect(state.stoppingDisplacement).toBeNull();
  });

  it('净力为零时匀速，合功为零', () => {
    const frictionCoefficient = Math.tan(Math.PI / 6);
    const state = roughInclineWorkState(2, 4, 30, frictionCoefficient, 5, 0.6);

    expect(state.netForce).toBeCloseTo(0, 12);
    expect(state.netWork).toBeCloseTo(0, 11);
    expect(state.kineticEnergy).toBeCloseTo(state.initialKineticEnergy, 11);
    expect(state.speed).toBeCloseTo(4, 11);
    expect(state.stopped).toBe(false);
    expect(state.stoppingDisplacement).toBeNull();
  });

  it('净力为负时在总路程内首次停止并截断位移', () => {
    const state = roughInclineWorkState(2, 4, 30, 1, 4, 1);

    expect(state.stoppingDisplacement).not.toBeNull();
    expect(state.stoppingDisplacement!).toBeCloseTo(state.initialKineticEnergy / Math.abs(state.netForce));
    expect(state.requestedDisplacement).toBe(4);
    expect(state.displacement).toBeCloseTo(state.stoppingDisplacement!);
    expect(state.stopped).toBe(true);
    expect(state.kineticEnergy).toBeCloseTo(0);
    expect(state.speed).toBeCloseTo(0);
    expect(state.gravityWork).toBeCloseTo(state.gravityForce * state.displacement);
    expect(state.frictionWork).toBeCloseTo(-state.frictionForce * state.displacement);
  });

  it('恰好在总路程末端停止时 stopped 为 true', () => {
    const state = roughInclineWorkState(1, 4, 0, 2 / 9.8, 4, 1);

    expect(state.stoppingDisplacement).toBeCloseTo(4);
    expect(state.displacement).toBeCloseTo(4);
    expect(state.stopped).toBe(true);
    expect(state.kineticEnergy).toBeCloseTo(0);
    expect(state.speed).toBe(0);
  });

  it('把计算根与总路程相差一个浮点 ulp 的端点视为首停，但不吞掉真实差距', () => {
    const angle = 10;
    const length = 3;
    const radians = angle * Math.PI / 180;
    const gravity = 2 * 9.8 * Math.sin(radians);
    const normal = 2 * 9.8 * Math.cos(radians);
    const friction = (gravity + 9 / length) / normal;
    const endpoint = roughInclineWorkState(2, 3, angle, friction, length, 1);
    const beforeEndpoint = roughInclineWorkState(2, 3, angle, friction, length, 0.5);
    const notReached = roughInclineWorkState(2, 3, angle, friction - 1e-10, length, 1);

    expect(endpoint.stoppingDisplacement).toBe(length);
    expect(endpoint.stopped).toBe(true);
    expect(endpoint.kineticEnergy).toBe(0);
    expect(beforeEndpoint.stopped).toBe(false);
    expect(notReached.stoppingDisplacement).toBeNull();
    expect(notReached.stopped).toBe(false);
  });

  it('首停时即使功—能计算留下正浮点残差，动能与速度也精确为零', () => {
    const state = roughInclineWorkState(
      3.1108727598231045,
      0.02467439127748942,
      14.63997376696852,
      3.0042078964843015,
      0.011742860022270742,
      1,
    );

    expect(state.stopped).toBe(true);
    expect(state.initialKineticEnergy + state.netWork).toBeGreaterThan(0);
    expect(state.kineticEnergy).toBe(0);
    expect(state.speed).toBe(0);
    expect(state.gravityWork).toBeCloseTo(state.gravityForce * state.displacement, 15);
    expect(state.frictionWork).toBeCloseTo(-state.frictionForce * state.displacement, 15);
    expect(state.netWork).toBeCloseTo(state.gravityWork + state.frictionWork, 15);
    expect(Math.abs(state.kineticEnergy - (state.initialKineticEnergy + state.netWork))).toBeLessThan(1e-15);
  });

  it('零摩擦时保留重力功且动能增加', () => {
    const state = roughInclineWorkState(3, 2, 45, 0, 2, 0.5);

    expect(state.frictionForce).toBe(0);
    expect(state.frictionWork).toBe(0);
    expect(state.netForce).toBeCloseTo(state.gravityForce);
    expect(state.netWork).toBeCloseTo(state.gravityWork);
    expect(state.kineticEnergy).toBeGreaterThan(state.initialKineticEnergy);
    expect(state.stoppingDisplacement).toBeNull();
  });

  it('水平面上的重力分量为零，并能正确处理减速但未停止', () => {
    const state = roughInclineWorkState(2, 3, 0, 0.4, 1, 1);

    expect(state.gravityForce).toBe(0);
    expect(state.normalForce).toBeCloseTo(19.6);
    expect(state.netForce).toBeCloseTo(-7.84);
    expect(state.stoppingDisplacement).toBeNull();
    expect(state.displacement).toBe(1);
    expect(state.stopped).toBe(false);
    expect(state.kineticEnergy).toBeGreaterThan(0);
  });

  it.each([
    [0, 1, 30, 0.1, 1, 0.5],
    [1, 0, 30, 0.1, 1, 0.5],
    [1, 1, -1, 0.1, 1, 0.5],
    [1, 1, 90, 0.1, 1, 0.5],
    [1, 1, 30, -0.1, 1, 0.5],
    [1, 1, 30, 0.1, 0, 0.5],
    [1, 1, 30, 0.1, 1, -0.1],
    [1, 1, 30, 0.1, 1, 1.1],
    [Number.NaN, 1, 30, 0.1, 1, 0.5],
    [1, Number.POSITIVE_INFINITY, 30, 0.1, 1, 0.5],
  ])('拒绝非法输入 %s、%s、%s、%s、%s、%s', (...args: number[]) => {
    expect(() => roughInclineWorkState(...args as [number, number, number, number, number, number])).toThrow(RangeError);
  });

  it('拒绝有限输入导致的中间结果或能量溢出', () => {
    expect(() => roughInclineWorkState(Number.MAX_VALUE, 1, 45, 0, 1, 0.5)).toThrow(RangeError);
    expect(() => roughInclineWorkState(1, Number.MAX_VALUE, 45, 0, 1, 0.5)).toThrow(RangeError);
    expect(() => roughInclineWorkState(1, 1, 45, Number.MAX_VALUE, 1, 0.5)).toThrow(RangeError);
  });
});
