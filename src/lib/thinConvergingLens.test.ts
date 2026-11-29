import { describe, expect, it } from 'vitest';
import { thinConvergingLensImage } from './thinConvergingLens';

describe('理想薄会聚透镜焦距外实像模型', () => {
  it('物体位于 2f 时成倒立、等大的实像', () => {
    expect(thinConvergingLensImage(1, 2, 1)).toEqual({
      valid: true,
      focalLength: 1,
      objectDistance: 2,
      objectHeight: 1,
      imageDistance: 2,
      magnification: -1,
      imageHeight: -1,
      real: true,
      inverted: true,
      description: '实像、倒立',
    });
  });

  it('物体在 f 与 2f 之间时，像位于 2f 以外且放大', () => {
    const result = thinConvergingLensImage(1, 1.5, 1);
    expect(result.valid).toBe(true);
    if (!result.valid) return;
    expect(result.imageDistance).toBeCloseTo(3, 12);
    expect(result.magnification).toBeCloseTo(-2, 12);
    expect(result.imageHeight).toBeCloseTo(-2, 12);
  });

  it('物体位于 2f 以外时，像在 f 与 2f 之间且缩小', () => {
    const result = thinConvergingLensImage(1, 4, 1);
    expect(result.valid).toBe(true);
    if (!result.valid) return;
    expect(result.imageDistance).toBeCloseTo(4 / 3, 12);
    expect(result.magnification).toBeCloseTo(-1 / 3, 12);
    expect(result.imageHeight).toBeCloseTo(-1 / 3, 12);
  });

  it.each([
    [0, 2, 1],
    [-1, 2, 1],
    [1, 1, 1],
    [1, 0.5, 1],
    [1, 2, 0],
    [1, 2, -1],
    [Number.NaN, 2, 1],
    [1, Number.POSITIVE_INFINITY, 1],
    [1, 2, Number.NaN],
  ])('拒绝无效输入 f=%s、do=%s、ho=%s', (f, objectDistance, objectHeight) => {
    expect(thinConvergingLensImage(f, objectDistance, objectHeight).valid).toBe(false);
  });

  it('拒绝超出浮点表示范围的像高', () => {
    const result = thinConvergingLensImage(1, 1.5, Number.MAX_VALUE);
    expect(result).toEqual({ valid: false, reason: '计算结果超出可表示范围。' });
  });
});
