export type SeniorIdealLcOscillationState = {
  inductanceH: number;
  capacitanceF: number;
  initialChargeC: number;
  angularFrequencyRadPerS: number;
  frequencyHz: number;
  periodS: number;
  timeS: number;
  phaseRad: number;
  chargeC: number;
  chargeFraction: number;
  currentA: number;
  currentAmplitudeA: number;
  currentFraction: number;
  capacitorVoltageV: number;
  inductorVoltageV: number;
  initialEnergyJ: number;
  capacitorEnergyJ: number;
  inductorEnergyJ: number;
  capacitorEnergyFraction: number;
  inductorEnergyFraction: number;
  capacitorPowerW: number;
  inductorPowerW: number;
  powerBalanceErrorW: number;
  energyBalanceErrorJ: number;
};

const TWO_PI = 2 * Math.PI;

const assertFinitePositive = (value: number, name: string): void => {
  if (!Number.isFinite(value) || value <= 0) {
    throw new RangeError(`${name} must be a positive finite number`);
  }
};

const snapUnitTrig = (value: number): number => {
  if (Math.abs(value) < 1e-12) return 0;
  if (Math.abs(1 - Math.abs(value)) < 1e-12) return Math.sign(value);
  return value;
};

/** Ideal zero-resistance series LC oscillation from q(0)=q0>0 and i(0)=0. */
export function seniorIdealLcOscillationState(
  inductanceH: number,
  capacitanceF: number,
  initialChargeC: number,
  progress: number,
): SeniorIdealLcOscillationState {
  assertFinitePositive(inductanceH, 'inductance');
  assertFinitePositive(capacitanceF, 'capacitance');
  assertFinitePositive(initialChargeC, 'initial charge');
  if (!Number.isFinite(progress) || progress < 0 || progress > 1) {
    throw new RangeError('progress must be a finite number in [0, 1]');
  }

  const lcProduct = inductanceH * capacitanceF;
  if (!Number.isFinite(lcProduct) || lcProduct <= 0) {
    throw new RangeError('LC parameters must produce a positive finite product');
  }
  const angularFrequencyRadPerS = 1 / Math.sqrt(lcProduct);
  const periodS = TWO_PI / angularFrequencyRadPerS;
  const frequencyHz = angularFrequencyRadPerS / TWO_PI;
  const phaseRad = TWO_PI * progress;
  const timeS = periodS * progress;
  if (![angularFrequencyRadPerS, periodS, frequencyHz, phaseRad, timeS].every(Number.isFinite)
    || angularFrequencyRadPerS <= 0 || periodS <= 0 || frequencyHz <= 0) {
    throw new RangeError('LC parameters produce a non-finite frequency, period, or time');
  }

  const cosPhase = snapUnitTrig(Math.cos(phaseRad));
  const sinPhase = snapUnitTrig(Math.sin(phaseRad));
  const chargeC = initialChargeC * cosPhase;
  const currentAmplitudeA = angularFrequencyRadPerS * initialChargeC;
  const currentFraction = snapUnitTrig(-sinPhase);
  const currentA = currentAmplitudeA * currentFraction;
  const currentDerivativeAperS = -(angularFrequencyRadPerS ** 2) * chargeC;
  const capacitorVoltageV = chargeC / capacitanceF;
  const inductorVoltageV = inductanceH * currentDerivativeAperS;
  const initialEnergyJ = (initialChargeC * initialChargeC) / (2 * capacitanceF);
  const capacitorEnergyJ = (chargeC * chargeC) / (2 * capacitanceF);
  const inductorEnergyJ = (inductanceH * currentA * currentA) / 2;
  const capacitorEnergyFraction = cosPhase * cosPhase;
  const inductorEnergyFraction = sinPhase * sinPhase;
  const capacitorPowerW = capacitorVoltageV * currentA;
  const inductorPowerW = inductorVoltageV * currentA;
  const powerBalanceErrorW = capacitorPowerW + inductorPowerW;
  const energyBalanceErrorJ = capacitorEnergyJ + inductorEnergyJ - initialEnergyJ;
  const result = {
    inductanceH,
    capacitanceF,
    initialChargeC,
    angularFrequencyRadPerS,
    frequencyHz,
    periodS,
    timeS,
    phaseRad,
    chargeC,
    chargeFraction: cosPhase,
    currentA,
    currentAmplitudeA,
    currentFraction,
    capacitorVoltageV,
    inductorVoltageV,
    initialEnergyJ,
    capacitorEnergyJ,
    inductorEnergyJ,
    capacitorEnergyFraction,
    inductorEnergyFraction,
    capacitorPowerW,
    inductorPowerW,
    powerBalanceErrorW,
    energyBalanceErrorJ,
  };

  if (Object.values(result).some((value) => !Number.isFinite(value))
    || initialEnergyJ <= 0 || currentAmplitudeA <= 0) {
    throw new RangeError('LC result is outside the finite numeric range');
  }
  return result;
}
