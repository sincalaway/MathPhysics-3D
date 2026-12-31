import { EPSILON_0 } from './seniorParallelPlateCapacitor';

export type SeniorParallelPlateFieldEnergyDensityState = {
  separationM: number;
  fieldVPerM: number;
  energyDensityJPerM3: number;
  fieldVolumeM3: number;
  storedEnergyJ: number;
  capacitanceF: number;
  energyFromCapacitanceJ: number;
};

/** Static energy density for an ideal, uniform vacuum field between parallel plates. */
export function seniorParallelPlateFieldEnergyDensityState(
  areaM2: number,
  separationMm: number,
  voltageV: number,
): SeniorParallelPlateFieldEnergyDensityState {
  if (!Number.isFinite(areaM2) || areaM2 <= 0
    || !Number.isFinite(separationMm) || separationMm <= 0
    || !Number.isFinite(voltageV) || voltageV < 0) {
    throw new RangeError('area and separation must be positive finite values, and voltage must be a non-negative finite value');
  }

  const separationM = separationMm / 1000;
  if (!Number.isFinite(separationM) || separationM <= 0) {
    throw new RangeError('separation cannot be represented as a positive finite metre value');
  }

  const fieldVPerM = voltageV / separationM;
  const energyDensityJPerM3 = 0.5 * EPSILON_0 * fieldVPerM ** 2;
  const fieldVolumeM3 = areaM2 * separationM;
  const storedEnergyJ = energyDensityJPerM3 * fieldVolumeM3;
  const capacitanceF = EPSILON_0 * areaM2 / separationM;
  const energyFromCapacitanceJ = 0.5 * capacitanceF * voltageV ** 2;

  if (![fieldVPerM, energyDensityJPerM3, fieldVolumeM3, storedEnergyJ, capacitanceF, energyFromCapacitanceJ].every(Number.isFinite)
    || fieldVolumeM3 <= 0 || capacitanceF <= 0 || storedEnergyJ < 0 || energyFromCapacitanceJ < 0) {
    throw new RangeError('field-energy result is outside the finite numeric range');
  }

  return {
    separationM,
    fieldVPerM,
    energyDensityJPerM3,
    fieldVolumeM3,
    storedEnergyJ,
    capacitanceF,
    energyFromCapacitanceJ,
  };
}
