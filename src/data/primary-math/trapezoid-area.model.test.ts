import { describe, expect, it } from 'vitest';
import { getTrapezoidAreaBreakdown } from './trapezoid-area.model';

describe('梯形面积的两三角形分解模型', () => {
  it('按两条平行底边分别计算三角形面积并相加', () => {
    expect(getTrapezoidAreaBreakdown(4, 8, 3)).toEqual({
      triangleFromBaseA: 6,
      triangleFromBaseB: 12,
      totalArea: 18,
    });
  });

  it('保留半平方单位的面积结果', () => {
    expect(getTrapezoidAreaBreakdown(2, 5, 3)).toEqual({
      triangleFromBaseA: 3,
      triangleFromBaseB: 7.5,
      totalArea: 10.5,
    });
  });

  it.each([
    [3, 9, 2],
    [5, 11, 4],
    [7, 12, 6],
  ])('满足 S=½ah+½bh=½(a+b)h（a=%s，b=%s，h=%s）', (baseA, baseB, height) => {
    const result = getTrapezoidAreaBreakdown(baseA, baseB, height);
    expect(result).not.toBeNull();
    expect(result!.totalArea).toBe((baseA + baseB) * height / 2);
    expect(result!.triangleFromBaseA + result!.triangleFromBaseB).toBe(result!.totalArea);
  });

  it.each([
    [0, 4, 3],
    [4, 0, 3],
    [4, 8, 0],
    [-1, 4, 3],
    [4, -1, 3],
    [4, 8, -1],
    [Number.NaN, 4, 3],
    [4, Number.POSITIVE_INFINITY, 3],
    [4, 8, Number.NaN],
  ])('拒绝非正或非有限长度：a=%s，b=%s，h=%s', (baseA, baseB, height) => {
    expect(getTrapezoidAreaBreakdown(baseA, baseB, height)).toBeNull();
  });

  it('拒绝会溢出数值范围的面积', () => {
    expect(getTrapezoidAreaBreakdown(Number.MAX_VALUE, Number.MAX_VALUE, 2)).toBeNull();
  });
});
