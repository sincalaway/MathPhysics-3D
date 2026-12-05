import { describe, expect, it } from 'vitest';
import { hyperbolaAsymptoteSlope, hyperbolaCenterToFocusDistance, hyperbolaFocalDistanceDifference, hyperbolaFoci, hyperbolaPoint } from './hyperbola';

describe('双曲线标准式几何模型', () => {
  it('使用 c²=a²+b² 计算中心到焦点的距离，不对 a、b 的大小排序', () => {
    expect(hyperbolaCenterToFocusDistance(3, 4)).toBe(5);
    expect(hyperbolaCenterToFocusDistance(4, 3)).toBe(5);
    expect(hyperbolaCenterToFocusDistance(1, 1)).toBeCloseTo(Math.sqrt(2), 12);
    expect(hyperbolaCenterToFocusDistance(5, 5)).toBeCloseTo(Math.sqrt(50), 12);
    expect(hyperbolaFoci(3, 4, 'horizontal')).toEqual([{ x: -5, y: 0 }, { x: 5, y: 0 }]);
    expect(hyperbolaFoci(3, 4, 'vertical')).toEqual([{ x: 0, y: -5 }, { x: 0, y: 5 }]);
  });

  it('两种方向、两个分支的参数点都满足对应标准方程', () => {
    for (const major of [1, 2, 3, 4, 5]) {
      for (const conjugate of [1, 2, 3, 4, 5]) {
        for (const parameter of [-1.05, -0.42, 0, 0.7, 1.05]) {
          for (const branch of [-1, 1] as const) {
            const horizontal = hyperbolaPoint(major, conjugate, 'horizontal', branch, parameter);
            expect(horizontal.x ** 2 / major ** 2 - horizontal.y ** 2 / conjugate ** 2).toBeCloseTo(1, 11);
            const vertical = hyperbolaPoint(major, conjugate, 'vertical', branch, parameter);
            expect(vertical.y ** 2 / major ** 2 - vertical.x ** 2 / conjugate ** 2).toBeCloseTo(1, 11);
          }
        }
      }
    }
  });

  it('渐近线斜率按方向交换 b/a 与 a/b', () => {
    expect(hyperbolaAsymptoteSlope(3, 4, 'horizontal')).toBeCloseTo(4 / 3, 12);
    expect(hyperbolaAsymptoteSlope(3, 4, 'vertical')).toBeCloseTo(3 / 4, 12);
    expect(hyperbolaAsymptoteSlope(4, 3, 'horizontal')).toBeCloseTo(3 / 4, 12);
    expect(hyperbolaAsymptoteSlope(4, 3, 'vertical')).toBeCloseTo(4 / 3, 12);
  });

  it('水平与竖直双曲线各分支的焦点距离差恒为 2a', () => {
    for (const major of [1, 2, 3, 4, 5]) {
      for (const conjugate of [1, 2, 3, 4, 5]) {
        for (const orientation of ['horizontal', 'vertical'] as const) {
          for (const branch of [-1, 1] as const) {
            for (const parameter of [-1.05, -0.42, 0, 0.7, 1.05]) {
              expect(hyperbolaFocalDistanceDifference(major, conjugate, orientation, branch, parameter)).toBeCloseTo(2 * major, 10);
            }
          }
        }
      }
    }
  });

  it('参数为零时落在相应实轴顶点，并可独立调整两半轴', () => {
    expect(hyperbolaPoint(3, 4, 'horizontal', 1, 0)).toEqual({ x: 3, y: 0 });
    expect(hyperbolaPoint(3, 4, 'horizontal', -1, 0)).toEqual({ x: -3, y: 0 });
    expect(hyperbolaPoint(3, 4, 'vertical', 1, 0)).toEqual({ x: 0, y: 3 });
    expect(hyperbolaPoint(3, 4, 'vertical', -1, 0)).toEqual({ x: 0, y: -3 });
    expect(hyperbolaPoint(5, 1, 'horizontal', 1, 0)).toEqual({ x: 5, y: 0 });
    expect(hyperbolaPoint(1, 5, 'vertical', 1, 0)).toEqual({ x: 0, y: 1 });
  });

  it('拒绝非正/非有限半轴、无效方向与分支和非有限参数', () => {
    expect(() => hyperbolaCenterToFocusDistance(0, 1)).toThrow(RangeError);
    expect(() => hyperbolaCenterToFocusDistance(-1, 1)).toThrow(RangeError);
    expect(() => hyperbolaCenterToFocusDistance(Number.POSITIVE_INFINITY, 1)).toThrow(RangeError);
    expect(() => hyperbolaPoint(1, 1, 'diagonal' as 'horizontal', 1, 0)).toThrow(RangeError);
    expect(() => hyperbolaPoint(1, 1, 'horizontal', 0 as 1, 0)).toThrow(RangeError);
    expect(() => hyperbolaPoint(1, 1, 'horizontal', 1, Number.NaN)).toThrow(RangeError);
    expect(() => hyperbolaAsymptoteSlope(1, 1, 'diagonal' as 'horizontal')).toThrow(RangeError);
  });
});
