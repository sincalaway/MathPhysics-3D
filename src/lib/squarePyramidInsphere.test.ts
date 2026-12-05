import { describe, expect, it } from 'vitest';
import { squarePyramidInsphere } from './squarePyramidInsphere';

describe('squarePyramidInsphere', () => {
  it('计算示例 a=6,h=4 的斜高、半径和球心高度', () => {
    const model = squarePyramidInsphere(6, 4);
    expect(model.slantHeight).toBeCloseTo(5);
    expect(model.radius).toBeCloseTo(1.5);
    expect(model.centerZ).toBeCloseTo(1.5);
  });
  it('切点在线段上且球同时贴底面与两腰', () => {
    const model = squarePyramidInsphere(6, 4);
    expect(model.sideTangentLeft.x).toBeLessThan(0);
    expect(model.sideTangentRight.x).toBeGreaterThan(0);
    expect(model.sideTangentLeft.z).toBeGreaterThan(0);
    expect(model.sideTangentLeft.z).toBeLessThan(4);
    expect(model.sideTangentLeft.x).toBeCloseTo(-model.sideTangentRight.x);
    for (const [a, h] of [[2, 10], [6, 4], [10, 1], [10, 10]]) {
      const m = squarePyramidInsphere(a, h);
      const point = m.sideTangentRight;
      expect(a * (h - m.radius) / (2 * m.slantHeight)).toBeCloseTo(m.radius, 12);
      expect(Math.hypot(point.x, point.z - m.radius)).toBeCloseTo(m.radius, 12);
      expect(h * point.x + (a / 2) * point.z).toBeCloseTo(a * h / 2, 12);
    }
  });
  it('支持极端有限输入而不制造乘积溢出或下溢', () => {
    expect(() => squarePyramidInsphere(Number.MIN_VALUE, Number.MAX_VALUE)).toThrow(RangeError);
    expect(() => squarePyramidInsphere(Number.MAX_VALUE, Number.MIN_VALUE)).toThrow(RangeError);
    expect(() => squarePyramidInsphere(Infinity, 1)).toThrow(RangeError);
    expect(() => squarePyramidInsphere(1, 0)).toThrow(RangeError);
  });
  it('在可表示结果范围内支持接近最大值、最小值和极大尺度差', () => {
    for (const [a, h] of [[Number.MAX_VALUE / 4, Number.MAX_VALUE / 8], [Number.MIN_VALUE * 8, Number.MIN_VALUE * 16], [Number.MAX_VALUE / 4, 1], [1, Number.MAX_VALUE / 4]] as const) {
      const model = squarePyramidInsphere(a, h);
      expect(Number.isFinite(model.radius)).toBe(true);
      expect(model.radius).toBeGreaterThan(0);
      expect(model.sideTangentRight.z).toBeGreaterThanOrEqual(0);
      expect(model.sideTangentRight.z).toBeLessThanOrEqual(h);
    }
    const big = squarePyramidInsphere(1e308, 1e308);
    expect(big.radius / 1e308).toBeCloseTo(1 / (1 + 2 * Math.hypot(1, 0.5)), 14);
  });
});
