export const GAS_CONSTANT_J_PER_MOL_K = 8.314462618;
export const DEFAULT_AMOUNT_MOL = 0.5;
export const DEFAULT_TEMPERATURE_K = 300;
export const DEFAULT_INITIAL_VOLUME_L = 10;
export const DEFAULT_FINAL_VOLUME_L = 15;

export interface IsothermalState {
  temperatureK: number;
  volumeL: number;
  volumeM3: number;
  pressurePa: number;
}

export interface IsothermalProcessState {
  progress: number;
  initial: IsothermalState;
  final: IsothermalState;
  current: IsothermalState;
  deltaVolumeM3: number;
  workBy_J: number;
  currentWorkBy_J: number;
  deltaU_J: 0;
  currentDeltaU_J: 0;
  heat_J: number;
  currentHeat_J: number;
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

function pressureFromIdealGas(amountMol: number, temperatureK: number, volumeM3: number): number {
  const candidates = [
    ((amountMol / volumeM3) * GAS_CONSTANT_J_PER_MOL_K) * temperatureK,
    ((amountMol / volumeM3) * temperatureK) * GAS_CONSTANT_J_PER_MOL_K,
    ((GAS_CONSTANT_J_PER_MOL_K / volumeM3) * amountMol) * temperatureK,
    ((GAS_CONSTANT_J_PER_MOL_K / volumeM3) * temperatureK) * amountMol,
    ((temperatureK / volumeM3) * amountMol) * GAS_CONSTANT_J_PER_MOL_K,
    ((temperatureK / volumeM3) * GAS_CONSTANT_J_PER_MOL_K) * amountMol,
  ];
  const pressurePa = candidates.find((candidate) => Number.isFinite(candidate) && candidate > 0);
  if (pressurePa === undefined) throw new RangeError('pressurePa outside finite numeric range');
  return pressurePa;
}

function productOfFourPositive(a: number, b: number, c: number, d: number, name: string): number {
  const factors = [a, b, c, d];
  for (let i = 0; i < factors.length; i += 1) {
    for (let j = i + 1; j < factors.length; j += 1) {
      for (let k = 0; k < factors.length; k += 1) {
        if (k === i || k === j) continue;
        const l = [0, 1, 2, 3].find((candidate) => candidate !== i && candidate !== j && candidate !== k);
        if (l === undefined) continue;
        const left = factors[i] * factors[j];
        const right = factors[k] * factors[l];
        if (!Number.isFinite(left) || left <= 0 || !Number.isFinite(right) || right <= 0) continue;
        const result = left * right;
        if (Number.isFinite(result) && result > 0) return result;
      }
    }
  }
  throw new RangeError(`${name} outside finite numeric range`);
}

function logVolumeRatio(finalVolume: number, initialVolume: number): number {
  if (finalVolume === initialVolume) return 0;
  const relativeChange = (finalVolume - initialVolume) / initialVolume;
  const result = Number.isFinite(relativeChange) && relativeChange > -1
    ? Math.log1p(relativeChange)
    : Math.log(finalVolume) - Math.log(initialVolume);
  if (!Number.isFinite(result)) throw new RangeError('volume ratio outside finite logarithmic range');
  return result;
}

function pathWork(amountMol: number, temperatureK: number, initialVolume: number, finalVolume: number): number {
  const logRatio = logVolumeRatio(finalVolume, initialVolume);
  if (logRatio === 0) return 0;
  const magnitude = productOfFourPositive(
    amountMol,
    GAS_CONSTANT_J_PER_MOL_K,
    temperatureK,
    Math.abs(logRatio),
    'workBy_J',
  );
  return Math.sign(logRatio) * magnitude;
}

export function isothermalState(amountMol: number, temperatureK: number, volumeL: number): IsothermalState {
  positive(amountMol, 'amountMol');
  positive(temperatureK, 'temperatureK');
  positive(volumeL, 'volumeL');
  const volumeM3 = finitePositive(volumeL / 1000, 'volumeM3');
  const pressurePa = pressureFromIdealGas(amountMol, temperatureK, volumeM3);
  return { temperatureK, volumeL, volumeM3, pressurePa };
}

export function idealGasIsothermalProcess(
  amountMol: number,
  temperatureK: number,
  initialVolumeL: number,
  finalVolumeL: number,
  progress: number,
): IsothermalProcessState {
  positive(amountMol, 'amountMol');
  positive(temperatureK, 'temperatureK');
  positive(initialVolumeL, 'initialVolumeL');
  positive(finalVolumeL, 'finalVolumeL');
  if (!Number.isFinite(progress)) throw new RangeError('progress must be finite');

  const fraction = Math.max(0, Math.min(1, progress));
  const initial = isothermalState(amountMol, temperatureK, initialVolumeL);
  const final = isothermalState(amountMol, temperatureK, finalVolumeL);
  const currentVolumeL = fraction === 0
    ? initialVolumeL
    : fraction === 1
      ? finalVolumeL
      : initialVolumeL + (finalVolumeL - initialVolumeL) * fraction;
  const current = fraction === 0
    ? initial
    : fraction === 1
      ? final
      : isothermalState(amountMol, temperatureK, currentVolumeL);
  const deltaVolumeM3 = final.volumeM3 - initial.volumeM3;
  if (!Number.isFinite(deltaVolumeM3)) throw new RangeError('deltaVolumeM3 outside finite numeric range');

  const workBy_J = pathWork(amountMol, temperatureK, initial.volumeL, final.volumeL);
  const currentWorkBy_J = fraction === 0
    ? 0
    : fraction === 1
      ? workBy_J
      : pathWork(amountMol, temperatureK, initial.volumeL, current.volumeL);
  return {
    progress: fraction,
    initial,
    final,
    current,
    deltaVolumeM3,
    workBy_J,
    currentWorkBy_J,
    deltaU_J: 0,
    currentDeltaU_J: 0,
    heat_J: workBy_J,
    currentHeat_J: currentWorkBy_J,
  };
}
