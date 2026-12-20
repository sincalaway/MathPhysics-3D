export const GAS_CONSTANT_J_PER_MOL_K = 8.314462618;
export const MONATOMIC_GAMMA = 5 / 3;
export const MONATOMIC_GAMMA_MINUS_ONE = 2 / 3;
export const DEFAULT_AMOUNT_MOL = 0.5;
export const DEFAULT_INITIAL_TEMPERATURE_K = 600;
export const DEFAULT_INITIAL_VOLUME_L = 10;
export const DEFAULT_FINAL_VOLUME_L = 15;

export interface AdiabaticState {
  temperatureK: number;
  volumeL: number;
  volumeM3: number;
  pressurePa: number;
}

export interface AdiabaticProcessState {
  progress: number;
  initial: AdiabaticState;
  final: AdiabaticState;
  current: AdiabaticState;
  deltaVolumeM3: number;
  workBy_J: number;
  currentWorkBy_J: number;
  deltaU_J: number;
  currentDeltaU_J: number;
  heat_J: 0;
  currentHeat_J: 0;
}

function positive(value: number, name: string): void {
  if (!Number.isFinite(value) || value <= 0) {
    throw new RangeError(`${name} must be positive and finite`);
  }
}

function finitePositive(value: number, name: string): number {
  if (!Number.isFinite(value) || value <= 0) {
    throw new RangeError(`${name} outside finite numeric range`);
  }
  return value;
}

function logRatio(numerator: number, denominator: number): number {
  if (numerator === denominator) return 0;
  const relativeChange = (numerator - denominator) / denominator;
  const result = Number.isFinite(relativeChange) && relativeChange > -1
    ? Math.log1p(relativeChange)
    : Math.log(numerator) - Math.log(denominator);
  if (!Number.isFinite(result)) throw new RangeError('volume ratio outside finite logarithmic range');
  return result;
}

function expPositive(logValue: number, name: string): number {
  if (!Number.isFinite(logValue)) throw new RangeError(`${name} outside finite numeric range`);
  return finitePositive(Math.exp(logValue), name);
}

function temperatureAtVolume(initialTemperatureK: number, initialVolumeL: number, volumeL: number): number {
  if (initialVolumeL === volumeL) return initialTemperatureK;
  const logTemperature = Math.log(initialTemperatureK)
    + MONATOMIC_GAMMA_MINUS_ONE * logRatio(initialVolumeL, volumeL);
  return expPositive(logTemperature, 'temperatureK');
}

function pressureFromIdealGas(amountMol: number, temperatureK: number, volumeM3: number): number {
  return expPositive(
    Math.log(amountMol) + Math.log(GAS_CONSTANT_J_PER_MOL_K) + Math.log(temperatureK) - Math.log(volumeM3),
    'pressurePa',
  );
}

function internalEnergyChange(amountMol: number, initialTemperatureK: number, finalTemperatureK: number): number {
  const deltaTemperature = finalTemperatureK - initialTemperatureK;
  if (deltaTemperature === 0) return 0;
  const logMagnitude = Math.log(1.5)
    + Math.log(amountMol)
    + Math.log(GAS_CONSTANT_J_PER_MOL_K)
    + Math.log(Math.abs(deltaTemperature));
  const magnitude = expPositive(logMagnitude, 'deltaU_J');
  return Math.sign(deltaTemperature) * magnitude;
}

export function adiabaticState(amountMol: number, temperatureK: number, volumeL: number): AdiabaticState {
  positive(amountMol, 'amountMol');
  positive(temperatureK, 'temperatureK');
  positive(volumeL, 'volumeL');
  const volumeM3 = finitePositive(volumeL / 1000, 'volumeM3');
  const pressurePa = pressureFromIdealGas(amountMol, temperatureK, volumeM3);
  return { temperatureK, volumeL, volumeM3, pressurePa };
}

export function idealGasAdiabaticProcess(
  amountMol: number,
  initialTemperatureK: number,
  initialVolumeL: number,
  finalVolumeL: number,
  progress: number,
): AdiabaticProcessState {
  positive(amountMol, 'amountMol');
  positive(initialTemperatureK, 'initialTemperatureK');
  positive(initialVolumeL, 'initialVolumeL');
  positive(finalVolumeL, 'finalVolumeL');
  if (!Number.isFinite(progress)) throw new RangeError('progress must be finite');
  const fraction = Math.max(0, Math.min(1, progress));
  const initial = adiabaticState(amountMol, initialTemperatureK, initialVolumeL);
  const finalTemperatureK = temperatureAtVolume(initialTemperatureK, initialVolumeL, finalVolumeL);
  const final = adiabaticState(amountMol, finalTemperatureK, finalVolumeL);
  const currentVolumeL = fraction === 0
    ? initialVolumeL
    : fraction === 1
      ? finalVolumeL
      : initialVolumeL + (finalVolumeL - initialVolumeL) * fraction;
  const current = fraction === 0
    ? initial
    : fraction === 1
      ? final
      : adiabaticState(
        amountMol,
        temperatureAtVolume(initialTemperatureK, initialVolumeL, currentVolumeL),
        currentVolumeL,
      );
  const deltaVolumeM3 = final.volumeM3 - initial.volumeM3;
  if (!Number.isFinite(deltaVolumeM3)) throw new RangeError('deltaVolumeM3 outside finite numeric range');
  const deltaU_J = internalEnergyChange(amountMol, initial.temperatureK, final.temperatureK);
  const currentDeltaU_J = fraction === 0
    ? 0
    : fraction === 1
      ? deltaU_J
      : internalEnergyChange(amountMol, initial.temperatureK, current.temperatureK);
  return {
    progress: fraction,
    initial,
    final,
    current,
    deltaVolumeM3,
    workBy_J: deltaU_J === 0 ? 0 : -deltaU_J,
    currentWorkBy_J: currentDeltaU_J === 0 ? 0 : -currentDeltaU_J,
    deltaU_J,
    currentDeltaU_J,
    heat_J: 0,
    currentHeat_J: 0,
  };
}
