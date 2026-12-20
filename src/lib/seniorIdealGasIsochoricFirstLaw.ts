export const ISOCHORIC_GAS_CONSTANT_J_PER_MOL_K = 8.314462618;
export const ISOCHORIC_DEFAULT_AMOUNT_MOL = 0.5;
export const ISOCHORIC_DEFAULT_VOLUME_L = 10;
export const ISOCHORIC_DEFAULT_INITIAL_TEMPERATURE_K = 300;
export const ISOCHORIC_DEFAULT_FINAL_TEMPERATURE_K = 450;

export interface IsochoricState { temperatureK: number; volumeL: number; volumeM3: number; pressurePa: number; }
export interface IsochoricProcessState { progress: number; initial: IsochoricState; final: IsochoricState; current: IsochoricState; deltaTemperatureK: number; deltaU_J: number; workBy_J: 0; heat_J: number; }

function positive(value: number, name: string): void {
  if (!Number.isFinite(value) || value <= 0) throw new RangeError(`${name} must be positive and finite`);
}
function finitePositive(value: number, name: string): number {
  if (!Number.isFinite(value) || value <= 0) throw new RangeError(`${name} outside finite numeric range`);
  return value;
}

/** Calculate a positive product/quotient without requiring its intermediate products to fit in a float. */
function positiveProductRatio(numerators: number[], denominators: number[], name: string): number {
  let direct = 1;
  for (const value of numerators) direct *= value;
  for (const value of denominators) direct /= value;
  if (Number.isFinite(direct) && direct > 0) return direct;

  const logResult = numerators.reduce((sum, value) => sum + Math.log(value), 0)
    - denominators.reduce((sum, value) => sum + Math.log(value), 0);
  if (!Number.isFinite(logResult) || logResult > Math.log(Number.MAX_VALUE) || logResult < Math.log(Number.MIN_VALUE)) {
    throw new RangeError(`${name} outside finite numeric range`);
  }
  return finitePositive(Math.exp(logResult), name);
}

export function isochoricState(amountMol: number, volumeL: number, temperatureK: number): IsochoricState {
  positive(amountMol, 'amountMol'); positive(volumeL, 'volumeL'); positive(temperatureK, 'temperatureK');
  const volumeM3 = finitePositive(volumeL / 1000, 'volumeM3');
  const pressurePa = positiveProductRatio(
    [amountMol, ISOCHORIC_GAS_CONSTANT_J_PER_MOL_K, temperatureK],
    [volumeM3],
    'pressurePa',
  );
  return { temperatureK, volumeL, volumeM3, pressurePa };
}

export function idealGasIsochoricProcess(amountMol: number, volumeL: number, initialTemperatureK: number, finalTemperatureK: number, progress: number): IsochoricProcessState {
  positive(amountMol, 'amountMol'); positive(volumeL, 'volumeL'); positive(initialTemperatureK, 'initialTemperatureK'); positive(finalTemperatureK, 'finalTemperatureK');
  if (!Number.isFinite(progress)) throw new RangeError('progress must be finite');
  const p = Math.max(0, Math.min(1, progress));
  const initial = isochoricState(amountMol, volumeL, initialTemperatureK);
  const final = isochoricState(amountMol, volumeL, finalTemperatureK);
  const deltaTemperatureK = finalTemperatureK - initialTemperatureK;
  const currentTemperatureK = p === 0 ? initialTemperatureK : p === 1 ? finalTemperatureK : initialTemperatureK + deltaTemperatureK * p;
  const current = isochoricState(amountMol, volumeL, currentTemperatureK);
  const deltaU_J = deltaTemperatureK === 0 ? 0 : positiveProductRatio(
    [amountMol, ISOCHORIC_GAS_CONSTANT_J_PER_MOL_K, Math.abs(deltaTemperatureK), 1.5],
    [],
    'deltaU_J',
  ) * Math.sign(deltaTemperatureK);
  if (!Number.isFinite(deltaU_J)) throw new RangeError('deltaU_J outside finite numeric range');
  const workBy_J = 0 as const;
  const heat_J = deltaU_J;
  return { progress: p, initial, final, current, deltaTemperatureK, deltaU_J, workBy_J, heat_J };
}
