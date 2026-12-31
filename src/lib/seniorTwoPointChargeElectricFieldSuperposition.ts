import { COULOMB_CONSTANT_N_M2_PER_C2 } from './seniorCoulombsLaw';

export type ElectricFieldDirection1D = -1 | 0 | 1;

export type SeniorTwoPointChargeElectricFieldSuperpositionState = {
  charge1C: number;
  charge2C: number;
  distance1M: number;
  distance2M: number;
  field1X_NPerC: number;
  field2X_NPerC: number;
  netFieldX_NPerC: number;
  netFieldMagnitudeNPerC: number;
  netFieldDirection: ElectricFieldDirection1D;
};

/**
 * Electric field between two stationary point charges in vacuum.
 * q1 is left of P, q2 is right of P, and +x points from q1 toward q2.
 */
export function seniorTwoPointChargeElectricFieldSuperpositionState(
  charge1MicroC: number,
  charge2MicroC: number,
  distance1Cm: number,
  distance2Cm: number,
): SeniorTwoPointChargeElectricFieldSuperpositionState {
  if (![charge1MicroC, charge2MicroC, distance1Cm, distance2Cm].every(Number.isFinite)
    || distance1Cm <= 0 || distance2Cm <= 0) {
    throw new RangeError('charges must be finite and both field-point distances must be positive and finite');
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

  const distance1SquaredM2 = distance1M ** 2;
  const distance2SquaredM2 = distance2M ** 2;
  if (![distance1SquaredM2, distance2SquaredM2].every(Number.isFinite)
    || distance1SquaredM2 <= 0 || distance2SquaredM2 <= 0) {
    throw new RangeError('squared field-point distance is outside the finite numeric range');
  }

  // q1 is left of P, so its signed contribution is +kq1/r1² along +x.
  const field1RawNPerC = COULOMB_CONSTANT_N_M2_PER_C2 * charge1C / distance1SquaredM2;
  // q2 is right of P, so its signed contribution is -kq2/r2² along +x.
  const field2RawNPerC = -COULOMB_CONSTANT_N_M2_PER_C2 * charge2C / distance2SquaredM2;
  const field1X_NPerC = field1RawNPerC === 0 ? 0 : field1RawNPerC;
  const field2X_NPerC = field2RawNPerC === 0 ? 0 : field2RawNPerC;
  const netFieldX_NPerC = field1X_NPerC + field2X_NPerC;
  const netFieldMagnitudeNPerC = Math.abs(netFieldX_NPerC);
  if (![field1X_NPerC, field2X_NPerC, netFieldX_NPerC, netFieldMagnitudeNPerC].every(Number.isFinite)) {
    throw new RangeError('electric-field result is outside the finite numeric range');
  }
  if ((charge1MicroC !== 0 && field1X_NPerC === 0) || (charge2MicroC !== 0 && field2X_NPerC === 0)) {
    throw new RangeError('nonzero individual electric-field contribution underflows the finite numeric range');
  }

  const netFieldDirection: ElectricFieldDirection1D = netFieldX_NPerC > 0
    ? 1
    : netFieldX_NPerC < 0 ? -1 : 0;

  return {
    charge1C,
    charge2C,
    distance1M,
    distance2M,
    field1X_NPerC,
    field2X_NPerC,
    netFieldX_NPerC,
    netFieldMagnitudeNPerC,
    netFieldDirection,
  };
}
