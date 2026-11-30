import { describe, expect, it } from 'vitest';
import { verticalUpwardThrow } from './verticalUpwardThrow';

describe('初中竖直上抛上升阶段模型', () => {
  it('向上为正，按 v=v₀−gt、h=v₀t−½gt² 计算', () => {
    expect(verticalUpwardThrow(20, 1)).toEqual({
      initialSpeedMPerS: 20,
      timeS: 1,
      gravityMPerS2: 9.8,
      accelerationMPerS2: -9.8,
      velocityMPerS: 10.2,
      heightM: 15.1,
      timeToApexS: 20 / 9.8,
      maxHeightM: 400 / 19.6,
    });
  });

  it('到最高点时速度为零、位移达到最大值，但加速度仍向下', () => {
    expect(verticalUpwardThrow(12, 1.2, 10)).toEqual({
      initialSpeedMPerS: 12,
      timeS: 1.2,
      gravityMPerS2: 10,
      accelerationMPerS2: -10,
      velocityMPerS: 0,
      heightM: 7.2,
      timeToApexS: 1.2,
      maxHeightM: 7.2,
    });
  });

  it('零时刻保留初速度，且允许非默认重力加速度', () => {
    const state = verticalUpwardThrow(15, 0, 10);
    expect(state.velocityMPerS).toBe(15);
    expect(state.heightM).toBe(0);
    expect(state.accelerationMPerS2).toBe(-10);
    expect(state.timeToApexS).toBe(1.5);
    expect(state.maxHeightM).toBe(11.25);
  });

  it('拒绝非正初速度、负数或非有限输入、越过最高点的时间及溢出边界', () => {
    expect(() => verticalUpwardThrow(0, 0)).toThrow(RangeError);
    expect(() => verticalUpwardThrow(-1, 0)).toThrow(RangeError);
    expect(() => verticalUpwardThrow(Number.NaN, 0)).toThrow(RangeError);
    expect(() => verticalUpwardThrow(10, -0.1)).toThrow(RangeError);
    expect(() => verticalUpwardThrow(10, Number.POSITIVE_INFINITY)).toThrow(RangeError);
    expect(() => verticalUpwardThrow(10, 0, 0)).toThrow(RangeError);
    expect(() => verticalUpwardThrow(10, 0, Number.NaN)).toThrow(RangeError);
    expect(() => verticalUpwardThrow(10, 1.1, 10)).toThrow(RangeError);
    expect(() => verticalUpwardThrow(Number.MAX_VALUE, 0)).toThrow(RangeError);
    expect(() => verticalUpwardThrow(Number.MIN_VALUE, 0, Number.MAX_VALUE)).toThrow(RangeError);
  });
});
