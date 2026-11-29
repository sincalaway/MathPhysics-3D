import { describe, expect, it } from 'vitest';
import { liquidPressureState } from './physics';

describe('静止均匀液体中的液柱压强', () => {
  it('按 Δp=ρgh 计算压强增量并保留国际单位', () => {
    expect(liquidPressureState(1000, 5)).toEqual({ pressurePa: 49000 });
    expect(liquidPressureState(800, 3).pressurePa).toBeCloseTo(23520, 8);
    expect(liquidPressureState(1200, 2.5).pressurePa).toBeCloseTo(29400, 8);
  });

  it('压强随密度、深度或重力加速度成正比，液面处液柱增量为零', () => {
    expect(liquidPressureState(1000, 5).pressurePa).toBeCloseTo(2 * liquidPressureState(1000, 2.5).pressurePa, 8);
    expect(liquidPressureState(1500, 4).pressurePa).toBeCloseTo(1.5 * liquidPressureState(1000, 4).pressurePa, 8);
    expect(liquidPressureState(1000, 5, 10).pressurePa).toBe(50000);
    expect(liquidPressureState(1000, 0).pressurePa).toBe(0);
  });

  it('拒绝负深度、非正密度/重力、非有限输入和溢出结果', () => {
    expect(() => liquidPressureState(1000, -0.1)).toThrow(RangeError);
    expect(() => liquidPressureState(0, 1)).toThrow(RangeError);
    expect(() => liquidPressureState(1000, 1, 0)).toThrow(RangeError);
    expect(() => liquidPressureState(Number.NaN, 1)).toThrow(RangeError);
    expect(() => liquidPressureState(1000, Number.POSITIVE_INFINITY)).toThrow(RangeError);
    expect(() => liquidPressureState(Number.MAX_VALUE, Number.MAX_VALUE)).toThrow(RangeError);
  });
});
