import { describe, expect, it } from 'vitest';
import {
  DEFAULT_AMOUNT_MOL,
  DEFAULT_FINAL_VOLUME_L,
  DEFAULT_INITIAL_VOLUME_L,
  DEFAULT_TEMPERATURE_K,
  GAS_CONSTANT_J_PER_MOL_K,
  idealGasIsothermalProcess,
  isothermalState,
} from './seniorIdealGasIsothermalFirstLaw';

describe('单原子理想气体准静态等温过程模型', () => {
  it('默认膨胀满足 pV=nRT、对数功、ΔU=0 和 Q=W_by', () => {
    const state = idealGasIsothermalProcess(
      DEFAULT_AMOUNT_MOL,
      DEFAULT_TEMPERATURE_K,
      DEFAULT_INITIAL_VOLUME_L,
      DEFAULT_FINAL_VOLUME_L,
      1,
    );
    const nRT = DEFAULT_AMOUNT_MOL * GAS_CONSTANT_J_PER_MOL_K * DEFAULT_TEMPERATURE_K;
    expect(state.initial.pressurePa).toBeCloseTo(124716.93927, 6);
    expect(state.final.pressurePa).toBeCloseTo(83144.62618, 6);
    expect(state.initial.pressurePa * state.initial.volumeM3).toBeCloseTo(nRT, 10);
    expect(state.final.pressurePa * state.final.volumeM3).toBeCloseTo(nRT, 10);
    expect(state.workBy_J).toBeCloseTo(505.683672640299, 8);
    expect(state.deltaU_J).toBe(0);
    expect(state.heat_J).toBe(state.workBy_J);
    expect(state.workBy_J).toBeGreaterThan(0);
    expect(state.currentWorkBy_J).toBe(state.workBy_J);
    expect(state.currentHeat_J).toBe(state.heat_J);
  });

  it('压缩时压力升高且系统对外功和热量均为负', () => {
    const state = idealGasIsothermalProcess(0.5, 300, 15, 10, 1);
    expect(state.final.pressurePa).toBeGreaterThan(state.initial.pressurePa);
    expect(state.deltaVolumeM3).toBeLessThan(0);
    expect(state.workBy_J).toBeCloseTo(-505.683672640299, 8);
    expect(state.heat_J).toBe(state.workBy_J);
    expect(state.workBy_J).toBeLessThan(0);
  });

  it('相同初末体积时功、热量和体积变化严格为零', () => {
    const state = idealGasIsothermalProcess(0.5, 300, 10, 10, 1);
    expect(state.initial.pressurePa).toBe(state.final.pressurePa);
    expect(state.deltaVolumeM3).toBe(0);
    expect(state.workBy_J).toBe(0);
    expect(state.currentWorkBy_J).toBe(0);
    expect(state.deltaU_J).toBe(0);
    expect(state.heat_J).toBe(0);
  });

  it('进度沿体积插值，但累计功遵循对数路径而不是线性插值', () => {
    const start = idealGasIsothermalProcess(0.5, 300, 10, 15, 0);
    const middle = idealGasIsothermalProcess(0.5, 300, 10, 15, 0.5);
    const end = idealGasIsothermalProcess(0.5, 300, 10, 15, 1);
    expect(start.current.volumeL).toBe(10);
    expect(start.current.pressurePa).toBe(start.initial.pressurePa);
    expect(middle.current.volumeL).toBe(12.5);
    expect(middle.current.temperatureK).toBe(300);
    expect(middle.current.pressurePa * middle.current.volumeM3).toBeCloseTo(0.5 * GAS_CONSTANT_J_PER_MOL_K * 300, 10);
    expect(middle.currentWorkBy_J).toBeCloseTo(278.2978073774643, 8);
    expect(middle.currentWorkBy_J).not.toBeCloseTo(end.workBy_J / 2, 3);
    expect(end.current.volumeL).toBe(15);
    expect(end.currentWorkBy_J).toBe(end.workBy_J);
    expect(middle.currentHeat_J).toBe(middle.currentWorkBy_J);
  });

  it('将有限进度钳位到端点并拒绝非有限进度', () => {
    expect(idealGasIsothermalProcess(0.5, 300, 10, 15, -1).current.volumeL).toBe(10);
    expect(idealGasIsothermalProcess(0.5, 300, 10, 15, 2).current.volumeL).toBe(15);
    expect(() => idealGasIsothermalProcess(0.5, 300, 10, 15, Number.NaN)).toThrow(RangeError);
    expect(() => idealGasIsothermalProcess(0.5, 300, 10, 15, Number.POSITIVE_INFINITY)).toThrow(RangeError);
  });

  it('对接近相等的体积使用稳定对数差，避免消减精度', () => {
    const initial = 10;
    const final = initial * (1 + Number.EPSILON);
    const state = idealGasIsothermalProcess(0.5, 300, initial, final, 1);
    const expected = 0.5 * GAS_CONSTANT_J_PER_MOL_K * 300 * Math.log1p((final - initial) / initial);
    expect(final).toBeGreaterThan(initial);
    expect(state.workBy_J).toBeGreaterThan(0);
    expect(state.workBy_J).toBeCloseTo(expected, 24);
  });

  it('即使 nRT 中间乘积溢出，只要压力和最终对数功可表示仍返回有限结果', () => {
    const finalVolumeL = 1e308 * (1 + Number.EPSILON);
    const state = idealGasIsothermalProcess(Number.MAX_VALUE, 1e12, 1e308, finalVolumeL, 1);
    expect(Number.isFinite(state.initial.pressurePa)).toBe(true);
    expect(Number.isFinite(state.final.pressurePa)).toBe(true);
    expect(Number.isFinite(state.workBy_J)).toBe(true);
    expect(state.workBy_J).toBeGreaterThan(0);
    expect(state.heat_J).toBe(state.workBy_J);
  });

  it('拒绝非正、非有限输入及不可表示的状态/功', () => {
    for (const invalid of [0, -1, Number.NaN, Number.POSITIVE_INFINITY]) {
      expect(() => isothermalState(invalid, 300, 10)).toThrow(RangeError);
      expect(() => isothermalState(0.5, invalid, 10)).toThrow(RangeError);
      expect(() => isothermalState(0.5, 300, invalid)).toThrow(RangeError);
    }
    expect(() => isothermalState(Number.MIN_VALUE, Number.MIN_VALUE, 1)).toThrow(RangeError);
    expect(() => isothermalState(Number.MAX_VALUE, Number.MAX_VALUE, 1)).toThrow(RangeError);
    expect(() => idealGasIsothermalProcess(Number.MAX_VALUE, Number.MAX_VALUE, 10, 20, 1)).toThrow(RangeError);
  });
});
