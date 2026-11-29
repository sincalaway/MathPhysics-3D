import { describe, expect, it } from 'vitest';
import { thinConvergingLensVirtualImage } from './thinConvergingLensVirtualImage';

describe('thinConvergingLensVirtualImage', () => {
  it.each([
    [1, 0.5, 1, -1, 2, 2],
    [0.5, 0.25, 0.5, -0.5, 2, 1],
    [1, 0.3, 2, -3 / 7, 10 / 7, 20 / 7],
    [0.5, 0.1, 2, -0.125, 1.25, 2.5],
  ])('f=%s、dₒ=%s、hₒ=%s 时得到焦内正立放大虚像', (focalLength, objectDistance, objectHeight, imageDistance, magnification, imageHeight) => {
    const result = thinConvergingLensVirtualImage(focalLength, objectDistance, objectHeight);
    expect(result).toMatchObject({
      valid: true,
      real: false,
      upright: true,
      enlarged: true,
      description: '虚像、正立、放大',
    });
    if (!result.valid) throw new Error(result.reason);
    expect(result.imageDistance).toBeCloseTo(imageDistance, 12);
    expect(result.magnification).toBeCloseTo(magnification, 12);
    expect(result.imageHeight).toBeCloseTo(imageHeight, 12);
    expect(result.imageDistance).toBeLessThan(0);
    expect(result.magnification).toBeGreaterThan(1);
    expect(result.imageHeight).toBeGreaterThan(objectHeight);
    expect(Math.abs(result.imageDistance)).toBeGreaterThan(objectDistance);
    expect(1 / focalLength).toBeCloseTo(1 / objectDistance + 1 / result.imageDistance, 10);
    expect(result.magnification).toBeCloseTo(-result.imageDistance / objectDistance, 12);
  });

  it('接近焦点但仍严格在焦内时保持负像距且数值有限', () => {
    const result = thinConvergingLensVirtualImage(1, 1 - 1e-6, 0.5);
    expect(result.valid).toBe(true);
    if (!result.valid) return;
    expect(result.imageDistance).toBeLessThan(-900_000);
    expect(Number.isFinite(result.imageHeight)).toBe(true);
  });

  it.each([
    [0, 0.1, 1],
    [-1, 0.1, 1],
    [1, 0, 1],
    [1, -0.1, 1],
    [1, 1, 1],
    [1, 1.1, 1],
    [1, 0.1, 0],
    [1, 0.1, -1],
    [Number.NaN, 0.1, 1],
    [1, Number.POSITIVE_INFINITY, 1],
  ])('拒绝不属于严格焦距内虚像范围的输入 f=%s、dₒ=%s、hₒ=%s', (focalLength, objectDistance, objectHeight) => {
    expect(thinConvergingLensVirtualImage(focalLength, objectDistance, objectHeight).valid).toBe(false);
  });

  it('拒绝有限输入导致的像高溢出和接近焦点时的像距溢出', () => {
    expect(thinConvergingLensVirtualImage(1, 0.5, Number.MAX_VALUE)).toMatchObject({ valid: false });
    expect(thinConvergingLensVirtualImage(Number.MAX_VALUE, Number.MAX_VALUE * (1 - Number.EPSILON), 1))
      .toMatchObject({ valid: false });
  });
});
