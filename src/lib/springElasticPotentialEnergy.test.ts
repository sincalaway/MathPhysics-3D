import { describe, expect, it } from 'vitest';
import { springElasticPotentialEnergyState } from './springElasticPotentialEnergy';

describe('springElasticPotentialEnergyState', () => {
  it('calculates elastic potential energy and distinguishes the two work signs', () => {
    const state = springElasticPotentialEnergyState(40, 0.05);
    expect(state.springConstantNPerM).toBe(40);
    expect(state.displacementM).toBe(0.05);
    expect(state.elasticPotentialEnergyJ).toBeCloseTo(0.05);
    expect(state.quasistaticExternalWorkJ).toBeCloseTo(0.05);
    expect(state.springWorkJ).toBeCloseTo(-0.05);
  });

  it('assigns equal positive potential energy to equal compression and extension', () => {
    const extension = springElasticPotentialEnergyState(50, 0.04);
    const compression = springElasticPotentialEnergyState(50, -0.04);
    expect(extension.elasticPotentialEnergyJ).toBeCloseTo(0.04);
    expect(compression.elasticPotentialEnergyJ).toBeCloseTo(0.04);
    expect(compression.springWorkJ).toBeCloseTo(-0.04);
  });

  it('sets the undeformed position as the zero-energy reference without negative zero', () => {
    const state = springElasticPotentialEnergyState(40, 0);
    expect(state.elasticPotentialEnergyJ).toBe(0);
    expect(state.quasistaticExternalWorkJ).toBe(0);
    expect(state.springWorkJ).toBe(0);
    expect(Object.is(state.springWorkJ, -0)).toBe(false);
  });

  it('scales linearly with k and quadratically with the deformation magnitude', () => {
    const baseline = springElasticPotentialEnergyState(40, 0.05).elasticPotentialEnergyJ;
    expect(springElasticPotentialEnergyState(80, 0.05).elasticPotentialEnergyJ).toBeCloseTo(2 * baseline);
    expect(springElasticPotentialEnergyState(40, 0.1).elasticPotentialEnergyJ).toBeCloseTo(4 * baseline);
  });

  it.each([0, -1, Number.NaN, Number.POSITIVE_INFINITY])(
    'rejects invalid spring constants: %s',
    (springConstant) => expect(() => springElasticPotentialEnergyState(springConstant, 0.05)).toThrow(RangeError),
  );

  it.each([Number.NaN, Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY])(
    'rejects invalid deformations: %s',
    (displacement) => expect(() => springElasticPotentialEnergyState(40, displacement)).toThrow(RangeError),
  );

  it('rejects an energy result that overflows', () => {
    expect(() => springElasticPotentialEnergyState(Number.MAX_VALUE, 2)).toThrow(RangeError);
  });
});
