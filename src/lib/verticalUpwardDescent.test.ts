import { describe, expect, it } from 'vitest';
import { verticalUpwardDescent } from './verticalUpwardDescent';

describe('初中竖直上抛最高点至抛出高度的下降模型', () => {
  it('最高点处速度为零，位移为最大高度且加速度向下', () => {
    expect(verticalUpwardDescent(20, 0, 10)).toEqual({
      initialSpeedMPerS: 20,
      descentTimeS: 0,
      gravityMPerS2: 10,
      accelerationMPerS2: -10,
      velocityMPerS: 0,
      heightM: 20,
      timeToApexS: 2,
      maxHeightM: 20,
      descentDurationS: 2,
      returnTimeS: 4,
      totalElapsedTimeS: 2,
      descentDistanceM: 0,
    });
  });

  it('中途下降时速度为负，且计算相对抛出高度和总经过时间', () => {
    const state = verticalUpwardDescent(20, 1, 10);
    expect(state.heightM).toBe(15);
    expect(state.velocityMPerS).toBe(-10);
    expect(state.accelerationMPerS2).toBe(-10);
    expect(state.totalElapsedTimeS).toBe(3);
    expect(state.descentDistanceM).toBe(5);
  });

  it('返回抛出高度时位移为零、速度与初速度等大反向，且不越过端点', () => {
    const state = verticalUpwardDescent(20, 2, 10);
    expect(state.heightM).toBe(0);
    expect(state.velocityMPerS).toBe(-20);
    expect(state.totalElapsedTimeS).toBe(state.returnTimeS);
    expect(state.descentDistanceM).toBe(state.maxHeightM);
  });

  it('默认重力下的中间值符合以最高点为新时间原点的关系', () => {
    const state = verticalUpwardDescent(20, 1.0204081632653061);
    expect(state.heightM).toBeCloseTo(15.306122448979592, 12);
    expect(state.velocityMPerS).toBeCloseTo(-10, 12);
    expect(state.timeToApexS).toBeCloseTo(20 / 9.8, 12);
    expect(state.returnTimeS).toBeCloseTo(40 / 9.8, 12);
  });

  it('拒绝非法输入、超出返回抛出高度的时间和不可表示的结果', () => {
    expect(() => verticalUpwardDescent(0, 0)).toThrow(RangeError);
    expect(() => verticalUpwardDescent(-1, 0)).toThrow(RangeError);
    expect(() => verticalUpwardDescent(Number.NaN, 0)).toThrow(RangeError);
    expect(() => verticalUpwardDescent(10, -0.1)).toThrow(RangeError);
    expect(() => verticalUpwardDescent(10, Number.POSITIVE_INFINITY)).toThrow(RangeError);
    expect(() => verticalUpwardDescent(10, 0, 0)).toThrow(RangeError);
    expect(() => verticalUpwardDescent(10, 0, Number.NaN)).toThrow(RangeError);
    expect(() => verticalUpwardDescent(10, 1.1, 10)).toThrow(RangeError);
    expect(() => verticalUpwardDescent(Number.MAX_VALUE, 0)).toThrow(RangeError);
    expect(() => verticalUpwardDescent(Number.MIN_VALUE, 0, Number.MAX_VALUE)).toThrow(RangeError);
  });
});
