import { describe, expect, it } from 'vitest';
import { EPSILON_0 } from './seniorParallelPlateCapacitor';
import { seniorParallelPlateFieldEnergyDensityState as state } from './seniorParallelPlateFieldEnergyDensity';

describe('理想真空平行板电场能量密度静态模型', () => {
  it('默认参数给出 E、u、Ad 与总能量的 SI 数值', () => {
    const result = state(0.1, 1, 10);

    expect(result.separationM).toBe(0.001);
    expect(result.fieldVPerM).toBe(10_000);
    expect(result.energyDensityJPerM3).toBeCloseTo(4.4270939064e-4, 16);
    expect(result.fieldVolumeM3).toBeCloseTo(1e-4, 18);
    expect(result.storedEnergyJ).toBeCloseTo(4.4270939064e-8, 20);
    expect(result.energyFromCapacitanceJ).toBeCloseTo(result.storedEnergyJ, 20);
  });

  it('面积加倍只使总能量加倍，不改变 E 或能量密度', () => {
    const baseline = state(0.1, 1, 10);
    const largerArea = state(0.2, 1, 10);

    expect(largerArea.fieldVPerM).toBe(baseline.fieldVPerM);
    expect(largerArea.energyDensityJPerM3).toBe(baseline.energyDensityJPerM3);
    expect(largerArea.fieldVolumeM3).toBe(2 * baseline.fieldVolumeM3);
    expect(largerArea.storedEnergyJ).toBeCloseTo(2 * baseline.storedEnergyJ, 15);
  });

  it('电压加倍时 E 加倍，u 与 U 均增为四倍', () => {
    const baseline = state(0.1, 1, 10);
    const doubledVoltage = state(0.1, 1, 20);

    expect(doubledVoltage.fieldVPerM).toBe(2 * baseline.fieldVPerM);
    expect(doubledVoltage.energyDensityJPerM3).toBeCloseTo(4 * baseline.energyDensityJPerM3, 15);
    expect(doubledVoltage.storedEnergyJ).toBeCloseTo(4 * baseline.storedEnergyJ, 15);
  });

  it('固定电压而间距加倍时 E 减半、u 变四分之一、总能量减半', () => {
    const baseline = state(0.1, 1, 10);
    const doubledGap = state(0.1, 2, 10);

    expect(doubledGap.fieldVPerM).toBe(baseline.fieldVPerM / 2);
    expect(doubledGap.energyDensityJPerM3).toBeCloseTo(baseline.energyDensityJPerM3 / 4, 15);
    expect(doubledGap.fieldVolumeM3).toBe(2 * baseline.fieldVolumeM3);
    expect(doubledGap.storedEnergyJ).toBeCloseTo(baseline.storedEnergyJ / 2, 15);
  });

  it('零电压时 E、u 和 U 为零但几何体积与电容仍为正', () => {
    const result = state(0.1, 1, 0);

    expect(result.fieldVPerM).toBe(0);
    expect(result.energyDensityJPerM3).toBe(0);
    expect(result.storedEnergyJ).toBe(0);
    expect(result.energyFromCapacitanceJ).toBe(0);
    expect(result.fieldVolumeM3).toBeGreaterThan(0);
    expect(result.capacitanceF).toBeCloseTo(EPSILON_0 * 0.1 / 0.001, 22);
  });

  it('拒绝非法输入、不可表示的间距和溢出结果', () => {
    for (const args of [
      [0, 1, 10],
      [-1, 1, 10],
      [0.1, 0, 10],
      [0.1, -1, 10],
      [0.1, 1, -10],
      [Number.NaN, 1, 10],
      [0.1, Number.POSITIVE_INFINITY, 10],
      [0.1, 1, Number.NaN],
      [0.1, Number.MIN_VALUE, 10],
      [Number.MAX_VALUE, 1, Number.MAX_VALUE],
      [0.1, 1, Number.MAX_VALUE],
      [Number.MAX_VALUE, Number.MAX_VALUE, 10],
    ] as const) {
      expect(() => state(args[0], args[1], args[2])).toThrow(RangeError);
    }
  });
});
