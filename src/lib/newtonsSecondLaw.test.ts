import { describe, expect, it } from 'vitest';
import { juniorNewtonsSecondLawState } from './newtonsSecondLaw';

describe('初中牛顿第二定律一维水平模型', () => {
  it('按合外力除以质量得到同方向加速度', () => {
    expect(juniorNewtonsSecondLawState(2, 20, 10)).toEqual({
      netForceN: 10,
      accelerationMPerS2: 5,
      accelerationDirection: 'right',
    });
  });

  it('保留向左的负号并反映更大质量产生更小加速度', () => {
    expect(juniorNewtonsSecondLawState(3, 10, 16)).toEqual({
      netForceN: -6,
      accelerationMPerS2: -2,
      accelerationDirection: 'left',
    });
    expect(juniorNewtonsSecondLawState(6, 12, 0).accelerationMPerS2).toBe(2);
    expect(juniorNewtonsSecondLawState(3, 12, 0).accelerationMPerS2).toBe(4);
  });

  it('合外力为零时加速度为零，但不推断物体必定静止', () => {
    expect(juniorNewtonsSecondLawState(4, 12, 12)).toEqual({
      netForceN: 0,
      accelerationMPerS2: 0,
      accelerationDirection: 'balanced',
    });
  });

  it('零向左力和零向右力都是合法边界', () => {
    expect(juniorNewtonsSecondLawState(2, 0, 0).accelerationMPerS2).toBe(0);
    expect(juniorNewtonsSecondLawState(2, 10, 0).accelerationMPerS2).toBe(5);
    expect(juniorNewtonsSecondLawState(2, 0, 10).accelerationMPerS2).toBe(-5);
  });

  it('拒绝非正或非有限质量', () => {
    for (const mass of [0, -1, Number.NaN, Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY]) {
      expect(() => juniorNewtonsSecondLawState(mass, 10, 0)).toThrow(RangeError);
    }
  });

  it('拒绝负值或非有限力输入', () => {
    for (const force of [-1, Number.NaN, Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY]) {
      expect(() => juniorNewtonsSecondLawState(2, force, 0)).toThrow(RangeError);
      expect(() => juniorNewtonsSecondLawState(2, 0, force)).toThrow(RangeError);
    }
  });

  it('拒绝超出有限范围的加速度结果', () => {
    expect(() => juniorNewtonsSecondLawState(Number.MIN_VALUE, 1, 0)).toThrow(RangeError);
  });
});
