export type SeniorIdealRlEnergizingState = {
  resistanceOhm: number;
  inductanceH: number;
  sourceVoltageV: number;
  timeConstantS: number;
  timeS: number;
  steadyStateCurrentA: number;
  currentA: number;
  currentFraction: number;
  resistorVoltageV: number;
  inductorVoltageV: number;
  inducedEmfV: number;
  inductorEnergyJ: number;
  steadyStateEnergyJ: number;
  energyFraction: number;
  sourcePowerW: number;
  resistorPowerW: number;
  inductorEnergyRateW: number;
  powerBalanceErrorW: number;
};

const assertFinitePositive = (value: number, name: string): void => {
  if (!Number.isFinite(value) || value <= 0) {
    throw new RangeError(`${name} must be a positive finite number`);
  }
};

/** Ideal series RL switch-on transient from I(0)=0 with a fixed DC source. */
export function seniorIdealRlEnergizingState(
  resistanceOhm: number,
  inductanceH: number,
  sourceVoltageV: number,
  progress: number,
): SeniorIdealRlEnergizingState {
  assertFinitePositive(resistanceOhm, 'resistance');
  assertFinitePositive(inductanceH, 'inductance');
  assertFinitePositive(sourceVoltageV, 'source voltage');
  if (!Number.isFinite(progress) || progress < 0 || progress > 1) {
    throw new RangeError('progress must be a finite number in [0, 1]');
  }

  const timeConstantS = inductanceH / resistanceOhm;
  const timeS = 5 * timeConstantS * progress;
  const steadyStateCurrentA = sourceVoltageV / resistanceOhm;
  if (!Number.isFinite(timeConstantS) || timeConstantS <= 0 || !Number.isFinite(timeS) || !Number.isFinite(steadyStateCurrentA)) {
    throw new RangeError('RL parameters produce a non-finite time or current');
  }

  const inductorVoltageV = sourceVoltageV * Math.exp(-timeS / timeConstantS);
  const currentFraction = 1 - Math.exp(-timeS / timeConstantS);
  const currentA = steadyStateCurrentA * currentFraction;
  const resistorVoltageV = resistanceOhm * currentA;
  const inducedEmfV = -inductorVoltageV;
  const inductorEnergyJ = 0.5 * inductanceH * currentA ** 2;
  const steadyStateEnergyJ = 0.5 * inductanceH * steadyStateCurrentA ** 2;
  const energyFraction = currentFraction ** 2;
  const sourcePowerW = sourceVoltageV * currentA;
  const resistorPowerW = resistanceOhm * currentA ** 2;
  const inductorEnergyRateW = inductorVoltageV * currentA;
  const powerBalanceErrorW = sourcePowerW - resistorPowerW - inductorEnergyRateW;
  const result = {
    resistanceOhm,
    inductanceH,
    sourceVoltageV,
    timeConstantS,
    timeS,
    steadyStateCurrentA,
    currentA,
    currentFraction,
    resistorVoltageV,
    inductorVoltageV,
    inducedEmfV,
    inductorEnergyJ,
    steadyStateEnergyJ,
    energyFraction,
    sourcePowerW,
    resistorPowerW,
    inductorEnergyRateW,
    powerBalanceErrorW,
  };

  if (Object.values(result).some((value) => !Number.isFinite(value))) {
    throw new RangeError('RL result is outside the finite numeric range');
  }
  return result;
}
