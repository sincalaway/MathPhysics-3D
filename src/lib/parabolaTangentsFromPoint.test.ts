import { describe, expect, it } from 'vitest';
import { parabolaTangentsFromPoint } from './parabolaTangentsFromPoint';
describe('parabolaTangentsFromPoint', () => {
  it.each([
    [2, -2, 0, [-1, 1]], [2, 2, 4, [1]], [2, 2, 0, []], [2, 0, 0, [0]], [2, 4, 6, [1, 2]],
  ])('验收 p=%s,Q=(%s,%s)', (p, h, k, expected) => {
    const m = parabolaTangentsFromPoint(p, h, k);
    expect(m.roots.map((r) => r.t)).toEqual(expected);
    expect(m.roots.every((r) => Math.abs(r.residual) < 1e-10)).toBe(true);
  });
  it('t=0 返回顶点切线 x=0 的一般系数式', () => {
    expect(parabolaTangentsFromPoint(2, 0, 0).roots[0].coefficients).toEqual({ a: 1, b: -0, c: 0 });
  });
  it.each([1e16, -1e16])('大系数 k=%s 时保留小根，避免消去误差', (k) => {
    const roots = parabolaTangentsFromPoint(1, 1, k).roots;
    const small = roots.find((r) => Math.abs(r.t) < 1)!;
    expect(small.t / (1 / k)).toBeCloseTo(1, 12);
    expect(Math.abs(small.residual)).toBeLessThan(1e-12);
  });
  it.each([Math.sqrt(20) - 1e-12, Math.sqrt(20) + 1e-12])('接近 S=0 时保留非零判别式并标为不确定', (k) => {
    const m = parabolaTangentsFromPoint(1, 5, k);
    expect(m.discriminant).not.toBe(0);
    expect(m.discriminantStatus).toBe('uncertain');
  });
  it.each([[0, 1, 1], [-1, 1, 1], [1, Infinity, 1]])('拒绝非法输入', (p, h, k) => expect(() => parabolaTangentsFromPoint(p, h, k)).toThrow(RangeError));
});
