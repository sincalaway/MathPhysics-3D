import { describe, expect, it } from 'vitest';
import { sphereSurfaceArea, sphereSurfaceAreaFromDiameter } from './sphereSurfaceArea';

describe('sphereSurfaceArea', () => {
  it('uses 4πr² and the equivalent πd² form', () => {
    const model = sphereSurfaceArea(3, 0.25);
    expect(model.diameter).toBe(6);
    expect(model.surfaceArea).toBeCloseTo(36 * Math.PI);
    expect(model.currentSurfaceArea).toBeCloseTo(9 * Math.PI);
    expect(sphereSurfaceAreaFromDiameter(6)).toBeCloseTo(36 * Math.PI);
  });

  it('clamps visual progress without changing the complete surface area', () => {
    expect(sphereSurfaceArea(2, -1).currentSurfaceArea).toBe(0);
    expect(sphereSurfaceArea(2, 2).currentSurfaceArea).toBeCloseTo(16 * Math.PI);
    expect(sphereSurfaceArea(2, Number.NaN).progress).toBe(0);
  });

  it('rejects non-positive radii and diameters', () => {
    expect(() => sphereSurfaceArea(0)).toThrow(RangeError);
    expect(() => sphereSurfaceAreaFromDiameter(-1)).toThrow(RangeError);
  });

  it.each([0, -1, NaN, Infinity, -Infinity, Number.MAX_VALUE, Number.MIN_VALUE])(
    '拒绝无效或超出数值表示范围的输入 %s', (value) => {
      expect(() => sphereSurfaceArea(value)).toThrow(RangeError);
      expect(() => sphereSurfaceAreaFromDiameter(value)).toThrow(RangeError);
    },
  );
});
