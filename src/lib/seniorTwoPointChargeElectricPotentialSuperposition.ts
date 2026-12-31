import { COULOMB_CONSTANT_N_M2_PER_C2 } from './seniorCoulombsLaw';

export type SeniorTwoPointChargeElectricPotentialSuperpositionState = {
  charge1C: number;
  charge2C: number;
  distance1M: number;
  distance2M: number;
  potential1V: number;
  potential2V: number;
  totalPotentialV: number;
};

/**
 * Scalar electric potential between two stationary point charges in vacuum.
 * q1 is left of P, q2 is right of P, and both signed contributions add algebraically.
 */
export function seniorTwoPointChargeElectricPotentialSuperpositionState(
  charge1MicroC: number,
  charge2MicroC: number,
  distance1Cm: number,
  distance2Cm: number,
): SeniorTwoPointChargeElectricPotentialSuperpositionState {
  if (![charge1MicroC, charge2MicroC, distance1Cm, distance2Cm].every(Number.isFinite)
    || distance1Cm <= 0 || distance2Cm <= 0) {
    throw new RangeError('charges must be finite and both observation-point distances must be positive and finite');
  }

  const charge1C = charge1MicroC * 1e-6;
  const charge2C = charge2MicroC * 1e-6;
  const distance1M = distance1Cm / 100;
  const distance2M = distance2Cm / 100;
  if ((charge1MicroC !== 0 && charge1C === 0) || (charge2MicroC !== 0 && charge2C === 0)) {
    throw new RangeError('nonzero source charge underflows the finite SI range');
  }
  if (![charge1C, charge2C, distance1M, distance2M].every(Number.isFinite)
    || distance1M <= 0 || distance2M <= 0) {
    throw new RangeError('charge or distance cannot be represented as a finite SI value');
  }

  const potential1RawV = COULOMB_CONSTANT_N_M2_PER_C2 * charge1C / distance1M;
  const potential2RawV = COULOMB_CONSTANT_N_M2_PER_C2 * charge2C / distance2M;
  const potential1V = potential1RawV === 0 ? 0 : potential1RawV;
  const potential2V = potential2RawV === 0 ? 0 : potential2RawV;
  const totalPotentialV = potential1V + potential2V;
  if (![potential1V, potential2V, totalPotentialV].every(Number.isFinite)) {
    throw new RangeError('electric-potential result is outside the finite numeric range');
  }
  if ((charge1MicroC !== 0 && potential1V === 0) || (charge2MicroC !== 0 && potential2V === 0)) {
    throw new RangeError('nonzero individual electric-potential contribution underflows the finite numeric range');
  }

  return {
    charge1C,
    charge2C,
    distance1M,
    distance2M,
    potential1V,
    potential2V,
    totalPotentialV,
  };
}
