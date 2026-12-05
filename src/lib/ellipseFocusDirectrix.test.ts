import { describe, expect, it } from 'vitest';
import { ellipseFocusDirectrixModel } from './ellipseFocusDirectrix';

describe('椭圆焦点—准线距离比模型', () => {
  it('水平右焦点的示例点满足 PF/PD=e，且垂足位于对应准线上', () => {
    const model = ellipseFocusDirectrixModel(5, 0.6, 'horizontal', 1, Math.PI / 2);
    expect(model.minorSemiAxis).toBeCloseTo(4, 12);
    expect(model.focalDistance).toBeCloseTo(3, 12);
    expect(model.point.x).toBeCloseTo(0, 12);
    expect(model.point.y).toBeCloseTo(4, 12);
    expect(model.focus).toEqual({ x: 3, y: 0 });
    expect(model.directrixCoordinate).toBeCloseTo(25 / 3, 12);
    expect(model.foot.x).toBeCloseTo(25 / 3, 12);
    expect(model.foot.y).toBeCloseTo(4, 12);
    expect(model.distanceToFocus).toBeCloseTo(5, 12);
    expect(model.distanceToDirectrix).toBeCloseTo(25 / 3, 12);
    expect(model.ratio).toBeCloseTo(0.6, 12);
  });

  it.each([
    ['水平右焦点', 'horizontal', 1],
    ['水平左焦点', 'horizontal', -1],
    ['竖直上焦点', 'vertical', 1],
    ['竖直下焦点', 'vertical', -1],
  ] as const)('%s 对椭圆上多个点都满足 PF/PD=e', (_label, orientation, focusSide) => {
    for (const angle of [0, 0.37, 1.2, Math.PI, 4.8]) {
      const model = ellipseFocusDirectrixModel(4.5, 0.7, orientation, focusSide, angle);
      expect(model.ratio).toBeCloseTo(0.7, 11);
      expect(model.distanceToDirectrix).toBeGreaterThan(0);
      expect(model.foot.x).toBeCloseTo(orientation === 'horizontal' ? model.directrixCoordinate : model.point.x, 12);
      expect(model.foot.y).toBeCloseTo(orientation === 'vertical' ? model.directrixCoordinate : model.point.y, 12);
    }
  });

  it('竖直负焦点配对 y=−a/e 准线，并保持标准半轴关系', () => {
    const model = ellipseFocusDirectrixModel(4, 0.5, 'vertical', -1, 0.4);
    expect(model.minorSemiAxis).toBeCloseTo(2 * Math.sqrt(3), 12);
    expect(model.focalDistance).toBe(2);
    expect(model.directrixCoordinate).toBe(-8);
    expect(model.focus).toEqual({ x: 0, y: -2 });
    expect(model.foot.y).toBe(-8);
    expect(model.ratio).toBeCloseTo(0.5, 12);
  });

  it('拒绝圆、越界离心率、无效方向及非有限参数', () => {
    expect(() => ellipseFocusDirectrixModel(3, 0, 'horizontal', 1, 0)).toThrow(RangeError);
    expect(() => ellipseFocusDirectrixModel(3, 1, 'horizontal', 1, 0)).toThrow(RangeError);
    expect(() => ellipseFocusDirectrixModel(3, -0.1, 'vertical', 1, 0)).toThrow(RangeError);
    expect(() => ellipseFocusDirectrixModel(3, 0.5, 'diagonal' as 'horizontal', 1, 0)).toThrow(RangeError);
    expect(() => ellipseFocusDirectrixModel(3, 0.5, 'horizontal', 0 as -1, 0)).toThrow(RangeError);
    expect(() => ellipseFocusDirectrixModel(3, 0.5, 'horizontal', 1, Number.NaN)).toThrow(RangeError);
    expect(() => ellipseFocusDirectrixModel(Number.POSITIVE_INFINITY, 0.5, 'horizontal', 1, 0)).toThrow(RangeError);
  });
});
