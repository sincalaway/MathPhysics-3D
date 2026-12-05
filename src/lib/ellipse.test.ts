import { describe, expect, it } from 'vitest';
import { ellipseFocalDistance, ellipseFocalDistanceSum, ellipsePoint } from './ellipse';

describe('椭圆标准式几何模型', () => {
  it('由 a²=b²+c² 求焦距，并将圆边界处理为重合焦点', () => {
    expect(ellipseFocalDistance(5, 3)).toBe(4);
    expect(ellipseFocalDistance(5, 4)).toBe(3);
    expect(ellipseFocalDistance(5, 5)).toBe(0);
    expect(ellipseFocalDistance(5, 1)).toBeCloseTo(Math.sqrt(24), 12);
  });

  it('水平和竖直参数点满足对应标准方程', () => {
    const angles = [0, Math.PI / 6, Math.PI / 4, Math.PI / 2, Math.PI, 1.37];
    for (const angle of angles) {
      const horizontal = ellipsePoint(5, 3, 'horizontal', angle);
      expect(horizontal.x ** 2 / 25 + horizontal.y ** 2 / 9).toBeCloseTo(1, 12);
      const vertical = ellipsePoint(5, 3, 'vertical', angle);
      expect(vertical.x ** 2 / 9 + vertical.y ** 2 / 25).toBeCloseTo(1, 12);
    }
  });

  it('对两种方向、不同形状和整周参数点，焦点距离和恒为 2a', () => {
    for (const minor of [1, 2, 3, 4, 5]) {
      for (const orientation of ['horizontal', 'vertical'] as const) {
        for (const angle of [0, 0.21, Math.PI / 4, 1.8, Math.PI, 5.9]) {
          expect(ellipseFocalDistanceSum(5, minor, orientation, angle)).toBeCloseTo(10, 11);
        }
      }
    }
  });

  it('默认 a=5、b=3 对应 c=4；圆时焦点合并于中心', () => {
    expect(ellipsePoint(5, 3, 'horizontal', 0)).toEqual({ x: 5, y: 0 });
    expect(ellipsePoint(5, 3, 'vertical', 0)).toEqual({ x: 3, y: 0 });
    expect(ellipseFocalDistanceSum(5, 5, 'horizontal', 1.1)).toBeCloseTo(10, 12);
    expect(ellipseFocalDistanceSum(5, 5, 'vertical', 2.2)).toBeCloseTo(10, 12);
  });

  it('拒绝非正半轴、短轴大于长轴、非有限值和无效角度', () => {
    expect(() => ellipseFocalDistance(0, 1)).toThrow(RangeError);
    expect(() => ellipseFocalDistance(2, 0)).toThrow(RangeError);
    expect(() => ellipsePoint(3, 4, 'horizontal', 0)).toThrow(RangeError);
    expect(() => ellipsePoint(5, 3, 'horizontal', Number.NaN)).toThrow(RangeError);
    expect(() => ellipsePoint(5, 3, 'diagonal' as 'horizontal', 0)).toThrow(RangeError);
  });
});
