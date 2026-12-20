import { describe, expect, it } from 'vitest';
import {
  IDEAL_GAS_AMOUNT_MOL,
  IDEAL_GAS_CONSTANT_J_PER_MOL_K,
  idealGasState,
  idealGasStateAtProgress,
} from './seniorIdealGasStateEquation';

describe('理想气体状态方程模型', () => {
  it('把升数换算为立方米，并由 pV=nRT 计算绝对压强', () => {
    const state = idealGasState(0.5, 300, 10);
    expect(state.volumeM3).toBe(0.01);
    expect(state.pressurePa).toBeCloseTo(124716.93927, 7);
    expect(state.pressureKPa).toBeCloseTo(124.71693927, 8);
    expect(state.pressureVolumeOverTemperatureJPerK).toBeCloseTo(0.5 * IDEAL_GAS_CONSTANT_J_PER_MOL_K, 12);
  });

  it('固定物质的量且 T、V 同比例变化时，初态和目标态压强相等', () => {
    const state = idealGasStateAtProgress(450, 15, 1);
    expect(state.reference.amountMol).toBe(IDEAL_GAS_AMOUNT_MOL);
    expect(state.target.pressureKPa).toBeCloseTo(state.reference.pressureKPa, 12);
    expect(state.current.pressureKPa).toBeCloseTo(state.reference.pressureKPa, 12);
    expect(state.target.pressureVolumeOverTemperatureJPerK).toBeCloseTo(state.reference.pressureVolumeOverTemperatureJPerK, 12);
  });

  it('进度在参考态和目标态之间插值，并保持 pV/T=nR', () => {
    const middle = idealGasStateAtProgress(450, 15, 0.5);
    expect(middle.progress).toBe(0.5);
    expect(middle.current.temperatureK).toBe(375);
    expect(middle.current.volumeL).toBe(12.5);
    expect(middle.current.pressureKPa).toBeCloseTo(124.71693927, 8);
    expect(middle.current.pressureVolumeOverTemperatureJPerK).toBeCloseTo(IDEAL_GAS_AMOUNT_MOL * IDEAL_GAS_CONSTANT_J_PER_MOL_K, 12);
  });

  it('把有限进度限制在端点，避免外部滑块越界改变状态', () => {
    expect(idealGasStateAtProgress(450, 15, -0.1).current.temperatureK).toBe(300);
    expect(idealGasStateAtProgress(450, 15, 1.1).current.volumeL).toBe(15);
    expect(() => idealGasStateAtProgress(450, 15, Number.NaN)).toThrow(RangeError);
  });

  it('拒绝非正值、NaN、无穷及计算溢出的状态参数', () => {
    const invalidStates: Array<[number, number, number]> = [[0, 300, 10], [0.5, 0, 10], [0.5, 300, 0], [-1, 300, 10], [0.5, Number.NaN, 10], [0.5, 300, Number.POSITIVE_INFINITY], [Number.MAX_VALUE, Number.MAX_VALUE, Number.MIN_VALUE]];
    for (const args of invalidStates) {
      expect(() => idealGasState(args[0], args[1], args[2])).toThrow(RangeError);
    }
    expect(() => idealGasStateAtProgress(0, 10, 0.5)).toThrow(RangeError);
    expect(() => idealGasStateAtProgress(300, -1, 0.5)).toThrow(RangeError);
  });

  it('在固定 V 时压力与绝对温度成正比，在固定 T 时与体积成反比', () => {
    const reference = idealGasState(0.5, 300, 10);
    const hotter = idealGasState(0.5, 600, 10);
    const larger = idealGasState(0.5, 300, 20);
    expect(hotter.pressurePa / reference.pressurePa).toBeCloseTo(2, 12);
    expect(larger.pressurePa / reference.pressurePa).toBeCloseTo(0.5, 12);
  });
});
