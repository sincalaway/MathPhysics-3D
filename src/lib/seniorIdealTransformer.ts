export type IdealTransformerMode = 'step-up' | 'step-down' | 'one-to-one';

export type IdealTransformerState = {
  turnsRatio: number;
  secondaryVoltageRmsV: number;
  secondaryCurrentRmsA: number;
  primaryCurrentRmsA: number;
  inputPowerW: number;
  outputPowerW: number;
  powerBalanceErrorW: number;
  mode: IdealTransformerMode;
};

/**
 * RMS steady-state model for an ideal sinusoidal transformer feeding a pure
 * resistive secondary load. Turns are positive safe integers; voltage and
 * resistance must be finite and positive.
 */
export function seniorIdealTransformerState(
  primaryTurns: number,
  secondaryTurns: number,
  primaryVoltageRmsV: number,
  loadResistanceOhm: number,
): IdealTransformerState {
  if (!Number.isSafeInteger(primaryTurns) || primaryTurns <= 0) {
    throw new RangeError('Primary turns must be a positive safe integer.');
  }
  if (!Number.isSafeInteger(secondaryTurns) || secondaryTurns <= 0) {
    throw new RangeError('Secondary turns must be a positive safe integer.');
  }
  if (!Number.isFinite(primaryVoltageRmsV) || primaryVoltageRmsV <= 0) {
    throw new RangeError('Primary RMS voltage must be finite and positive.');
  }
  if (!Number.isFinite(loadResistanceOhm) || loadResistanceOhm <= 0) {
    throw new RangeError('Load resistance must be finite and positive.');
  }

  const turnsRatio = secondaryTurns / primaryTurns;
  const secondaryVoltageRmsV = primaryVoltageRmsV * turnsRatio;
  const secondaryCurrentRmsA = secondaryVoltageRmsV / loadResistanceOhm;
  const primaryCurrentRmsA = secondaryCurrentRmsA * turnsRatio;
  const inputPowerW = primaryVoltageRmsV * primaryCurrentRmsA;
  const outputPowerW = secondaryVoltageRmsV * secondaryCurrentRmsA;
  const powerBalanceErrorW = inputPowerW - outputPowerW;

  if (![turnsRatio, secondaryVoltageRmsV, secondaryCurrentRmsA, primaryCurrentRmsA, inputPowerW, outputPowerW, powerBalanceErrorW].every(Number.isFinite)) {
    throw new RangeError('Transformer parameters produce a non-finite result.');
  }

  const mode: IdealTransformerMode = secondaryTurns > primaryTurns
    ? 'step-up'
    : secondaryTurns < primaryTurns
      ? 'step-down'
      : 'one-to-one';

  return {
    turnsRatio,
    secondaryVoltageRmsV,
    secondaryCurrentRmsA,
    primaryCurrentRmsA,
    inputPowerW,
    outputPowerW,
    powerBalanceErrorW,
    mode,
  };
}
