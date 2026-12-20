import { describe, expect, it } from 'vitest';
import { integrateMaxwellBoltzmannDensity, maxwellBoltzmannSpeedDensity, maxwellBoltzmannState } from './seniorMaxwellBoltzmannSpeedDistribution';

describe('Maxwell–Boltzmann 分子速率分布计算', () => {
  const input = { temperatureK: 300, molarMassKgPerMol: 0.028 };
  it('返回默认氮气近似的三种特征速率', () => {
    const state = maxwellBoltzmannState(input);
    expect(state.mostProbableSpeedMPerS).toBeCloseTo(422.098396, 5);
    expect(state.meanSpeedMPerS).toBeCloseTo(476.287037, 5);
    expect(state.rmsSpeedMPerS).toBeCloseTo(516.962846, 5);
    expect(state.densityUnit).toBe('s/m');
    expect(state.mostProbableSpeedMPerS).toBeLessThan(state.meanSpeedMPerS);
    expect(state.meanSpeedMPerS).toBeLessThan(state.rmsSpeedMPerS);
  });
  it('连续密度从零开始且在足够宽的窗口上归一为一', () => {
    expect(maxwellBoltzmannSpeedDensity(0, input)).toBe(0);
    expect(maxwellBoltzmannSpeedDensity(500, input)).toBeGreaterThan(0);
    expect(integrateMaxwellBoltzmannDensity(input, 2500)).toBeCloseTo(1, 5);
  });
  it('温度升高使特征速率按平方根增加，摩尔质量增大使其降低', () => {
    const hot = maxwellBoltzmannState({ ...input, temperatureK: 600 });
    const heavy = maxwellBoltzmannState({ ...input, molarMassKgPerMol: 0.112 });
    expect(hot.rmsSpeedMPerS / maxwellBoltzmannState(input).rmsSpeedMPerS).toBeCloseTo(Math.sqrt(2), 8);
    expect(heavy.rmsSpeedMPerS / maxwellBoltzmannState(input).rmsSpeedMPerS).toBeCloseTo(0.5, 8);
  });
  it('避免有限极端输入的中间平方溢出，并匹配高精度密度参考值', () => {
    const extreme = { temperatureK: 1e120, molarMassKgPerMol: 1e-200 };
    const density = maxwellBoltzmannSpeedDensity(1e160, extreme);
    expect(density / 3.133805033839643e-162).toBeCloseTo(1, 12);
    expect(maxwellBoltzmannState(extreme).rmsSpeedMPerS / 4.99433557687704e160).toBeCloseTo(1, 12);
  });
  it.each([
    [{ temperatureK: 200, molarMassKgPerMol: 0.002 }],
    [{ temperatureK: 200, molarMassKgPerMol: 0.2 }],
    [{ temperatureK: 1000, molarMassKgPerMol: 0.002 }],
    [{ temperatureK: 1000, molarMassKgPerMol: 0.2 }],
  ])('四角参数仍归一且峰值为正并保持三种速率顺序 %j', (corner) => {
    const state = maxwellBoltzmannState(corner);
    expect(integrateMaxwellBoltzmannDensity(corner, state.rmsSpeedMPerS * 5, 4000)).toBeCloseTo(1, 4);
    expect(maxwellBoltzmannSpeedDensity(state.mostProbableSpeedMPerS, corner)).toBeGreaterThan(0);
    expect(state.mostProbableSpeedMPerS).toBeLessThan(state.meanSpeedMPerS);
    expect(state.meanSpeedMPerS).toBeLessThan(state.rmsSpeedMPerS);
  });
  it('对极端但可表示输入保持有限或明确拒绝，不产生 NaN/Infinity', () => {
    const extreme = { temperatureK: Number.MIN_VALUE, molarMassKgPerMol: Number.MAX_VALUE };
    const state = maxwellBoltzmannState(extreme);
    expect(state.mostProbableSpeedMPerS).toBeGreaterThan(0);
    expect(state.meanSpeedMPerS).toBeGreaterThan(state.mostProbableSpeedMPerS);
    expect(state.rmsSpeedMPerS).toBeGreaterThan(state.meanSpeedMPerS);
    expect(maxwellBoltzmannSpeedDensity(Number.MAX_VALUE, { temperatureK: Number.MAX_VALUE, molarMassKgPerMol: Number.MIN_VALUE })).toBe(0);
    expect(maxwellBoltzmannSpeedDensity(1, { temperatureK: Number.MIN_VALUE, molarMassKgPerMol: Number.MAX_VALUE })).toBe(0);
  });
  it.each([
    { temperatureK: Number.NaN, molarMassKgPerMol: 0.028 },
    { temperatureK: Number.POSITIVE_INFINITY, molarMassKgPerMol: 0.028 },
    { temperatureK: 300, molarMassKgPerMol: Number.NaN },
    { temperatureK: 300, molarMassKgPerMol: Number.NEGATIVE_INFINITY },
  ])('拒绝 NaN 和 Infinity 参数 %j', (invalid) => {
    expect(() => maxwellBoltzmannState(invalid)).toThrow(RangeError);
    expect(() => maxwellBoltzmannSpeedDensity(100, invalid)).toThrow(RangeError);
  });
  it.each([
    [{ temperatureK: 0, molarMassKgPerMol: 0.028 }],
    [{ temperatureK: -1, molarMassKgPerMol: 0.028 }],
    [{ temperatureK: Number.NaN, molarMassKgPerMol: 0.028 }],
    [{ temperatureK: 300, molarMassKgPerMol: 0 }],
    [{ temperatureK: 300, molarMassKgPerMol: -0.028 }],
    [{ temperatureK: 300, molarMassKgPerMol: Number.POSITIVE_INFINITY }],
  ])('拒绝无效边界 %j', (invalid) => {
    expect(() => maxwellBoltzmannState(invalid)).toThrow(RangeError);
    expect(() => maxwellBoltzmannSpeedDensity(100, invalid)).toThrow(RangeError);
  });
  it('拒绝负速率和错误积分上限', () => {
    expect(() => maxwellBoltzmannSpeedDensity(-1, input)).toThrow(RangeError);
    expect(() => integrateMaxwellBoltzmannDensity(input, 0)).toThrow(RangeError);
    expect(() => integrateMaxwellBoltzmannDensity(input, 1000, 3)).toThrow(RangeError);
  });
});
