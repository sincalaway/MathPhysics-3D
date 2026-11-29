import { describe, expect, it } from 'vitest';
import { thinDivergingLensImage } from './thinDivergingLensImage';

describe('thinDivergingLensImage', () => {
  it('uses signed f<0 to produce a same-side, upright and reduced virtual image', () => {
    const result = thinDivergingLensImage(-1, 2, 1);

    expect(result.valid).toBe(true);
    if (!result.valid) return;
    expect(result.imageDistance).toBeCloseTo(-2 / 3, 12);
    expect(result.magnification).toBeCloseTo(1 / 3, 12);
    expect(result.imageHeight).toBeCloseTo(1 / 3, 12);
    expect(result).toMatchObject({ real: false, upright: true, reduced: true, description: '虚像、正立、缩小' });
    expect(Math.abs(result.imageDistance)).toBeLessThan(Math.abs(result.focalLength));
    expect(Math.abs(result.imageDistance)).toBeLessThan(result.objectDistance);
  });

  it('matches the signed thin-lens equation and image-height relation for another input', () => {
    const result = thinDivergingLensImage(-0.5, 0.8, 2);

    expect(result.valid).toBe(true);
    if (!result.valid) return;
    expect(result.imageDistance).toBeCloseTo((-0.5 * 0.8) / (0.8 - (-0.5)), 12);
    expect(result.magnification).toBeCloseTo(-result.imageDistance / result.objectDistance, 12);
    expect(result.imageHeight).toBeCloseTo(result.magnification * result.objectHeight, 12);
  });

  it('keeps every interaction-range combination virtual, upright and reduced', () => {
    for (const focalLength of [-1, -0.8, -0.5]) {
      for (const objectDistance of [0.8, 1.4, 2, 3.2, 4]) {
        for (const objectHeight of [0.5, 1, 2]) {
          const result = thinDivergingLensImage(focalLength, objectDistance, objectHeight);
          expect(result.valid).toBe(true);
          if (!result.valid) continue;
          expect(result.imageDistance).toBeLessThan(0);
          expect(result.magnification).toBeGreaterThan(0);
          expect(result.magnification).toBeLessThan(1);
          expect(result.imageHeight).toBeGreaterThan(0);
          expect(Math.abs(result.imageDistance)).toBeLessThan(Math.abs(focalLength));
          expect(Math.abs(result.imageDistance)).toBeLessThan(objectDistance);
        }
      }
    }
  });

  it('rejects converging, zero and non-finite focal lengths', () => {
    for (const focalLength of [1, 0, Number.NaN, Number.POSITIVE_INFINITY]) {
      expect(thinDivergingLensImage(focalLength, 2, 1).valid).toBe(false);
    }
  });

  it('rejects non-positive object distance and object height', () => {
    expect(thinDivergingLensImage(-1, 0, 1).valid).toBe(false);
    expect(thinDivergingLensImage(-1, -1, 1).valid).toBe(false);
    expect(thinDivergingLensImage(-1, 2, 0).valid).toBe(false);
    expect(thinDivergingLensImage(-1, 2, -1).valid).toBe(false);
  });

  it('rejects values whose strict physical result cannot be represented', () => {
    expect(thinDivergingLensImage(-Number.MIN_VALUE, Number.MAX_VALUE, 1).valid).toBe(false);
  });
});
