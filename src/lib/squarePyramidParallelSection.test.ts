import { describe, expect, it } from 'vitest';
import { squarePyramidParallelSection } from './squarePyramidParallelSection';

describe('squarePyramidParallelSection', () => {
  it.each([[0, 6, 36], [2, 3, 9], [4, 0, 0]])('计算 z=%s 的边长和面积', (z, side, area) => {
    expect(squarePyramidParallelSection(6, 4, z)).toMatchObject({ z, sideAtHeight: side, area });
  });
  it('将 z 钳制在 [0,h]，NaN 回到底面', () => {
    expect(squarePyramidParallelSection(6, 4, -2).z).toBe(0);
    expect(squarePyramidParallelSection(6, 4, 8).area).toBe(0);
    expect(squarePyramidParallelSection(6, 4, Number.NaN).z).toBe(0);
    expect(squarePyramidParallelSection(6, 4, Number.POSITIVE_INFINITY)).toMatchObject({ z: 4, area: 0 });
    expect(squarePyramidParallelSection(6, 4, Number.NEGATIVE_INFINITY)).toMatchObject({ z: 0, area: 36 });
  });
  it('拒绝非正或非有限底面参数', () => {
    expect(() => squarePyramidParallelSection(0, 4, 1)).toThrow(RangeError);
    expect(() => squarePyramidParallelSection(6, Number.POSITIVE_INFINITY, 1)).toThrow(RangeError);
  });
});
