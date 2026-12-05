import { describe, expect, it } from 'vitest';
import { squarePyramidCircumsphere } from './squarePyramidCircumsphere';

describe('squarePyramidCircumsphere', () => {
  it('计算默认 a=6,h=4 的底面下方球心和半径', () => {
    expect(squarePyramidCircumsphere(6, 4)).toMatchObject({ diagonalHalf: 6 / Math.sqrt(2), centerZ: -0.25, radius: 4.25, centerBelowBase: true, progress: 1 });
  });
  it('在 h=a/√2 时球心位于底面，超过后位于上方', () => {
    const critical = 6 / Math.sqrt(2);
    expect(squarePyramidCircumsphere(6, critical).centerZ).toBeCloseTo(0, 12);
    expect(squarePyramidCircumsphere(6, critical).centerBelowBase).toBe(false);
    expect(squarePyramidCircumsphere(6, critical).centerOnBase).toBe(true);
    expect(squarePyramidCircumsphere(6, critical - 1e-13).centerOnBase).toBe(true);
    expect(squarePyramidCircumsphere(6, critical + 1e-6).centerOnBase).toBe(false);
    expect(squarePyramidCircumsphere(6, 5).centerZ).toBeGreaterThan(0);
    expect(squarePyramidCircumsphere(6e-20, 4e-20).centerBelowBase).toBe(true);
    expect(squarePyramidCircumsphere(6e-20, 4e-20).centerOnBase).toBe(false);
  });
  it.each([1, 2, 10])('覆盖演示范围 a=%s、h=1…10 且各量有限', (side) => {
    for (let height = 1; height <= 10; height += 1) {
      const model = squarePyramidCircumsphere(side, height);
      expect(Object.values(model).every((value) => typeof value !== 'number' || Number.isFinite(value))).toBe(true);
      expect(model.radius).toBeGreaterThan(0);
      expect(model.sphereBottom).toBeLessThanOrEqual(0);
      expect(model.sphereTop).toBeGreaterThanOrEqual(height);
    }
  });
  it('拒绝非有限、溢出和下溢输入，进度只钳制不改变几何量', () => {
    expect(() => squarePyramidCircumsphere(0, 4)).toThrow(RangeError);
    expect(() => squarePyramidCircumsphere(6, Number.NaN)).toThrow(RangeError);
    expect(() => squarePyramidCircumsphere(Number.MAX_VALUE, 1)).toThrow(RangeError);
    expect(() => squarePyramidCircumsphere(Number.MIN_VALUE, Number.MIN_VALUE)).toThrow(RangeError);
    expect(squarePyramidCircumsphere(6, 4, Number.NaN).progress).toBe(0);
    expect(squarePyramidCircumsphere(6, 4, 2).progress).toBe(1);
    expect(squarePyramidCircumsphere(6, 4, -1).progress).toBe(0);
  });
  it('当直接平方溢出或顶点相加相消时，仍计算可表示的几何量', () => {
    const veryTall = squarePyramidCircumsphere(1, 1e154);
    expect(veryTall.radius / 1e154).toBeCloseTo(0.5, 14);
    const large = squarePyramidCircumsphere(1e200, 1e200);
    expect(large.radius / 1e200).toBeCloseTo(0.75, 14);
    const veryFlat = squarePyramidCircumsphere(1e-10, Number.MIN_VALUE);
    expect(Number.isFinite(veryFlat.radius)).toBe(true);
    expect(veryFlat.sphereTop).toBe(Number.MIN_VALUE);
  });
  it('由等距关系验证底面对角线端点和顶点在同一球面', () => {
    const model = squarePyramidCircumsphere(6, 4);
    expect(model.centerZ ** 2 + model.diagonalHalf ** 2).toBeCloseTo(model.radius ** 2, 12);
    expect((model.height - model.centerZ) ** 2).toBeCloseTo(model.radius ** 2, 12);
  });
});
