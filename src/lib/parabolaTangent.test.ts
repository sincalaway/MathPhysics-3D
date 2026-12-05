import { describe, expect, it } from 'vitest';
import { parabolaTangentModel } from './parabolaTangent';

const tangentValue = (
  coefficients: { a: number; b: number; c: number },
  point: { x: number; y: number },
) => coefficients.a * point.x + coefficients.b * point.y + coefficients.c;

describe('parabolaTangentModel', () => {
  it.each([-2, 0, 3])('生成水平抛物线 y²=4px 在 t=%s 处的切线', (t) => {
    const model = parabolaTangentModel(3, t, 'horizontal');

    expect(model).toEqual({
      p: 3,
      t,
      orientation: 'horizontal',
      point: { x: 3 * t ** 2, y: 6 * t },
      coefficients: { a: 1, b: -t, c: 3 * t ** 2 },
    });
    expect(tangentValue(model.coefficients, model.point)).toBe(0);
  });

  it.each([-2, 0, 3])('生成竖直抛物线 x²=4py 在 t=%s 处的切线', (t) => {
    const model = parabolaTangentModel(5, t, 'vertical');

    expect(model).toEqual({
      p: 5,
      t,
      orientation: 'vertical',
      point: { x: 10 * t, y: 5 * t ** 2 },
      coefficients: { a: -t, b: 1, c: 5 * t ** 2 },
    });
    expect(tangentValue(model.coefficients, model.point)).toBe(0);
  });

  it('顶点 t=0 给出水平和竖直方向的顶点切线', () => {
    expect(parabolaTangentModel(2, 0, 'horizontal')).toEqual({
      p: 2,
      t: 0,
      orientation: 'horizontal',
      point: { x: 0, y: 0 },
      coefficients: { a: 1, b: -0, c: 0 },
    });
    expect(parabolaTangentModel(2, 0, 'vertical')).toEqual({
      p: 2,
      t: 0,
      orientation: 'vertical',
      point: { x: 0, y: 0 },
      coefficients: { a: -0, b: 1, c: 0 },
    });
  });

  it.each([
    ['horizontal', 3] as const,
    ['vertical', 5] as const,
  ])('切线与对应抛物线的参数代入为二重根（方向=%s）', (orientation, p) => {
    const t = -1.5;
    const model = parabolaTangentModel(p, t, orientation);

    for (const s of [-3, -1.5, 0, 2]) {
      const point = orientation === 'horizontal'
        ? { x: p * s ** 2, y: 2 * p * s }
        : { x: 2 * p * s, y: p * s ** 2 };
      const lineValue = tangentValue(model.coefficients, point);
      expect(lineValue).toBeCloseTo(p * (s - t) ** 2);
    }
    expect(tangentValue(model.coefficients, model.point)).toBe(0);
  });

  it.each([0, -1, Number.NaN, Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY])(
    '拒绝非正或非有限参数 p=%s',
    (p) => {
      expect(() => parabolaTangentModel(p, 1, 'horizontal')).toThrow(RangeError);
    },
  );

  it.each([Number.NaN, Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY])(
    '拒绝非有限切点参数 t=%s',
    (t) => {
      expect(() => parabolaTangentModel(2, t, 'vertical')).toThrow(RangeError);
    },
  );

  it('拒绝非法方向', () => {
    expect(() => parabolaTangentModel(2, 1, 'diagonal' as never)).toThrow(RangeError);
  });

  it('接受最小正 p 和最大有限 p 在不溢出的顶点切线边界', () => {
    expect(parabolaTangentModel(Number.MIN_VALUE, 0, 'horizontal').point).toEqual({ x: 0, y: 0 });
    expect(parabolaTangentModel(Number.MAX_VALUE, 0, 'vertical').point).toEqual({ x: 0, y: 0 });
  });

  it('计算中间结果或切线坐标溢出时抛出 RangeError', () => {
    expect(() => parabolaTangentModel(Number.MAX_VALUE, 1, 'horizontal')).toThrow(RangeError);
    expect(() => parabolaTangentModel(1, Number.MAX_VALUE, 'vertical')).toThrow(RangeError);
  });
});
