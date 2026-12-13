export type SeniorRcChargingState = {
  resistanceOhm: number;
  capacitanceF: number;
  sourceVoltageV: number;
  timeConstantS: number;
  timeS: number;
  chargeC: number;
  capacitorVoltageV: number;
  currentA: number;
  resistorVoltageV: number;
  chargeFraction: number;
};

const assertFinitePositive = (value: number, name: string): void => {
  if (!Number.isFinite(value) || value <= 0) throw new RangeError(`${name} must be a positive finite number`);
};

/** Ideal single-source, single-resistor RC charging from Vc(0)=q(0)=0. */
export function seniorRcChargingState(
  resistanceOhm: number,
  capacitanceF: number,
  sourceVoltageV: number,
  progress: number,
): SeniorRcChargingState {
  assertFinitePositive(resistanceOhm, 'resistance');
  assertFinitePositive(capacitanceF, 'capacitance');
  assertFinitePositive(sourceVoltageV, 'source voltage');
  if (!Number.isFinite(progress) || progress < 0 || progress > 1) {
    throw new RangeError('progress must be a finite number in [0, 1]');
  }

  const timeConstantS = resistanceOhm * capacitanceF;
  const timeS = 5 * timeConstantS * progress;
  if (!Number.isFinite(timeConstantS) || !Number.isFinite(timeS)) {
    throw new RangeError('time values are outside the finite numeric range');
  }
  const decay = Math.exp(-timeS / timeConstantS);
  const chargeFraction = 1 - decay;
  const chargeC = capacitanceF * sourceVoltageV * chargeFraction;
  const capacitorVoltageV = sourceVoltageV * chargeFraction;
  const currentA = (sourceVoltageV / resistanceOhm) * decay;
  const resistorVoltageV = sourceVoltageV * decay;
  const result = { resistanceOhm, capacitanceF, sourceVoltageV, timeConstantS, timeS, chargeC, capacitorVoltageV, currentA, resistorVoltageV, chargeFraction };
  if (Object.values(result).some((value) => !Number.isFinite(value))) throw new RangeError('RC result is outside the finite numeric range');
  return result;
}
