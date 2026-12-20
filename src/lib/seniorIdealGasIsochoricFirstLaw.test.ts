import { describe, expect, it } from 'vitest';
import {
  ISOCHORIC_DEFAULT_AMOUNT_MOL,
  ISOCHORIC_DEFAULT_FINAL_TEMPERATURE_K,
  ISOCHORIC_DEFAULT_INITIAL_TEMPERATURE_K,
  ISOCHORIC_DEFAULT_VOLUME_L,
  ISOCHORIC_GAS_CONSTANT_J_PER_MOL_K,
  idealGasIsochoricProcess,
  isochoricState,
} from './seniorIdealGasIsochoricFirstLaw';

describe('单原子理想气体等容第一定律模型', () => {
  it('默认升温满足 pV=nRT、W_by=0、ΔU=Q=3nRΔT/2', () => {
    const s = idealGasIsochoricProcess(
      ISOCHORIC_DEFAULT_AMOUNT_MOL,
      ISOCHORIC_DEFAULT_VOLUME_L,
      ISOCHORIC_DEFAULT_INITIAL_TEMPERATURE_K,
      ISOCHORIC_DEFAULT_FINAL_TEMPERATURE_K,
      1,
    );
    expect(s.initial.pressurePa).toBeCloseTo(124716.93927, 5);
    expect(s.final.pressurePa).toBeCloseTo(187075.408905, 5);
    expect(s.workBy_J).toBe(0);
    expect(s.deltaU_J).toBeCloseTo(935.377044525, 6);
    expect(s.heat_J).toBe(s.deltaU_J);
    expect(s.final.pressurePa * s.final.volumeM3).toBeCloseTo(
      ISOCHORIC_DEFAULT_AMOUNT_MOL * ISOCHORIC_GAS_CONSTANT_J_PER_MOL_K * ISOCHORIC_DEFAULT_FINAL_TEMPERATURE_K,
      8,
    );
  });

  it('降温给出负的 ΔU 和 Q，功仍为零', () => {
    const s = idealGasIsochoricProcess(.5, 12, 400, 250, 1);
    expect(s.deltaU_J).toBeLessThan(0);
    expect(s.heat_J).toBeLessThan(0);
    expect(s.workBy_J).toBe(0);
  });

  it('零温差保持状态不变，W_by、ΔU 和 Q 均为零', () => {
    const s = idealGasIsochoricProcess(.5, 12, 300, 300, 1);
    expect(s.initial.pressurePa).toBe(s.final.pressurePa);
    expect(s.deltaTemperatureK).toBe(0);
    expect(s.deltaU_J).toBe(0);
    expect(s.heat_J).toBe(0);
    expect(s.workBy_J).toBe(0);
  });

  it('进度钳位并拒绝非法状态', () => {
    expect(idealGasIsochoricProcess(.5, 12, 300, 450, -1).current.temperatureK).toBe(300);
    expect(idealGasIsochoricProcess(.5, 12, 300, 450, 2).current.temperatureK).toBe(450);
    expect(() => idealGasIsochoricProcess(0, 12, 300, 450, 0)).toThrow(RangeError);
    expect(() => idealGasIsochoricProcess(.5, 0, 300, 450, 0)).toThrow(RangeError);
    expect(() => idealGasIsochoricProcess(.5, 12, 300, 450, Number.NaN)).toThrow(RangeError);
  });

  it('中间乘积溢出时仍计算可表示的压力和能量', () => {
    const highScalePressure = isochoricState(1, Number.MAX_VALUE, Number.MAX_VALUE).pressurePa;
    expect(Number.isFinite(highScalePressure)).toBe(true);
    expect(highScalePressure).toBeCloseTo(ISOCHORIC_GAS_CONSTANT_J_PER_MOL_K * 1000, 9);

    const subnormalAmountPressure = isochoricState(Number.MIN_VALUE, 1, Number.MAX_VALUE).pressurePa;
    expect(Number.isFinite(subnormalAmountPressure)).toBe(true);
    expect(subnormalAmountPressure).toBeGreaterThan(7e-12);
    expect(subnormalAmountPressure).toBeLessThan(7.2e-12);

    const tinyTemperatureProcess = idealGasIsochoricProcess(
      Number.MAX_VALUE,
      Number.MAX_VALUE,
      Number.MIN_VALUE,
      Number.MIN_VALUE * 2,
      1,
    );
    expect(Number.isFinite(tinyTemperatureProcess.final.pressurePa)).toBe(true);
    expect(tinyTemperatureProcess.final.pressurePa).toBeGreaterThan(0);
    expect(Number.isFinite(tinyTemperatureProcess.deltaU_J)).toBe(true);
    expect(tinyTemperatureProcess.deltaU_J).toBeGreaterThan(0);
  });

  it('仅在输出确实不可表示时抛 RangeError', () => {
    expect(() => isochoricState(Number.MAX_VALUE, Number.MIN_VALUE, 300)).toThrow(RangeError);
    expect(() => isochoricState(Number.MIN_VALUE, Number.MAX_VALUE, Number.MIN_VALUE)).toThrow(RangeError);
    expect(() => idealGasIsochoricProcess(1, Number.MAX_VALUE, 1, Number.MAX_VALUE, 1)).toThrow(RangeError);
  });
});
