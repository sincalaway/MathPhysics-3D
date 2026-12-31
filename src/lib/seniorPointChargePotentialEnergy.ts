import { COULOMB_CONSTANT_N_M2_PER_C2 } from './seniorCoulombsLaw';

export type PointChargePotentialSign = 'positive' | 'negative' | 'zero';

export type SeniorPointChargePotentialEnergyState = {
  sourceChargeC: number;
  testChargeC: number;
  distanceM: number;
  potentialV: number;
  potentialEnergyJ: number;
  potentialSign: PointChargePotentialSign;
  energySign: PointChargePotentialSign;
};

/** Potential and pair interaction energy for one point source and one test charge in vacuum, r > 0. */
export function seniorPointChargePotentialEnergyState(
  sourceChargeMicroC: number,
  testChargeMicroC: number,
  distanceCm: number,
): SeniorPointChargePotentialEnergyState {
  if (!Number.isFinite(sourceChargeMicroC) || !Number.isFinite(testChargeMicroC)
    || !Number.isFinite(distanceCm) || distanceCm <= 0) {
    throw new RangeError('charges must be finite and separation must be positive and finite');
  }

  const sourceChargeC = sourceChargeMicroC * 1e-6;
  const testChargeC = testChargeMicroC * 1e-6;
  const distanceM = distanceCm / 100;
  if ((sourceChargeMicroC !== 0 && sourceChargeC === 0)
    || (testChargeMicroC !== 0 && testChargeC === 0)
    || ![sourceChargeC, testChargeC, distanceM].every(Number.isFinite)
    || distanceM <= 0) {
    throw new RangeError('charge or distance cannot be represented as a finite SI value');
  }

  const potentialV = sourceChargeC === 0
    ? 0
    : (sourceChargeC / distanceM) * COULOMB_CONSTANT_N_M2_PER_C2;
  if (!Number.isFinite(potentialV) || (sourceChargeC !== 0 && potentialV === 0)) {
    throw new RangeError('electric-potential result is outside the finite numeric range');
  }

  const potentialEnergyJ = sourceChargeC === 0 || testChargeC === 0
    ? 0
    : testChargeC * potentialV;
  if (!Number.isFinite(potentialEnergyJ)
    || (sourceChargeC !== 0 && testChargeC !== 0 && potentialEnergyJ === 0)) {
    throw new RangeError('potential-energy result is outside the finite numeric range');
  }

  const signOf = (value: number): PointChargePotentialSign => value > 0
    ? 'positive'
    : value < 0 ? 'negative' : 'zero';

  return {
    sourceChargeC,
    testChargeC,
    distanceM,
    potentialV,
    potentialEnergyJ,
    potentialSign: signOf(potentialV),
    energySign: signOf(potentialEnergyJ),
  };
}
