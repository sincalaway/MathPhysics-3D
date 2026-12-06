export const EPSILON_0 = 8.8541878128e-12;

export type SeniorParallelPlateCapacitorState = {
  capacitanceF: number;
  chargeC: number;
  energyJ: number;
  fieldVPerM: number;
};

/** Static state of an ideal vacuum parallel-plate capacitor. */
export function seniorParallelPlateCapacitorState(
  areaM2: number,
  separationMm: number,
  voltageV: number,
): SeniorParallelPlateCapacitorState {
  if (!Number.isFinite(areaM2) || areaM2 <= 0
    || !Number.isFinite(separationMm) || separationMm <= 0
    || !Number.isFinite(voltageV) || voltageV < 0) {
    throw new RangeError('area and separation must be positive finite values, and voltage must be a non-negative finite value');
  }

  const separationM = separationMm / 1000;
  if (!Number.isFinite(separationM) || separationM <= 0) {
    throw new RangeError('separation cannot be represented as a positive finite metre value');
  }

  const capacitanceF = EPSILON_0 * areaM2 / separationM;
  if (!Number.isFinite(capacitanceF) || capacitanceF <= 0) {
    throw new RangeError('capacitance result is outside the finite numeric range');
  }

  const chargeC = capacitanceF * voltageV;
  const energyJ = 0.5 * chargeC * voltageV;
  const fieldVPerM = voltageV / separationM;
  if (![chargeC, energyJ, fieldVPerM].every(Number.isFinite)) {
    throw new RangeError('capacitor result is outside the finite numeric range');
  }

  return { capacitanceF, chargeC, energyJ, fieldVPerM };
}
