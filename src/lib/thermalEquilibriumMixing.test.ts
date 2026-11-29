import { describe, expect, it } from 'vitest';
import { thermalEquilibriumMixingState, WATER_SPECIFIC_HEAT_J_PER_KG_C } from './thermalEquilibriumMixing';

describe('thermalEquilibriumMixingState', () => {
  it('computes the default equilibrium temperature and balanced heat transfer', () => {
    expect(thermalEquilibriumMixingState(0.2, 0.4, 80, 20)).toEqual({
      hotMassKg: 0.2,
      coldMassKg: 0.4,
      hotTemperatureC: 80,
      coldTemperatureC: 20,
      specificHeatJPerKgC: WATER_SPECIFIC_HEAT_J_PER_KG_C,
      totalMassKg: 0.6000000000000001,
      finalTemperatureC: 40,
      heatLostJ: 33472,
      heatGainedJ: 33472,
    });
  });

  it('uses the mass-weighted average, which is the midpoint for equal masses', () => {
    expect(thermalEquilibriumMixingState(0.3, 0.3, 70, 30).finalTemperatureC).toBe(50);
    expect(thermalEquilibriumMixingState(0.4, 0.2, 80, 20).finalTemperatureC).toBe(60);
  });

  it('keeps the final temperature between both initial temperatures', () => {
    const state = thermalEquilibriumMixingState(0.7, 0.2, 90, 10);
    expect(state.finalTemperatureC).toBeGreaterThan(10);
    expect(state.finalTemperatureC).toBeLessThan(90);
  });

  it('is unchanged in final temperature when both masses are scaled together', () => {
    const baseline = thermalEquilibriumMixingState(0.2, 0.4, 80, 20);
    const doubled = thermalEquilibriumMixingState(0.4, 0.8, 80, 20);
    expect(doubled.finalTemperatureC).toBe(baseline.finalTemperatureC);
    expect(doubled.heatLostJ).toBe(baseline.heatLostJ * 2);
    expect(doubled.heatGainedJ).toBe(baseline.heatGainedJ * 2);
  });

  it('cancels a shared specific heat from the equilibrium temperature but scales transferred energy', () => {
    const baseline = thermalEquilibriumMixingState(0.2, 0.4, 80, 20, 4184);
    const doubledSpecificHeat = thermalEquilibriumMixingState(0.2, 0.4, 80, 20, 8368);
    expect(doubledSpecificHeat.finalTemperatureC).toBe(baseline.finalTemperatureC);
    expect(doubledSpecificHeat.heatLostJ).toBe(baseline.heatLostJ * 2);
    expect(doubledSpecificHeat.heatGainedJ).toBe(baseline.heatGainedJ * 2);
  });

  it.each([
    [0, 0.4, 80, 20, 4184],
    [-0.2, 0.4, 80, 20, 4184],
    [0.2, 0, 80, 20, 4184],
    [0.2, -0.4, 80, 20, 4184],
    [0.2, 0.4, 80, 20, 0],
    [0.2, 0.4, 80, 20, -1],
    [0.2, 0.4, 100, 20, 4184],
    [0.2, 0.4, 80, 0, 4184],
    [0.2, 0.4, 20, 20, 4184],
    [0.2, 0.4, 10, 20, 4184],
    [Number.NaN, 0.4, 80, 20, 4184],
    [0.2, Number.POSITIVE_INFINITY, 80, 20, 4184],
    [0.2, 0.4, Number.NaN, 20, 4184],
    [0.2, 0.4, 80, Number.NaN, 4184],
    [0.2, 0.4, 80, 20, Number.POSITIVE_INFINITY],
  ])('rejects invalid inputs %s, %s, %s, %s, %s', (...args) => {
    expect(() => thermalEquilibriumMixingState(...args)).toThrow(RangeError);
  });

  it('rejects total-mass and heat-transfer overflow', () => {
    expect(() => thermalEquilibriumMixingState(1e308, 1e308, 80, 20)).toThrow(/总质量超出有限数值范围/);
    expect(() => thermalEquilibriumMixingState(1e200, 1e200, 80, 20, 1e200)).toThrow(/热平衡计算结果超出有限数值范围/);
  });
});
