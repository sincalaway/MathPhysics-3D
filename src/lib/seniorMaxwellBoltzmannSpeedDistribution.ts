export const MOLAR_GAS_CONSTANT_J_PER_MOL_K = 8.31446261815324;

export interface MaxwellBoltzmannInput {
  temperatureK: number;
  molarMassKgPerMol: number;
}

export interface MaxwellBoltzmannState {
  temperatureK: number;
  molarMassKgPerMol: number;
  mostProbableSpeedMPerS: number;
  meanSpeedMPerS: number;
  rmsSpeedMPerS: number;
  characteristicSpeedMPerS: number;
  densityUnit: 's/m';
}

function requirePositiveFinite(value: number, name: string): void {
  if (!Number.isFinite(value) || value <= 0) throw new RangeError(`${name} must be a positive finite number`);
}

export function maxwellBoltzmannSpeedDensity(speedMPerS: number, { temperatureK, molarMassKgPerMol }: MaxwellBoltzmannInput): number {
  requirePositiveFinite(temperatureK, 'temperatureK');
  requirePositiveFinite(molarMassKgPerMol, 'molarMassKgPerMol');
  if (!Number.isFinite(speedMPerS) || speedMPerS < 0) throw new RangeError('speedMPerS must be a finite non-negative number');
  if (speedMPerS === 0) return 0;
  const logSpeed = Math.log(speedMPerS);
  const logMass = Math.log(molarMassKgPerMol);
  const logTemperature = Math.log(temperatureK);
  const logExponent = logMass + 2 * logSpeed - Math.log(2 * MOLAR_GAS_CONSTANT_J_PER_MOL_K) - logTemperature;
  if (logExponent > Math.log(Number.MAX_VALUE)) return 0;
  const exponent = Math.exp(logExponent);
  const logDensity = Math.log(4 * Math.PI) + 1.5 * (logMass - Math.log(2 * Math.PI * MOLAR_GAS_CONSTANT_J_PER_MOL_K) - logTemperature) + 2 * logSpeed - exponent;
  if (logDensity > Math.log(Number.MAX_VALUE)) throw new RangeError('Maxwell–Boltzmann density exceeds the finite numeric range');
  if (logDensity < Math.log(Number.MIN_VALUE)) return 0;
  return Math.exp(logDensity);
}

export function maxwellBoltzmannState({ temperatureK, molarMassKgPerMol }: MaxwellBoltzmannInput): MaxwellBoltzmannState {
  requirePositiveFinite(temperatureK, 'temperatureK');
  requirePositiveFinite(molarMassKgPerMol, 'molarMassKgPerMol');
  const logTemperature = Math.log(temperatureK);
  const logMass = Math.log(molarMassKgPerMol);
  const logGasConstant = Math.log(MOLAR_GAS_CONSTANT_J_PER_MOL_K);
  const mostProbableSpeedMPerS = Math.exp(0.5 * (Math.log(2) + logGasConstant + logTemperature - logMass));
  const meanSpeedMPerS = Math.exp(0.5 * (Math.log(8) + logGasConstant + logTemperature - Math.log(Math.PI) - logMass));
  const rmsSpeedMPerS = Math.exp(0.5 * (Math.log(3) + logGasConstant + logTemperature - logMass));
  const state = { temperatureK, molarMassKgPerMol, mostProbableSpeedMPerS, meanSpeedMPerS, rmsSpeedMPerS, characteristicSpeedMPerS: rmsSpeedMPerS, densityUnit: 's/m' as const };
  if ([mostProbableSpeedMPerS, meanSpeedMPerS, rmsSpeedMPerS].some((value) => !Number.isFinite(value) || value <= 0)) throw new RangeError('Maxwell–Boltzmann state is outside the finite numeric range');
  return state;
}

export function integrateMaxwellBoltzmannDensity(input: MaxwellBoltzmannInput, upperSpeedMPerS: number, intervals = 4000): number {
  requirePositiveFinite(upperSpeedMPerS, 'upperSpeedMPerS');
  if (!Number.isInteger(intervals) || intervals < 2 || intervals % 2 !== 0) throw new RangeError('intervals must be an even integer >= 2');
  const step = upperSpeedMPerS / intervals;
  let sum = maxwellBoltzmannSpeedDensity(0, input) + maxwellBoltzmannSpeedDensity(upperSpeedMPerS, input);
  for (let index = 1; index < intervals; index += 1) sum += (index % 2 === 0 ? 2 : 4) * maxwellBoltzmannSpeedDensity(index * step, input);
  return sum * step / 3;
}
