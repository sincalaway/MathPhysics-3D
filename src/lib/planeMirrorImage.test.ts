import { describe, expect, it } from 'vitest';
import { planeMirrorImage } from './planeMirrorImage';

describe('平面镜成像物像关系模型', () => {
  it('返回等距、等高、正立且虚像', () => {
    const result = planeMirrorImage(2.4, 1.2);
    expect(result).toEqual({
      valid: true,
      objectDistance: 2.4,
      objectHeight: 1.2,
      imageDistance: 2.4,
      imageHeight: 1.2,
      virtual: true,
      upright: true,
      sameSize: true,
      description: '虚像、正立、与物等大，且像距等于物距',
    });
  });

  it('支持接近零但仍为正的有限输入', () => {
    const result = planeMirrorImage(Number.MIN_VALUE, Number.MIN_VALUE);
    expect(result.valid).toBe(true);
    if (result.valid) {
      expect(result.imageDistance).toBe(Number.MIN_VALUE);
      expect(result.imageHeight).toBe(Number.MIN_VALUE);
    }
  });

  it.each([
    [0, 1], [-1, 1], [1, 0], [1, -1], [Number.NaN, 1], [1, Number.NaN], [Infinity, 1], [1, -Infinity],
  ])('拒绝非法物距或物高：%s, %s', (objectDistance, objectHeight) => {
    const result = planeMirrorImage(objectDistance, objectHeight);
    expect(result.valid).toBe(false);
    if (!result.valid) expect(result.reason).toBeTruthy();
  });
});
