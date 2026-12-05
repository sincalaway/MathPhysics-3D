import { describe, expect, it } from 'vitest';
import { parabolaNormalModel } from './parabolaNormal';
const value = (c: { a: number; b: number; c: number }, q: { x: number; y: number }) => c.a * q.x + c.b * q.y + c.c;
describe('parabolaNormalModel', () => {
  it.each([-2, 0, 3])('水平右开口法线 t=%s', (t) => {
    const m = parabolaNormalModel(3, t, 'horizontal');
    expect(m.point).toEqual({ x: 3 * t ** 2, y: 6 * t });
    expect(m.coefficients).toEqual({ a: t, b: 1, c: -3 * t * (t ** 2 + 2) });
    expect(value(m.coefficients, m.point)).toBeCloseTo(0);
  });
  it.each([-2, 0, 3])('竖直上开口法线 t=%s', (t) => {
    const m = parabolaNormalModel(5, t, 'vertical');
    expect(m.point).toEqual({ x: 10 * t, y: 5 * t ** 2 });
    expect(m.coefficients).toEqual({ a: 1, b: t, c: -5 * t * (t ** 2 + 2) });
    expect(value(m.coefficients, m.point)).toBeCloseTo(0);
  });
  it('t=0 分别给出 y=0 与 x=0', () => {
    expect(parabolaNormalModel(2, 0, 'horizontal').coefficients).toEqual({ a: 0, b: 1, c: -0 });
    expect(parabolaNormalModel(2, 0, 'vertical').coefficients).toEqual({ a: 1, b: 0, c: -0 });
  });
  it('沿参数化抛物线验证法线交点表达式', () => {
    for (const [orientation, p] of [['horizontal', 3], ['vertical', 5]] as const) {
      const t = -1.5; const m = parabolaNormalModel(p, t, orientation);
      for (const s of [-3, -1.5, 0, 2]) {
        const q = orientation === 'horizontal' ? { x: p * s ** 2, y: 2 * p * s } : { x: 2 * p * s, y: p * s ** 2 };
        expect(value(m.coefficients, q)).toBeCloseTo(p * (s - t) * (t * s + t ** 2 + 2));
      }
    }
  });
  it('回归专题横向算例 p=3,t=2 的常数为 -36', () => {
    const model = parabolaNormalModel(3, 2, 'horizontal');
    expect(model.point).toEqual({ x: 12, y: 12 });
    expect(model.coefficients).toEqual({ a: 2, b: 1, c: -36 });
    expect(value(model.coefficients, model.point)).toBeCloseTo(0);
  });
  it('回归专题竖向算例 p=5,t=-1 的常数为 +15', () => {
    const model = parabolaNormalModel(5, -1, 'vertical');
    expect(model.point).toEqual({ x: -10, y: 5 });
    expect(model.coefficients).toEqual({ a: 1, b: -1, c: 15 });
    expect(value(model.coefficients, model.point)).toBeCloseTo(0);
  });
  it.each([0, -1, Number.NaN, Number.POSITIVE_INFINITY])('拒绝非法 p=%s', (p) => expect(() => parabolaNormalModel(p, 1, 'horizontal')).toThrow(RangeError));
  it('拒绝非有限 t、非法方向及溢出', () => {
    expect(() => parabolaNormalModel(2, Number.NaN, 'vertical')).toThrow(RangeError);
    expect(() => parabolaNormalModel(2, 1, 'diagonal' as never)).toThrow(RangeError);
    expect(() => parabolaNormalModel(Number.MAX_VALUE, Number.MAX_VALUE, 'horizontal')).toThrow(RangeError);
  });
});
