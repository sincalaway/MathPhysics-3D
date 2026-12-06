import { describe, expect, it } from 'vitest';
import { workEnergyTheoremState } from './physics';

describe('workEnergyTheoremState stopping boundary', () => {
  it('途中按请求位移计算功和动能', () => {
    const state = workEnergyTheoremState(2, 2, -10, 4, 0.05);
    expect(state.requestedDisplacement).toBe(0.2);
    expect(state.displacement).toBe(0.2);
    expect(state.work).toBe(-2);
    expect(state.kineticEnergy).toBe(2);
    expect(state.stopped).toBe(false);
  });

  it('恰好停止时停在 0.4 m，功为 -4 J', () => {
    const state = workEnergyTheoremState(2, 2, -10, 4, 0.1);
    expect(state.displacement).toBeCloseTo(0.4);
    expect(state.work).toBeCloseTo(-4);
    expect(state.kineticEnergy).toBeCloseTo(0);
    expect(state.finalKineticEnergy).toBeCloseTo(0);
    expect(state.speed).toBe(0);
    expect(state.stopped).toBe(true);
  });

  it('越过停止位置不延拓位移、功或反向运动', () => {
    const state = workEnergyTheoremState(2, 2, -10, 4, 1);
    expect(state.requestedDisplacement).toBe(4);
    expect(state.displacement).toBeCloseTo(0.4);
    expect(state.work).toBeCloseTo(-4);
    expect(state.kineticEnergy).toBe(0);
    expect(state.speed).toBe(0);
    expect(state.finalKineticEnergy).toBe(0);
  });

  it('负力且初速为零立即停在零位移且零功', () => {
    const state = workEnergyTheoremState(2, 0, -10, 4, 1);
    expect(state.displacement).toBe(0);
    expect(state.work).toBe(0);
    expect(state.initialKineticEnergy).toBe(0);
    expect(state.kineticEnergy).toBe(0);
    expect(state.stopped).toBe(true);
  });

  it('任意进度保持 W=K-Ki 且动能非负', () => {
    for (const force of [-10, -1, 0, 6]) {
      for (const progress of [0, 0.2, 0.5, 1]) {
        const state = workEnergyTheoremState(2, 2, force, 4, progress);
        expect(state.work).toBeCloseTo(state.kineticEnergy - state.initialKineticEnergy);
        expect(state.kineticEnergy).toBeGreaterThanOrEqual(0);
      }
    }
  });
});
