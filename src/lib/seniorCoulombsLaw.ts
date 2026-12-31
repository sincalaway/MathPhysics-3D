export const COULOMB_CONSTANT_N_M2_PER_C2 = 8.9875517923e9;

export type CoulombInteraction = 'neutral' | 'attractive' | 'repulsive';
export type ForceDirection = -1 | 0 | 1;

export type SeniorCoulombsLawState = {
  charge1C: number;
  charge2C: number;
  separationM: number;
  forceMagnitudeN: number;
  interaction: CoulombInteraction;
  forceOnCharge1Direction: ForceDirection;
  forceOnCharge2Direction: ForceDirection;
};

/** Vacuum Coulomb force for two point charges on a line, with charge 1 to the left of charge 2. */
export function seniorCoulombsLawState(
  charge1MicroC: number,
  charge2MicroC: number,
  separationCm: number,
): SeniorCoulombsLawState {
  if (!Number.isFinite(charge1MicroC) || !Number.isFinite(charge2MicroC)
    || !Number.isFinite(separationCm) || separationCm <= 0) {
    throw new RangeError('charges must be finite and separation must be positive and finite');
  }

  const charge1C = charge1MicroC * 1e-6;
  const charge2C = charge2MicroC * 1e-6;
  const separationM = separationCm / 100;
  if (![charge1C, charge2C, separationM].every(Number.isFinite) || separationM <= 0) {
    throw new RangeError('charge or separation cannot be represented as a finite SI value');
  }

  const chargeProductC2 = charge1C * charge2C;
  const forceMagnitudeN = COULOMB_CONSTANT_N_M2_PER_C2 * Math.abs(chargeProductC2) / (separationM ** 2);
  if (!Number.isFinite(chargeProductC2) || !Number.isFinite(forceMagnitudeN) || forceMagnitudeN < 0) {
    throw new RangeError('Coulomb-force result is outside the finite numeric range');
  }

  const interaction: CoulombInteraction = chargeProductC2 > 0
    ? 'repulsive'
    : chargeProductC2 < 0 ? 'attractive' : 'neutral';
  const forceOnCharge1Direction: ForceDirection = interaction === 'neutral' ? 0 : interaction === 'repulsive' ? -1 : 1;
  const forceOnCharge2Direction: ForceDirection = interaction === 'neutral' ? 0 : forceOnCharge1Direction === 1 ? -1 : 1;

  return {
    charge1C,
    charge2C,
    separationM,
    forceMagnitudeN,
    interaction,
    forceOnCharge1Direction,
    forceOnCharge2Direction,
  };
}
