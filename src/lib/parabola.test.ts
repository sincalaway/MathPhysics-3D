import { describe, expect, it } from 'vitest';
import { parabolaDirectrix, parabolaDirectrixDistance, parabolaFocus, parabolaFootOnDirectrix, parabolaFocusDistance, parabolaPoint } from './parabola';

describe('抛物线标准方程与焦点模型', () => {
  it('计算两种开口方向的焦点与准线', () => {
    expect(parabolaFocus(3, 'horizontal')).toEqual({ x: 3, y: 0 });
    expect(parabolaFocus(3, 'vertical')).toEqual({ x: 0, y: 3 });
    expect(parabolaDirectrix(3, 'horizontal')).toBe(-3);
    expect(parabolaDirectrix(3, 'vertical')).toBe(-3);
  });

  it('参数点满足 y²=4px 或 x²=4py，且端点 p=1/5 可表示', () => {
    for (const p of [1, 2, 3, 5]) for (const t of [-0.65, -0.2, 0, 0.4, 0.65]) {
      const horizontal = parabolaPoint(p, 'horizontal', t);
      expect(horizontal.y ** 2).toBeCloseTo(4 * p * horizontal.x, 12);
      const vertical = parabolaPoint(p, 'vertical', t);
      expect(vertical.x ** 2).toBeCloseTo(4 * p * vertical.y, 12);
    }
  });

  it('动点到焦点距离等于到准线距离', () => {
    for (const orientation of ['horizontal', 'vertical'] as const) for (const p of [1, 3, 5]) for (const t of [-0.65, -0.1, 0, 0.65]) {
      expect(parabolaFocusDistance(p, orientation, t)).toBeCloseTo(parabolaDirectrixDistance(p, orientation, t), 11);
    }
  });

  it('准线垂足保持同一横/纵坐标并落在准线上', () => {
    expect(parabolaFootOnDirectrix(3, 'horizontal', 0.5)).toEqual({ x: -3, y: 3 });
    expect(parabolaFootOnDirectrix(3, 'vertical', 0.5)).toEqual({ x: 3, y: -3 });
  });

  it('拒绝非正/非有限 p、无效方向和非有限参数', () => {
    expect(() => parabolaFocus(0, 'horizontal')).toThrow(RangeError);
    expect(() => parabolaFocus(-1, 'vertical')).toThrow(RangeError);
    expect(() => parabolaPoint(Infinity, 'horizontal', 0)).toThrow(RangeError);
    expect(() => parabolaPoint(1, 'diagonal' as 'horizontal', 0)).toThrow(RangeError);
    expect(() => parabolaPoint(1, 'horizontal', NaN)).toThrow(RangeError);
  });
});
