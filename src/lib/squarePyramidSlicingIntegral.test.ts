import { describe, expect, it } from 'vitest';
import {
  squarePyramidAccumulatedVolume,
  squarePyramidSectionArea,
  squarePyramidSlicingIntegral,
  squarePyramidVolumeByIntegral,
} from './squarePyramidSlicingIntegral';

describe('squarePyramidSlicingIntegral', () => {
  it('uses the parallel-section law A(z)=a²(1−z/h)²', () => {
    expect(squarePyramidSectionArea(6, 4, 0)).toBeCloseTo(36);
    expect(squarePyramidSectionArea(6, 4, 2)).toBeCloseTo(9);
    expect(squarePyramidSectionArea(6, 4, 4)).toBeCloseTo(0);
  });

  it('integrates exactly to a²h/3 and gives the accumulated endpoint', () => {
    expect(squarePyramidVolumeByIntegral(6, 4)).toBeCloseTo(48);
    expect(squarePyramidAccumulatedVolume(6, 4, 4)).toBeCloseTo(48);
    expect(squarePyramidAccumulatedVolume(6, 4, 2)).toBeCloseTo(42);
  });

  it('clamps z to the physical interval and reports normalized progress', () => {
    expect(squarePyramidSlicingIntegral(6, 4, -2)).toMatchObject({ z: 0, progress: 0, areaAtZ: 36, accumulatedVolume: 0 });
    expect(squarePyramidSlicingIntegral(6, 4, 9)).toMatchObject({ z: 4, progress: 1, areaAtZ: 0, accumulatedVolume: 48 });
    expect(squarePyramidSlicingIntegral(6, 4, Number.NaN).z).toBe(0);
  });

  it('rejects non-positive or non-finite dimensions', () => {
    expect(() => squarePyramidVolumeByIntegral(0, 4)).toThrow(RangeError);
    expect(() => squarePyramidVolumeByIntegral(6, -1)).toThrow(RangeError);
    expect(() => squarePyramidSectionArea(Number.POSITIVE_INFINITY, 4, 1)).toThrow(RangeError);
  });
});
