import { COULOMB_CONSTANT_N_M2_PER_C2 } from './seniorCoulombsLaw';

export type PointChargeFieldDirection = 'outward' | 'inward' | 'undefined';
export type PointChargeRadialDirection = -1 | 0 | 1;

export type SeniorPointChargeElectricFieldState = {
  sourceChargeC: number;
  distanceM: number;
  fieldMagnitudeNPerC: number;
  radialFieldComponentNPerC: number;
  direction: PointChargeFieldDirection;
  radialDirection: PointChargeRadialDirection;
};

/** Electric field of one stationary point charge in vacuum at a field point r > 0. */
export function seniorPointChargeElectricFieldState(
  chargeMicroC: number,
  distanceCm: number,
): SeniorPointChargeElectricFieldState {
  if (!Number.isFinite(chargeMicroC) || !Number.isFinite(distanceCm) || distanceCm <= 0) {
    throw new RangeError('source charge must be finite and field-point distance must be positive and finite');
  }

  const sourceChargeC = chargeMicroC * 1e-6;
  const distanceM = distanceCm / 100;
  if (chargeMicroC !== 0 && sourceChargeC === 0) {
    throw new RangeError('nonzero source charge underflows the finite SI range');
  }
  if (!Number.isFinite(sourceChargeC) || !Number.isFinite(distanceM) || distanceM <= 0) {
    throw new RangeError('charge or distance cannot be represented as a finite SI value');
  }

  const distanceSquaredM2 = distanceM ** 2;
  if (!Number.isFinite(distanceSquaredM2) || distanceSquaredM2 <= 0) {
    throw new RangeError('squared field-point distance is outside the finite numeric range');
  }

  const radialFieldComponentNPerC = COULOMB_CONSTANT_N_M2_PER_C2 * sourceChargeC / distanceSquaredM2;
  const fieldMagnitudeNPerC = Math.abs(radialFieldComponentNPerC);
  if (!Number.isFinite(radialFieldComponentNPerC) || !Number.isFinite(fieldMagnitudeNPerC)) {
    throw new RangeError('electric-field result is outside the finite numeric range');
  }
  if (chargeMicroC !== 0 && radialFieldComponentNPerC === 0) {
    throw new RangeError('nonzero electric-field result underflows the finite numeric range');
  }

  const direction: PointChargeFieldDirection = chargeMicroC > 0
    ? 'outward'
    : chargeMicroC < 0 ? 'inward' : 'undefined';
  const radialDirection: PointChargeRadialDirection = chargeMicroC > 0
    ? 1
    : chargeMicroC < 0 ? -1 : 0;

  return {
    sourceChargeC,
    distanceM,
    fieldMagnitudeNPerC,
    radialFieldComponentNPerC,
    direction,
    radialDirection,
  };
}
