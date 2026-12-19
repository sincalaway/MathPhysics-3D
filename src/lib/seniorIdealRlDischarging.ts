export type SeniorIdealRlDischargingState = {
  resistanceOhm: number;
  inductanceH: number;
  initialCurrentA: number;
  timeConstantS: number;
  timeS: number;
  currentA: number;
  currentFraction: number;
  resistorVoltageV: number;
  inductorVoltageV: number;
  inducedEmfV: number;
  initialEnergyJ: number;
  inductorEnergyJ: number;
  energyFraction: number;
  resistorPowerW: number;
  inductorEnergyRateW: number;
  dissipatedEnergyJ: number;
  powerBalanceErrorW: number;
  energyBalanceErrorJ: number;
};

const assertFinitePositive = (value: number, name: string): void => {
  if (!Number.isFinite(value) || value <= 0) {
    throw new RangeError(`${name} must be a positive finite number`);
  }
};

/** Ideal source-free series RL decay in a closed loop, with I(0)=I0>0. */
export function seniorIdealRlDischargingState(
  resistanceOhm: number,
  inductanceH: number,
  initialCurrentA: number,
  progress: number,
): SeniorIdealRlDischargingState {
  assertFinitePositive(resistanceOhm, 'resistance');
  assertFinitePositive(inductanceH, 'inductance');
  assertFinitePositive(initialCurrentA, 'initial current');
  if (!Number.isFinite(progress) || progress < 0 || progress > 1) {
    throw new RangeError('progress must be a finite number in [0, 1]');
  }

  const timeConstantS = inductanceH / resistanceOhm;
  const timeS = 5 * timeConstantS * progress;
  if (!Number.isFinite(timeConstantS) || timeConstantS <= 0 || !Number.isFinite(timeS)) {
    throw new RangeError('RL parameters produce a non-finite time constant or time');
  }

  const currentFraction = Math.exp(-timeS / timeConstantS);
  const currentA = initialCurrentA * currentFraction;
  const derivativeAperS = -currentA / timeConstantS;
  const resistorVoltageV = resistanceOhm * currentA;
  const inductorVoltageV = inductanceH * derivativeAperS;
  const inducedEmfV = -inductorVoltageV;
  const initialEnergyJ = 0.5 * inductanceH * initialCurrentA ** 2;
  const inductorEnergyJ = 0.5 * inductanceH * currentA ** 2;
  const energyFraction = currentFraction ** 2;
  const resistorPowerW = resistanceOhm * currentA ** 2;
  const inductorEnergyRateW = inductanceH * currentA * derivativeAperS;
  const dissipatedEnergyJ = initialEnergyJ - inductorEnergyJ;
  const powerBalanceErrorW = resistorPowerW + inductorEnergyRateW;
  const energyBalanceErrorJ = initialEnergyJ - inductorEnergyJ - dissipatedEnergyJ;
  const result = {
    resistanceOhm,
    inductanceH,
    initialCurrentA,
    timeConstantS,
    timeS,
    currentA,
    currentFraction,
    resistorVoltageV,
    inductorVoltageV,
    inducedEmfV,
    initialEnergyJ,
    inductorEnergyJ,
    energyFraction,
    resistorPowerW,
    inductorEnergyRateW,
    dissipatedEnergyJ,
    powerBalanceErrorW,
    energyBalanceErrorJ,
  };

  if (Object.values(result).some((value) => !Number.isFinite(value))) {
    throw new RangeError('RL result is outside the finite numeric range');
  }
  return result;
}
