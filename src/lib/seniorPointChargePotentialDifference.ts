import { COULOMB_CONSTANT_N_M2_PER_C2 } from './seniorCoulombsLaw';

export type PotentialDifferenceSign = 'positive' | 'negative' | 'zero';

export type SeniorPointChargePotentialDifferenceState = {
  sourceChargeC: number;
  distanceAM: number;
  distanceBM: number;
  potentialAV: number;
  potentialBV: number;
  deltaVAB: number;
  deltaSign: PotentialDifferenceSign;
};

/** Potential difference between two non-source points in vacuum, with V(∞)=0. */
export function seniorPointChargePotentialDifferenceState(
  sourceChargeMicroC: number,
  distanceACm: number,
  distanceBCm: number,
): SeniorPointChargePotentialDifferenceState {
  if (![sourceChargeMicroC, distanceACm, distanceBCm].every(Number.isFinite)
    || distanceACm <= 0 || distanceBCm <= 0) {
    throw new RangeError('source charge must be finite and both distances must be positive and finite');
  }

  const sourceChargeC = sourceChargeMicroC * 1e-6;
  const distanceAM = distanceACm / 100;
  const distanceBM = distanceBCm / 100;
  if ((sourceChargeMicroC !== 0 && sourceChargeC === 0)
    || ![sourceChargeC, distanceAM, distanceBM].every(Number.isFinite)
    || distanceAM <= 0 || distanceBM <= 0) {
    throw new RangeError('charge or distance cannot be represented as a finite SI value');
  }

  const potentialAV = sourceChargeC === 0 ? 0 : COULOMB_CONSTANT_N_M2_PER_C2 * sourceChargeC / distanceAM;
  const potentialBV = sourceChargeC === 0 ? 0 : COULOMB_CONSTANT_N_M2_PER_C2 * sourceChargeC / distanceBM;
  const deltaVAB = potentialBV - potentialAV;
  if (![potentialAV, potentialBV, deltaVAB].every(Number.isFinite)
    || (sourceChargeMicroC !== 0 && (potentialAV === 0 || potentialBV === 0))) {
    throw new RangeError('electric-potential result is outside the finite numeric range');
  }

  const signOf = (value: number): PotentialDifferenceSign => value > 0
    ? 'positive'
    : value < 0 ? 'negative' : 'zero';

  return { sourceChargeC, distanceAM, distanceBM, potentialAV, potentialBV, deltaVAB, deltaSign: signOf(deltaVAB) };
}
