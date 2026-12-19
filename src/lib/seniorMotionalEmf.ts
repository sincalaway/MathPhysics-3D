export const MOTIONAL_EMF_MODEL_DURATION_S = 1;
export const MOTIONAL_EMF_INITIAL_POSITION_M = 0.5;
export const MOTIONAL_EMF_MAX_SPEED_M_PER_S = 3;

export type MotionalCurrentDirection = 'counterclockwise' | 'clockwise' | 'none';

export type SeniorMotionalEmfState = {
  timeS: number;
  positionM: number;
  sweptAreaM2: number;
  fieldZ_T: number;
  fluxWb: number;
  fluxRateWbPerS: number;
  emfV: number;
  currentA: number;
  currentDirection: MotionalCurrentDirection;
  magneticForceN: number;
  magneticForceDirection: 'left' | 'none';
  externalForceN: number;
  electricalPowerW: number;
  mechanicalInputPowerW: number;
};

/**
 * Ideal sliding-rod circuit in a perpendicular uniform field.
 * Positive flux uses the outward screen normal; positive emf/current is
 * counterclockwise as seen from the front. Progress maps to model time, not
 * wall-clock time. The rod moves right at constant speed.
 */
export function seniorMotionalEmfState(
  fieldMagnitudeT: number,
  fieldDirection: number,
  rodLengthM: number,
  speedMPerS: number,
  resistanceOhm: number,
  progress: number,
): SeniorMotionalEmfState {
  if (![fieldMagnitudeT, fieldDirection, rodLengthM, speedMPerS, resistanceOhm, progress].every(Number.isFinite)
    || fieldMagnitudeT < 0
    || (fieldDirection !== 1 && fieldDirection !== -1)
    || rodLengthM <= 0
    || speedMPerS < 0
    || resistanceOhm <= 0
    || progress < 0
    || progress > 1) {
    throw new RangeError('磁场大小和速度必须非负、磁场方向必须为±1、棒长和总电阻必须为正、进度必须在0到1之间');
  }

  const timeS = progress * MOTIONAL_EMF_MODEL_DURATION_S;
  const positionM = MOTIONAL_EMF_INITIAL_POSITION_M + speedMPerS * timeS;
  const sweptAreaM2 = rodLengthM * positionM;
  const fieldZ_T = fieldMagnitudeT * fieldDirection;
  const fluxWb = fieldZ_T * sweptAreaM2;
  const fluxRateWbPerS = fieldZ_T * rodLengthM * speedMPerS;
  const emfV = -fluxRateWbPerS;
  const currentA = emfV / resistanceOhm;
  const magneticForceN = Math.abs(currentA) * rodLengthM * fieldMagnitudeT;
  const electricalPowerW = currentA * currentA * resistanceOhm;
  const mechanicalInputPowerW = magneticForceN * speedMPerS;
  const results = [timeS, positionM, sweptAreaM2, fieldZ_T, fluxWb, fluxRateWbPerS, emfV, currentA, magneticForceN, electricalPowerW, mechanicalInputPowerW];
  if (!results.every(Number.isFinite)) throw new RangeError('动生电动势计算结果超出有限数值范围');

  return {
    timeS,
    positionM,
    sweptAreaM2,
    fieldZ_T,
    fluxWb,
    fluxRateWbPerS,
    emfV,
    currentA,
    currentDirection: currentA > 0 ? 'counterclockwise' : currentA < 0 ? 'clockwise' : 'none',
    magneticForceN,
    magneticForceDirection: magneticForceN === 0 ? 'none' : 'left',
    externalForceN: magneticForceN,
    electricalPowerW,
    mechanicalInputPowerW,
  };
}
