import { describe, expect, it } from 'vitest';
import { hyperbolaFocusDirectrixModel } from './hyperbolaFocusDirectrix';

describe('双曲线焦点—准线距离比模型', () => {
  it('水平右支顶点与对应焦点、准线满足 PF/PD=e', () => {
    const model = hyperbolaFocusDirectrixModel(3, 5 / 3, 'horizontal', 1, 0);

    expect(model.point).toEqual({ x: 3, y: 0 });
    expect(model.focus).toEqual({ x: 5, y: 0 });
    expect(model.directrixCoordinate).toBeCloseTo(1.8, 12);
    expect(model.distanceToFocus).toBeCloseTo(2, 12);
    expect(model.distanceToDirectrix).toBeCloseTo(1.2, 12);
    expect(model.ratio).toBeCloseTo(5 / 3, 12);
  });

  it.each([
    ['水平右支', 'horizontal', 1],
    ['水平左支', 'horizontal', -1],
    ['竖直上支', 'vertical', 1],
    ['竖直下支', 'vertical', -1],
  ] as const)('%s 在不同点参数下保持 PF/PD=e', (_label, orientation, branch) => {
    for (const parameter of [0, 0.35, 0.8, 1.2]) {
      const model = hyperbolaFocusDirectrixModel(2.5, 2.25, orientation, branch, parameter);
      expect(model.ratio).toBeCloseTo(2.25, 11);
      expect(model.distanceToDirectrix).toBeGreaterThan(0);
      expect(model.foot.x).toBeCloseTo(orientation === 'horizontal' ? model.directrixCoordinate : model.point.x, 12);
      expect(model.foot.y).toBeCloseTo(orientation === 'vertical' ? model.directrixCoordinate : model.point.y, 12);
    }
  });

  it('垂线足在对应准线上，准线位置为 ±a/e', () => {
    const model = hyperbolaFocusDirectrixModel(4, 2, 'vertical', -1, 0.7);
    expect(model.directrixCoordinate).toBe(-2);
    expect(model.foot.y).toBe(-2);
    expect(model.conjugateSemiAxis).toBeCloseTo(4 * Math.sqrt(3), 12);
    expect(model.focalDistance).toBe(8);
  });

  it('拒绝退化或无效双曲线参数', () => {
    expect(() => hyperbolaFocusDirectrixModel(0, 2, 'horizontal', 1, 0)).toThrow(RangeError);
    expect(() => hyperbolaFocusDirectrixModel(2, 1, 'horizontal', 1, 0)).toThrow(RangeError);
    expect(() => hyperbolaFocusDirectrixModel(2, 2, 'vertical', 1, -0.1)).toThrow(RangeError);
  });
});
