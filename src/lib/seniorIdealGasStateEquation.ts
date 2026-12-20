export const IDEAL_GAS_CONSTANT_J_PER_MOL_K = 8.314462618;
export const IDEAL_GAS_AMOUNT_MOL = 0.5;
export const IDEAL_GAS_REFERENCE_TEMPERATURE_K = 300;
export const IDEAL_GAS_REFERENCE_VOLUME_L = 10;
export const IDEAL_GAS_DEFAULT_TARGET_TEMPERATURE_K = 450;
export const IDEAL_GAS_DEFAULT_TARGET_VOLUME_L = 15;

export interface IdealGasState {
  amountMol: number;
  temperatureK: number;
  volumeL: number;
  volumeM3: number;
  pressurePa: number;
  pressureKPa: number;
  pressureVolumeOverTemperatureJPerK: number;
}

export interface IdealGasStateAtProgress {
  progress: number;
  reference: IdealGasState;
  target: IdealGasState;
  current: IdealGasState;
}

function requirePositiveFinite(value: number, name: string): void {
  if (!Number.isFinite(value) || value <= 0) {
    throw new RangeError(`${name} must be a positive finite number`);
  }
}

export function idealGasState(amountMol: number, temperatureK: number, volumeL: number): IdealGasState {
  requirePositiveFinite(amountMol, 'amountMol');
  requirePositiveFinite(temperatureK, 'temperatureK');
  requirePositiveFinite(volumeL, 'volumeL');

  const volumeM3 = volumeL / 1000;
  const pressurePa = amountMol * IDEAL_GAS_CONSTANT_J_PER_MOL_K * temperatureK / volumeM3;
  const pressureVolumeOverTemperatureJPerK = pressurePa * volumeM3 / temperatureK;
  if (!Number.isFinite(pressurePa) || !Number.isFinite(pressureVolumeOverTemperatureJPerK)) {
    throw new RangeError('ideal-gas state is outside the finite numeric range');
  }

  return {
    amountMol,
    temperatureK,
    volumeL,
    volumeM3,
    pressurePa,
    pressureKPa: pressurePa / 1000,
    pressureVolumeOverTemperatureJPerK,
  };
}

export function idealGasStateAtProgress(targetTemperatureK: number, targetVolumeL: number, progress: number): IdealGasStateAtProgress {
  if (!Number.isFinite(progress)) throw new RangeError('progress must be finite');
  const fraction = Math.max(0, Math.min(1, progress));
  const reference = idealGasState(IDEAL_GAS_AMOUNT_MOL, IDEAL_GAS_REFERENCE_TEMPERATURE_K, IDEAL_GAS_REFERENCE_VOLUME_L);
  const target = idealGasState(IDEAL_GAS_AMOUNT_MOL, targetTemperatureK, targetVolumeL);
  const temperatureK = reference.temperatureK + (target.temperatureK - reference.temperatureK) * fraction;
  const volumeL = reference.volumeL + (target.volumeL - reference.volumeL) * fraction;

  return {
    progress: fraction,
    reference,
    target,
    current: idealGasState(IDEAL_GAS_AMOUNT_MOL, temperatureK, volumeL),
  };
}
