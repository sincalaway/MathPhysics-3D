import { describe, expect, it } from 'vitest';
import {
  ICE_LATENT_HEAT_OF_FUSION_J_PER_KG,
  latentHeatOfFusionState,
} from './latentHeatOfFusion';

describe('latentHeatOfFusionState', () => {
  it('computes a default 0.5 kg ice sample at zero, half, and complete melting', () => {
    const zero = latentHeatOfFusionState(0.5, 0);
    expect(zero).toEqual({
      initialMassKg: 0.5,
      fraction: 0,
      meltedMassKg: 0,
      remainingIceMassKg: 0.5,
      latentHeatJPerKg: ICE_LATENT_HEAT_OF_FUSION_J_PER_KG,
      absorbedHeatJ: 0,
      completeHeatJ: 167000,
    });

    const half = latentHeatOfFusionState(0.5, 0.5);
    expect(half.meltedMassKg).toBe(0.25);
    expect(half.remainingIceMassKg).toBe(0.25);
    expect(half.absorbedHeatJ).toBe(83500);
    expect(half.completeHeatJ).toBe(167000);

    const complete = latentHeatOfFusionState(0.5, 1);
    expect(complete.meltedMassKg).toBe(0.5);
    expect(complete.remainingIceMassKg).toBe(0);
    expect(complete.absorbedHeatJ).toBe(167000);
  });

  it('preserves mass and scales absorbed heat with the melted fraction', () => {
    for (const fraction of [0, 0.2, 0.5, 0.8, 1]) {
      const state = latentHeatOfFusionState(0.5, fraction);
      expect(state.meltedMassKg + state.remainingIceMassKg).toBe(0.5);
      expect(state.absorbedHeatJ).toBe(
        fraction * state.initialMassKg * ICE_LATENT_HEAT_OF_FUSION_J_PER_KG,
      );
      expect(state.completeHeatJ).toBe(
        state.initialMassKg * ICE_LATENT_HEAT_OF_FUSION_J_PER_KG,
      );
    }
  });

  it('accepts positive finite masses and the inclusive fraction boundaries', () => {
    expect(latentHeatOfFusionState(Number.MIN_VALUE, 0).remainingIceMassKg).toBe(
      Number.MIN_VALUE,
    );
    expect(latentHeatOfFusionState(2, 1).remainingIceMassKg).toBe(0);
  });

  it.each([
    [0, 0.5],
    [-1, 0.5],
    [Number.NaN, 0.5],
    [Number.POSITIVE_INFINITY, 0.5],
    [0.5, -Number.MIN_VALUE],
    [0.5, 1 + Number.EPSILON],
    [0.5, Number.NaN],
    [0.5, Number.POSITIVE_INFINITY],
  ])('rejects invalid mass or fraction: %s, %s', (mass, fraction) => {
    expect(() => latentHeatOfFusionState(mass, fraction)).toThrow(RangeError);
  });

  it('rejects intermediate or output overflow', () => {
    expect(() => latentHeatOfFusionState(Number.MAX_VALUE, 0)).toThrow(
      /超出有限数值范围/,
    );
    expect(() => latentHeatOfFusionState(Number.MAX_VALUE, 1)).toThrow(
      /超出有限数值范围/,
    );
  });
});
