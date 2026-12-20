import { describe, expect, it } from 'vitest';
import { computeJuniorNumberLineSubtraction } from './juniorNumberLineSubtraction';

describe('数轴上的有理数减法模型', () => {
  it('按默认参数先到 a，再减去正数向左移动 −b', () => {
    expect(computeJuniorNumberLineSubtraction(-2, 3, 1)).toEqual({
      a: -2,
      b: 3,
      result: -5,
      current: -5,
      progress: 1,
      direction: 'negative',
    });
  });

  it('减去负数等于向右加上其相反数', () => {
    expect(computeJuniorNumberLineSubtraction(-4, -1.5, 1)).toMatchObject({
      result: -2.5,
      current: -2.5,
      direction: 'positive',
    });
  });

  it('进度只定位第二段，且被夹在零到一之间', () => {
    expect(computeJuniorNumberLineSubtraction(-2, 3, 0.5)).toMatchObject({ current: -3.5, result: -5, progress: 0.5 });
    expect(computeJuniorNumberLineSubtraction(-2, 3, -1)).toMatchObject({ current: -2, progress: 0 });
    expect(computeJuniorNumberLineSubtraction(-2, 3, 2)).toMatchObject({ current: -5, progress: 1 });
  });

  it('减去零时不发生第二段位移，并规范负零', () => {
    const result = computeJuniorNumberLineSubtraction(-0, -0, 0.75);
    expect(result).toEqual({ a: 0, b: 0, result: 0, current: 0, progress: 0.75, direction: 'zero' });
  });

  it('对普通十进制半整数运算去除二进制浮点尾数', () => {
    expect(computeJuniorNumberLineSubtraction(0.1, 0.3, 1).result).toBe(-0.2);
    expect(computeJuniorNumberLineSubtraction(-4, -1.5, 0.5).current).toBe(-3.25);
  });

  it('接受有限的演示边界并按模型计算', () => {
    expect(computeJuniorNumberLineSubtraction(-10, 10, 1).result).toBe(-20);
    expect(computeJuniorNumberLineSubtraction(10, -10, 1).result).toBe(20);
  });

  it.each([
    [Number.NaN, 1, 0],
    [1, Number.POSITIVE_INFINITY, 0],
    [1, 2, Number.NEGATIVE_INFINITY],
  ])('拒绝非有限输入 %s、%s、%s', (a, b, progress) => {
    expect(() => computeJuniorNumberLineSubtraction(a, b, progress)).toThrow(RangeError);
  });

  it('当最终减法结果超出有限数范围时报告范围错误', () => {
    expect(() => computeJuniorNumberLineSubtraction(Number.MAX_VALUE, -Number.MAX_VALUE, 1)).toThrow(RangeError);
  });
});
