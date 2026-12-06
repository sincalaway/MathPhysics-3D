import { describe, expect, it } from 'vitest';
import {
  EPSILON_0,
  seniorParallelPlateCapacitorState as state,
} from './seniorParallelPlateCapacitor';

describe('理想真空平行板电容器静态模型', () => {
  it('计算默认参数 0.1 m²、1 mm、10 V', () => {
    const result = state(0.1, 1, 10);

    expect(result.capacitanceF).toBeCloseTo(EPSILON_0 * 0.1 / 0.001, 22);
    expect(result.chargeC).toBeCloseTo(8.8541878128e-9, 22);
    expect(result.energyJ).toBeCloseTo(4.4270939064e-8, 22);
    expect(result.fieldVPerM).toBe(10_000);
  });

  it('遵循面积、间距和电压关系', () => {
    const baseline = state(0.2, 2, 12);
    const doubledArea = state(0.4, 2, 12);
    const doubledSeparation = state(0.2, 4, 12);
    const doubledVoltage = state(0.2, 2, 24);

    expect(doubledArea.capacitanceF).toBeCloseTo(2 * baseline.capacitanceF, 12);
    expect(doubledArea.chargeC).toBeCloseTo(2 * baseline.chargeC, 12);
    expect(doubledArea.energyJ).toBeCloseTo(2 * baseline.energyJ, 12);
    expect(doubledSeparation.capacitanceF).toBeCloseTo(baseline.capacitanceF / 2, 12);
    expect(doubledSeparation.fieldVPerM).toBeCloseTo(baseline.fieldVPerM / 2, 12);
    expect(doubledVoltage.chargeC).toBeCloseTo(2 * baseline.chargeC, 12);
    expect(doubledVoltage.energyJ).toBeCloseTo(4 * baseline.energyJ, 12);
  });

  it('零电压时电荷、能量和电场准确为零', () => {
    expect(state(0.1, 1, 0)).toEqual({
      capacitanceF: EPSILON_0 * 0.1 / 0.001,
      chargeC: 0,
      energyJ: 0,
      fieldVPerM: 0,
    });
  });

  it('拒绝非法输入和无法表示的间距', () => {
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
    ] as const) {
      expect(() => state(args[0], args[1], args[2])).toThrow(RangeError);
    }
  });

  it('拒绝计算结果溢出', () => {
    expect(() => state(Number.MAX_VALUE, 1, Number.MAX_VALUE)).toThrow(RangeError);
    expect(() => state(0.1, 1, Number.MAX_VALUE)).toThrow(RangeError);
  });
});
