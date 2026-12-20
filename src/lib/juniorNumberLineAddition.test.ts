import { describe, expect, it } from 'vitest';
import { computeJuniorNumberLineAddition } from './juniorNumberLineAddition';

describe('computeJuniorNumberLineAddition', () => {
  it('从 0 到 a，再从 a 移动 b，并返回端点结果', () => {
    expect(computeJuniorNumberLineAddition(3, 4, 1)).toEqual({
      a: 3,
      b: 4,
      result: 7,
      current: 7,
      progress: 1,
      direction: 'positive',
    });
  });

  it('按进度计算中间位置，并处理普通十进制精度', () => {
    expect(computeJuniorNumberLineAddition(0.1, 0.2, 0.5)).toEqual({
      a: 0.1,
      b: 0.2,
      result: 0.3,
      current: 0.2,
      progress: 0.5,
      direction: 'positive',
    });
    expect(computeJuniorNumberLineAddition(1.25, 0.75, 0.4).current).toBe(1.55);
  });

  it('支持负数和反向移动', () => {
    expect(computeJuniorNumberLineAddition(-2.5, -1.5, 0.5)).toEqual({
      a: -2.5,
      b: -1.5,
      result: -4,
      current: -3.25,
      progress: 0.5,
      direction: 'negative',
    });
  });

  it('零加数方向为 zero，并将负零规范为零', () => {
    const result = computeJuniorNumberLineAddition(-0, -0, -0);
    expect(result).toEqual({
      a: 0,
      b: 0,
      result: 0,
      current: 0,
      progress: 0,
      direction: 'zero',
    });
    expect(Object.is(result.a, -0)).toBe(false);
    expect(Object.is(result.current, -0)).toBe(false);
  });

  it('将进度限制在 0 到 1，并覆盖两个端点', () => {
    expect(computeJuniorNumberLineAddition(2, 3, -4)).toMatchObject({
      result: 5,
      current: 2,
      progress: 0,
    });
    expect(computeJuniorNumberLineAddition(2, 3, 8)).toMatchObject({
      result: 5,
      current: 5,
      progress: 1,
    });
  });

  it.each([
    ['a', Number.NaN, 1, 0],
    ['b', 1, Number.POSITIVE_INFINITY, 0],
    ['progress', 1, 2, Number.NEGATIVE_INFINITY],
  ])('拒绝非有限输入 %s', (_label, a, b, progress) => {
    expect(() => computeJuniorNumberLineAddition(a, b, progress)).toThrow(RangeError);
  });

  it('在端点或中间位置的计算溢出时抛出 RangeError', () => {
    expect(() => computeJuniorNumberLineAddition(Number.MAX_VALUE, Number.MAX_VALUE, 1)).toThrow(RangeError);
    expect(() => computeJuniorNumberLineAddition(Number.MAX_VALUE, Number.MAX_VALUE, 0.5)).toThrow(RangeError);
  });
});
