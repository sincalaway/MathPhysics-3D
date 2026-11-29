import { describe, expect, it } from 'vitest';
import { communicatingVesselsState } from './communicatingVessels';

describe('连通器同种静止液体的同深度压强', () => {
  it('默认水柱计算 2 m 深处的表压增量', () => {
    expect(communicatingVesselsState(1000, 2)).toEqual({
      liquidDensityKgM3: 1000,
      depthM: 2,
      gravityMps2: 9.8,
      gaugePressurePa: 19600,
    });
  });

  it('在不同密度下按 ρgh 计算且零深度增量为零', () => {
    expect(communicatingVesselsState(800, 3, 9.8).gaugePressurePa).toBeCloseTo(23520, 8);
    expect(communicatingVesselsState(1200, 0).gaugePressurePa).toBe(0);
  });

  it.each([
    [0, 1, 9.8],
    [-1, 1, 9.8],
    [1000, -0.1, 9.8],
    [1000, 1, 0],
    [Number.NaN, 1, 9.8],
    [1000, Number.POSITIVE_INFINITY, 9.8],
    [Number.MAX_VALUE, Number.MAX_VALUE, 9.8],
  ])('拒绝非法或溢出的输入 %s, %s, %s', (density, depth, gravity) => {
    expect(() => communicatingVesselsState(density, depth, gravity)).toThrow(RangeError);
  });
});
