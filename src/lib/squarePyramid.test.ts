import { describe, expect, it } from 'vitest';
import { squarePyramid } from './squarePyramid';

describe('squarePyramid', () => {
  it('计算默认几何量', () => {
    expect(squarePyramid(6, 4)).toMatchObject({ side: 6, height: 4, slantHeight: 5, volume: 48, lateralArea: 60, totalArea: 96, progress: 1, currentVolume: 48 });
  });
  it('按相似比三次缩放体积并钳制进度端点', () => {
    expect(squarePyramid(6, 4, 0).currentVolume).toBe(0);
    expect(squarePyramid(6, 4, 0.5).currentVolume).toBe(6);
    expect(squarePyramid(6, 4, 2).progress).toBe(1);
    expect(squarePyramid(6, 4, -1).progress).toBe(0);
  });
  it('精确计算 p=0.2 的当前体积', () => {
    expect(squarePyramid(6, 4, 0.2).currentVolume).toBeCloseTo(0.384, 12);
  });
  it('对最大值、极小正数和非有限进度进行范围保护', () => {
    expect(() => squarePyramid(Number.MAX_VALUE, 1)).toThrow(RangeError);
    expect(() => squarePyramid(Number.MIN_VALUE, Number.MIN_VALUE)).toThrow(RangeError);
    expect(squarePyramid(6, 4, Number.NaN).progress).toBe(0);
    expect(squarePyramid(6, 4, Number.POSITIVE_INFINITY).progress).toBe(0);
    expect(squarePyramid(6, 4, Number.NEGATIVE_INFINITY).progress).toBe(0);
  });
  it.each([[0, 4], [6, 0], [-1, 4], [6, Number.NaN]])('拒绝非法边长或高度 %s,%s', (side, height) => {
    expect(() => squarePyramid(side, height)).toThrow(RangeError);
  });
});
