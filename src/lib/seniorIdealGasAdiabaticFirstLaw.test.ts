import { describe, expect, it } from 'vitest';
import {
  DEFAULT_AMOUNT_MOL,
  DEFAULT_FINAL_VOLUME_L,
  DEFAULT_INITIAL_TEMPERATURE_K,
  DEFAULT_INITIAL_VOLUME_L,
  GAS_CONSTANT_J_PER_MOL_K,
  MONATOMIC_GAMMA,
  adiabaticState,
  idealGasAdiabaticProcess,
} from './seniorIdealGasAdiabaticFirstLaw';

describe('单原子理想气体准静态可逆绝热过程模型', () => {
  it('默认膨胀满足 pV=nRT、TV^(γ−1)=常量、Q=0 与第一定律', () => {
    const state = idealGasAdiabaticProcess(
      DEFAULT_AMOUNT_MOL,
      DEFAULT_INITIAL_TEMPERATURE_K,
      DEFAULT_INITIAL_VOLUME_L,
      DEFAULT_FINAL_VOLUME_L,
      1,
    );
    expect(MONATOMIC_GAMMA).toBeCloseTo(5 / 3, 14);
    expect(state.initial.pressurePa).toBeCloseTo(249433.87854, 6);
    expect(state.final.temperatureK).toBeCloseTo(457.885697021333, 10);
    expect(state.final.pressurePa).toBeCloseTo(126902.4503733582, 6);
    expect(state.initial.pressurePa * state.initial.volumeM3).toBeCloseTo(
      DEFAULT_AMOUNT_MOL * GAS_CONSTANT_J_PER_MOL_K * state.initial.temperatureK,
      9,
    );
    expect(state.final.pressurePa * state.final.volumeM3).toBeCloseTo(
      DEFAULT_AMOUNT_MOL * GAS_CONSTANT_J_PER_MOL_K * state.final.temperatureK,
      9,
    );
    expect(state.initial.temperatureK * state.initial.volumeL ** (2 / 3)).toBeCloseTo(
      state.final.temperatureK * state.final.volumeL ** (2 / 3),
      8,
    );
    expect(state.workBy_J).toBeCloseTo(886.203044699441, 8);
    expect(state.deltaU_J).toBeCloseTo(-886.203044699441, 8);
    expect(state.workBy_J).toBe(-state.deltaU_J);
    expect(state.heat_J).toBe(0);
    expect(state.workBy_J).toBeGreaterThan(0);
  });

  it('压缩时气体升温，系统对外功为负且内能增加', () => {
    const state = idealGasAdiabaticProcess(0.5, 300, 15, 10, 1);
    expect(state.final.temperatureK).toBeGreaterThan(state.initial.temperatureK);
    expect(state.final.pressurePa).toBeGreaterThan(state.initial.pressurePa);
    expect(state.deltaVolumeM3).toBeLessThan(0);
    expect(state.workBy_J).toBeLessThan(0);
    expect(state.deltaU_J).toBeGreaterThan(0);
    expect(state.workBy_J).toBe(-state.deltaU_J);
    expect(state.heat_J).toBe(0);
  });

  it('相同初末体积时状态不变，边界功和内能变化严格为零', () => {
    const state = idealGasAdiabaticProcess(0.5, 300, 10, 10, 1);
    expect(state.initial.pressurePa).toBe(state.final.pressurePa);
    expect(state.initial.temperatureK).toBe(state.final.temperatureK);
    expect(state.deltaVolumeM3).toBe(0);
    expect(state.workBy_J).toBe(0);
    expect(state.currentWorkBy_J).toBe(0);
    expect(state.deltaU_J).toBe(0);
    expect(state.currentDeltaU_J).toBe(0);
    expect(state.heat_J).toBe(0);
  });

  it('路径进度线性定位体积，但温度与累计功按绝热关系非线性变化', () => {
    const start = idealGasAdiabaticProcess(0.5, 600, 10, 15, 0);
    const middle = idealGasAdiabaticProcess(0.5, 600, 10, 15, 0.5);
    const end = idealGasAdiabaticProcess(0.5, 600, 10, 15, 1);
    expect(start.current.volumeL).toBe(10);
    expect(start.current.temperatureK).toBe(600);
    expect(start.currentWorkBy_J).toBe(0);
    expect(middle.current.volumeL).toBe(12.5);
    expect(middle.current.temperatureK).toBeCloseTo(517.064325607652, 10);
    expect(middle.currentWorkBy_J).toBeCloseTo(517.174173325347, 8);
    expect(middle.currentWorkBy_J).not.toBeCloseTo(end.workBy_J / 2, 3);
    expect(middle.currentDeltaU_J).toBe(-middle.currentWorkBy_J);
    expect(middle.currentHeat_J).toBe(0);
    expect(end.current.volumeL).toBe(15);
    expect(end.currentWorkBy_J).toBe(end.workBy_J);
  });

  it('将有限进度钳位到端点并拒绝非有限进度', () => {
    expect(idealGasAdiabaticProcess(0.5, 300, 10, 15, -1).current.volumeL).toBe(10);
    expect(idealGasAdiabaticProcess(0.5, 300, 10, 15, 2).current.volumeL).toBe(15);
    expect(() => idealGasAdiabaticProcess(0.5, 300, 10, 15, Number.NaN)).toThrow(RangeError);
    expect(() => idealGasAdiabaticProcess(0.5, 300, 10, 15, Number.POSITIVE_INFINITY)).toThrow(RangeError);
  });

  it('近等体积路径使用稳定的 log1p 相对差', () => {
    const initial = 10;
    const final = initial * (1 + Number.EPSILON);
    const state = idealGasAdiabaticProcess(0.5, 300, initial, final, 1);
    expect(final).toBeGreaterThan(initial);
    expect(state.final.temperatureK).toBeLessThan(state.initial.temperatureK);
    expect(Number.isFinite(state.workBy_J)).toBe(true);
    expect(state.workBy_J).toBeGreaterThan(0);
  });

  it('拒绝非正、非有限输入及不可表示的状态或能量', () => {
    for (const invalid of [0, -1, Number.NaN, Number.POSITIVE_INFINITY]) {
      expect(() => adiabaticState(invalid, 300, 10)).toThrow(RangeError);
      expect(() => adiabaticState(0.5, invalid, 10)).toThrow(RangeError);
      expect(() => adiabaticState(0.5, 300, invalid)).toThrow(RangeError);
    }
    expect(() => adiabaticState(Number.MIN_VALUE, Number.MIN_VALUE, 1)).toThrow(RangeError);
    expect(() => adiabaticState(Number.MAX_VALUE, Number.MAX_VALUE, 1)).toThrow(RangeError);
    expect(() => idealGasAdiabaticProcess(Number.MAX_VALUE, Number.MAX_VALUE, 10, 20, 1)).toThrow(RangeError);
  });
});
