export const AC_GENERATOR_FULL_TURN_RAD = 2 * Math.PI;

export type AcGeneratorCurrentDirection = 'positive' | 'negative' | 'none';

export type SeniorAcGeneratorState = {
  angleRad: number;
  timeS: number | null;
  periodS: number | null;
  frequencyHz: number;
  fluxWbPerTurn: number;
  fluxLinkageWbTurn: number;
  emfPeakV: number;
  emfV: number;
  currentA: number;
  currentDirection: AcGeneratorCurrentDirection;
  loadPowerW: number;
};

/**
 * Ideal N-turn rotating coil in a uniform stationary magnetic field.
 * The area normal starts aligned with B; positive winding orientation is
 * paired with that normal by the right-hand rule. Progress traverses one turn
 * when angular velocity is positive. At zero speed the coil remains at its
 * initial phase, so physical time and period are undefined.
 */
export function seniorAcGeneratorState(
  turns: number,
  fieldMagnitudeT: number,
  areaM2: number,
  angularVelocityRadPerS: number,
  resistanceOhm: number,
  progress: number,
): SeniorAcGeneratorState {
  if (![turns, fieldMagnitudeT, areaM2, angularVelocityRadPerS, resistanceOhm, progress].every(Number.isFinite)
    || !Number.isInteger(turns)
    || turns < 1
    || fieldMagnitudeT < 0
    || areaM2 <= 0
    || angularVelocityRadPerS < 0
    || resistanceOhm <= 0
    || progress < 0
    || progress > 1) {
    throw new RangeError('匝数必须为正整数，磁场和角速度必须非负，面积与负载电阻必须为正，进度必须在0到1之间');
  }

  const angleRad = angularVelocityRadPerS > 0 ? AC_GENERATOR_FULL_TURN_RAD * progress : 0;
  const timeS = angularVelocityRadPerS > 0 ? angleRad / angularVelocityRadPerS : null;
  const periodS = angularVelocityRadPerS > 0 ? AC_GENERATOR_FULL_TURN_RAD / angularVelocityRadPerS : null;
  const frequencyHz = angularVelocityRadPerS / AC_GENERATOR_FULL_TURN_RAD;
  const fluxPeakWbPerTurn = fieldMagnitudeT * areaM2;
  const rawFluxWbPerTurn = fluxPeakWbPerTurn * Math.cos(angleRad);
  const fluxWbPerTurn = Math.abs(rawFluxWbPerTurn) <= fluxPeakWbPerTurn * Number.EPSILON * 8 ? 0 : rawFluxWbPerTurn;
  const fluxLinkageWbTurn = turns * fluxWbPerTurn;
  const emfPeakV = turns * fieldMagnitudeT * areaM2 * angularVelocityRadPerS;
  const rawEmfV = emfPeakV * Math.sin(angleRad);
  const emfV = Math.abs(rawEmfV) <= emfPeakV * Number.EPSILON * 8 ? 0 : rawEmfV;
  const currentA = emfV / resistanceOhm;
  const loadPowerW = currentA * currentA * resistanceOhm;
  const results = [angleRad, frequencyHz, fluxWbPerTurn, fluxLinkageWbTurn, emfPeakV, emfV, currentA, loadPowerW];
  if (timeS !== null) results.push(timeS);
  if (periodS !== null) results.push(periodS);
  if (!results.every(Number.isFinite)) throw new RangeError('交流发电机计算结果超出有限数值范围');

  return {
    angleRad,
    timeS,
    periodS,
    frequencyHz,
    fluxWbPerTurn,
    fluxLinkageWbTurn,
    emfPeakV,
    emfV,
    currentA,
    currentDirection: currentA > 0 ? 'positive' : currentA < 0 ? 'negative' : 'none',
    loadPowerW,
  };
}
