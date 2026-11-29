import { describe, expect, it } from 'vitest';
import { mechanicalPowerState } from './mechanicalPower';

describe('mechanicalPowerState', () => {
  it('用同一过程的恒力、同向位移和正时间间隔计算功及区间平均功率', () => {
    expect(mechanicalPowerState(20, 5, 10)).toEqual({
      forceN: 20,
      displacementM: 5,
      durationS: 10,
      workJ: 100,
      averagePowerW: 10,
    });
    expect(mechanicalPowerState(12, 4, 8).averagePowerW).toBe(6);
    expect(mechanicalPowerState(20, 6, 3).averagePowerW).toBe(40);
    expect(mechanicalPowerState(50, 10, 2).averagePowerW).toBe(250);
  });

  it('允许控件的零力或零位移边界并返回零功、零平均功率', () => {
    expect(mechanicalPowerState(0, 8, 4)).toMatchObject({ workJ: 0, averagePowerW: 0 });
    expect(mechanicalPowerState(20, 0, 4)).toMatchObject({ workJ: 0, averagePowerW: 0 });
    expect(mechanicalPowerState(0, 0, 4)).toMatchObject({ workJ: 0, averagePowerW: 0 });
  });

  it.each([
    [-1, 1, 1],
    [1, -1, 1],
    [1, 1, 0],
    [1, 1, -1],
    [Number.NaN, 1, 1],
    [1, Number.POSITIVE_INFINITY, 1],
    [1, 1, Number.POSITIVE_INFINITY],
  ])('拒绝无效输入 %s、%s、%s', (force, displacement, duration) => {
    expect(() => mechanicalPowerState(force, displacement, duration)).toThrow(RangeError);
  });

  it('拒绝溢出的功或平均功率', () => {
    expect(() => mechanicalPowerState(Number.MAX_VALUE, 2, 1)).toThrow(RangeError);
    expect(() => mechanicalPowerState(1, 1, Number.MIN_VALUE)).toThrow(RangeError);
  });
});
