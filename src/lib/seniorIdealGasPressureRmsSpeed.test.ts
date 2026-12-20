import { describe, expect, it } from 'vitest';
import {
  AVOGADRO_CONSTANT_PER_MOL,
  BOLTZMANN_CONSTANT_J_PER_K,
  KINETIC_GAS_AMOUNT_MOL,
  MOLAR_GAS_CONSTANT_J_PER_MOL_K,
  idealGasKineticState,
} from './seniorIdealGasPressureRmsSpeed';

const defaults = { temperatureK: 300, molarMassGPerMol: 28, volumeL: 10 };

describe('理想气体动理论与方均根速率模型', () => {
  it('把 g/mol 和 L 换为 SI 单位，并计算默认氮气近似算例', () => {
    const state = idealGasKineticState(defaults);
    expect(state.amountMol).toBe(KINETIC_GAS_AMOUNT_MOL);
    expect(state.molarMassKgPerMol).toBe(0.028);
    expect(state.volumeM3).toBe(0.01);
    expect(state.moleculeCount).toBeCloseTo(0.5 * AVOGADRO_CONSTANT_PER_MOL, 8);
    expect(state.rmsSpeedMPerS).toBeCloseTo(516.962846010161, 9);
    expect(state.massDensityKgPerM3).toBeCloseTo(1.4, 12);
    expect(state.pressureFromKineticTheoryKPa).toBeCloseTo(124.716939272299, 9);
    expect(state.pressureFromIdealGasLawKPa).toBeCloseTo(124.716939272299, 9);
    expect(state.meanTranslationalKineticEnergyJ).toBeCloseTo(6.2129205e-21, 33);
  });

  it('微观压强、宏观理想气体方程和单分子平均平动动能彼此一致', () => {
    const state = idealGasKineticState(defaults);
    const momentumFluxPressure = state.moleculeCount * state.molecularMassKg * state.rmsSpeedMPerS ** 2 / (3 * state.volumeM3);
    expect(state.pressureFromKineticTheoryPa).toBeCloseTo(momentumFluxPressure, 8);
    expect(state.pressureFromKineticTheoryPa).toBeCloseTo(state.pressureFromIdealGasLawPa, 8);
    expect(state.rmsSpeedMPerS).toBeCloseTo(state.rmsSpeedFromMolecularMassMPerS, 10);
    expect(state.meanTranslationalKineticEnergyFromSpeedJ).toBeCloseTo(state.meanTranslationalKineticEnergyJ, 32);
    expect(state.meanTranslationalKineticEnergyJ).toBeCloseTo(1.5 * BOLTZMANN_CONSTANT_J_PER_K * defaults.temperatureK, 32);
    expect(MOLAR_GAS_CONSTANT_J_PER_MOL_K).toBeCloseTo(8.31446261815324, 14);
  });

  it('温度加倍时 v_rms 乘 √2、平动动能与定容压强加倍', () => {
    const reference = idealGasKineticState(defaults);
    const hotter = idealGasKineticState({ ...defaults, temperatureK: 600 });
    expect(hotter.rmsSpeedMPerS / reference.rmsSpeedMPerS).toBeCloseTo(Math.sqrt(2), 12);
    expect(hotter.meanTranslationalKineticEnergyJ / reference.meanTranslationalKineticEnergyJ).toBeCloseTo(2, 12);
    expect(hotter.pressureFromKineticTheoryPa / reference.pressureFromKineticTheoryPa).toBeCloseTo(2, 12);
  });

  it('摩尔质量变为四倍时 v_rms 减半，定温定体积压强不变', () => {
    const reference = idealGasKineticState(defaults);
    const heavier = idealGasKineticState({ ...defaults, molarMassGPerMol: 112 });
    expect(heavier.rmsSpeedMPerS / reference.rmsSpeedMPerS).toBeCloseTo(0.5, 12);
    expect(heavier.massDensityKgPerM3 / reference.massDensityKgPerM3).toBeCloseTo(4, 12);
    expect(heavier.pressureFromKineticTheoryPa).toBeCloseTo(reference.pressureFromKineticTheoryPa, 8);
  });

  it('体积加倍时密度和压强减半，而速率不变', () => {
    const reference = idealGasKineticState(defaults);
    const larger = idealGasKineticState({ ...defaults, volumeL: 20 });
    expect(larger.massDensityKgPerM3 / reference.massDensityKgPerM3).toBeCloseTo(0.5, 12);
    expect(larger.pressureFromKineticTheoryPa / reference.pressureFromKineticTheoryPa).toBeCloseTo(0.5, 12);
    expect(larger.rmsSpeedMPerS).toBe(reference.rmsSpeedMPerS);
  });

  it('拒绝非正、非有限及导出结果溢出的参数', () => {
    const invalid: Array<[number, number, number, number?]> = [
      [0, 28, 10], [-1, 28, 10], [Number.NaN, 28, 10], [Number.POSITIVE_INFINITY, 28, 10],
      [300, 0, 10], [300, -1, 10], [300, Number.NaN, 10], [300, Number.POSITIVE_INFINITY, 10],
      [300, 28, 0], [300, 28, -1], [300, 28, Number.NaN], [300, 28, 10, 0], [300, 28, 10, -1],
    ];
    for (const [temperatureK, molarMassGPerMol, volumeL, amountMol] of invalid) {
      expect(() => idealGasKineticState({ temperatureK, molarMassGPerMol, volumeL, amountMol })).toThrow(RangeError);
    }
    expect(() => idealGasKineticState({ ...defaults, temperatureK: Number.MAX_VALUE })).toThrow(RangeError);
    expect(() => idealGasKineticState({ ...defaults, molarMassGPerMol: Number.MIN_VALUE })).toThrow(RangeError);
  });
});
