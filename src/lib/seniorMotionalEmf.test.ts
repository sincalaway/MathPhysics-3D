import { describe, expect, it } from 'vitest';
import { seniorMotionalEmfState as state } from './seniorMotionalEmf';

describe('高中物理动生电动势模型', () => {
  it('按默认模型位置计算磁通、电动势和电流', () => {
    const result = state(0.5, -1, 0.4, 2, 4, 0.5);
    expect(result.timeS).toBe(0.5);
    expect(result.positionM).toBe(1.5);
    expect(result.sweptAreaM2).toBeCloseTo(0.6);
    expect(result.fluxWb).toBeCloseTo(-0.3);
    expect(result.emfV).toBeCloseTo(0.4);
    expect(result.currentA).toBeCloseTo(0.1);
    expect(result.currentDirection).toBe('counterclockwise');
  });

  it('磁场方向反转时磁通、电动势和电流符号反转', () => {
    const intoScreen = state(0.5, -1, 0.4, 2, 4, 0.5);
    const outOfScreen = state(0.5, 1, 0.4, 2, 4, 0.5);
    expect(outOfScreen.fluxWb).toBeCloseTo(-intoScreen.fluxWb);
    expect(outOfScreen.emfV).toBeCloseTo(-intoScreen.emfV);
    expect(outOfScreen.currentA).toBeCloseTo(-intoScreen.currentA);
    expect(outOfScreen.currentDirection).toBe('clockwise');
    expect(outOfScreen.magneticForceDirection).toBe('left');
  });

  it('扫掠面积和磁通随位置变化，恒定参数下电动势与电流不随位置变', () => {
    const start = state(0.5, -1, 0.4, 2, 4, 0);
    const end = state(0.5, -1, 0.4, 2, 4, 1);
    expect(start.positionM).toBe(0.5);
    expect(end.positionM).toBe(2.5);
    expect(end.sweptAreaM2).toBeCloseTo(1);
    expect(end.fluxWb).toBeCloseTo(-0.5);
    expect(end.emfV).toBeCloseTo(start.emfV);
    expect(end.currentA).toBeCloseTo(start.currentA);
  });

  it('恒速外力功率与电阻焦耳热一致', () => {
    const result = state(0.5, -1, 0.4, 2, 4, 0.5);
    expect(result.magneticForceN).toBeCloseTo(0.02);
    expect(result.externalForceN).toBeCloseTo(0.02);
    expect(result.electricalPowerW).toBeCloseTo(0.04);
    expect(result.mechanicalInputPowerW).toBeCloseTo(0.04);
    expect(result.mechanicalInputPowerW).toBeCloseTo(result.electricalPowerW);
  });

  it('零磁场或静止导体不产生感应电流，方向不定义', () => {
    const zeroField = state(0, -1, 0.4, 2, 4, 0.5);
    const stationary = state(0.5, -1, 0.4, 0, 4, 0.5);
    for (const result of [zeroField, stationary]) {
      expect(result.emfV).toBe(0);
      expect(result.currentA).toBe(0);
      expect(result.currentDirection).toBe('none');
      expect(result.magneticForceN).toBe(0);
      expect(result.electricalPowerW).toBe(0);
      expect(result.mechanicalInputPowerW).toBe(0);
    }
  });

  it('拒绝非有限值、无效方向和不允许的边界', () => {
    expect(() => state(-0.1, -1, 0.4, 2, 4, 0.5)).toThrow(RangeError);
    expect(() => state(0.5, 0, 0.4, 2, 4, 0.5)).toThrow(RangeError);
    expect(() => state(0.5, -1, 0, 2, 4, 0.5)).toThrow(RangeError);
    expect(() => state(0.5, -1, 0.4, -1, 4, 0.5)).toThrow(RangeError);
    expect(() => state(0.5, -1, 0.4, 2, 0, 0.5)).toThrow(RangeError);
    expect(() => state(0.5, -1, 0.4, 2, 4, 1.1)).toThrow(RangeError);
    expect(() => state(Number.NaN, -1, 0.4, 2, 4, 0.5)).toThrow(RangeError);
    expect(() => state(1e200, -1, 1e200, 1e200, 1e-200, 1)).toThrow(RangeError);
  });
});
