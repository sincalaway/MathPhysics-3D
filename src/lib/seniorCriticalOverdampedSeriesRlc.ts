export type SeniorCriticalOverdampedSeriesRlcState = {
  inductanceH: number;
  capacitanceF: number;
  dampingRatio: number;
  resistanceOhm: number;
  initialChargeC: number;
  dampingRatePerS: number;
  undampedAngularFrequencyRadPerS: number;
  overdampedRatePerS: number;
  slowDecayRatePerS: number;
  slowTimeConstantS: number;
  timeWindowS: number;
  timeS: number;
  regime: 'critical' | 'overdamped';
  chargeC: number;
  chargeFraction: number;
  currentA: number;
  currentFraction: number;
  capacitorVoltageV: number;
  resistorVoltageV: number;
  inductorVoltageV: number;
  initialEnergyJ: number;
  capacitorEnergyJ: number;
  inductorEnergyJ: number;
  storedEnergyJ: number;
  dissipatedEnergyJ: number;
  capacitorEnergyFraction: number;
  inductorEnergyFraction: number;
  storedEnergyFraction: number;
  dissipatedEnergyFraction: number;
  resistorPowerW: number;
  powerBalanceErrorW: number;
  energyBalanceErrorJ: number;
};

const DISPLAYED_SLOW_TIME_CONSTANTS = 5;

const assertFinitePositive = (value: number, name: string): void => {
  if (!Number.isFinite(value) || value <= 0) {
    throw new RangeError(`${name} must be a positive finite number`);
  }
};

/** Non-oscillatory unforced series RLC response from q(0)=Q0>0 and i(0)=q'(0)=0. */
export function seniorCriticalOverdampedSeriesRlcState(
  inductanceH: number,
  capacitanceF: number,
  dampingRatio: number,
  initialChargeC: number,
  progress: number,
): SeniorCriticalOverdampedSeriesRlcState {
  assertFinitePositive(inductanceH, 'inductance');
  assertFinitePositive(capacitanceF, 'capacitance');
  assertFinitePositive(initialChargeC, 'initial charge');
  if (!Number.isFinite(dampingRatio) || dampingRatio < 1 || dampingRatio > 3) {
    throw new RangeError('damping ratio must be finite and in [1, 3]');
  }
  if (!Number.isFinite(progress) || progress < 0 || progress > 1) {
    throw new RangeError('progress must be a finite number in [0, 1]');
  }

  const lcProduct = inductanceH * capacitanceF;
  const inductanceCapacitanceRatio = inductanceH / capacitanceF;
  if (!Number.isFinite(lcProduct) || lcProduct <= 0
    || !Number.isFinite(inductanceCapacitanceRatio) || inductanceCapacitanceRatio <= 0) {
    throw new RangeError('RLC parameters must produce finite positive LC and L/C values');
  }
  const undampedAngularFrequencyRadPerS = 1 / Math.sqrt(lcProduct);
  const dampingRatePerS = dampingRatio * undampedAngularFrequencyRadPerS;
  const overdampedRatePerS = undampedAngularFrequencyRadPerS * Math.sqrt((dampingRatio - 1) * (dampingRatio + 1));
  // This is γ−α evaluated without subtracting nearly equal numbers.
  const slowDecayRatePerS = undampedAngularFrequencyRadPerS
    / (dampingRatio + Math.sqrt((dampingRatio - 1) * (dampingRatio + 1)));
  const slowTimeConstantS = 1 / slowDecayRatePerS;
  const timeWindowS = DISPLAYED_SLOW_TIME_CONSTANTS * slowTimeConstantS;
  const timeS = timeWindowS * progress;
  const resistanceOhm = 2 * inductanceH * dampingRatePerS;
  const undampedAngularFrequencySquared = undampedAngularFrequencyRadPerS ** 2;

  if (![undampedAngularFrequencyRadPerS, dampingRatePerS, overdampedRatePerS, slowDecayRatePerS,
    slowTimeConstantS, timeWindowS, timeS, resistanceOhm, undampedAngularFrequencySquared].every(Number.isFinite)
    || undampedAngularFrequencyRadPerS <= 0 || dampingRatePerS <= 0 || slowDecayRatePerS <= 0
    || slowTimeConstantS <= 0 || timeWindowS <= 0 || resistanceOhm <= 0) {
    throw new RangeError('RLC parameters produce a non-finite frequency, resistance, or time');
  }

  let chargeFraction: number;
  let currentA: number;
  if (overdampedRatePerS === 0) {
    const decay = Math.exp(-dampingRatePerS * timeS);
    chargeFraction = (1 + dampingRatePerS * timeS) * decay;
    currentA = timeS === 0 ? 0 : -initialChargeC * undampedAngularFrequencySquared * timeS * decay;
  } else {
    const scaledExponentDifference = -Math.expm1(-2 * overdampedRatePerS * timeS);
    const slowDecay = Math.exp(-slowDecayRatePerS * timeS);
    chargeFraction = slowDecay * (1 + (slowDecayRatePerS / (2 * overdampedRatePerS)) * scaledExponentDifference);
    currentA = timeS === 0 ? 0
      : -initialChargeC * undampedAngularFrequencySquared / (2 * overdampedRatePerS)
        * slowDecay * scaledExponentDifference;
  }

  const chargeC = initialChargeC * chargeFraction;
  const currentFraction = currentA / (initialChargeC * undampedAngularFrequencyRadPerS);
  const capacitorVoltageV = chargeC / capacitanceF;
  const resistorVoltageV = resistanceOhm * currentA;
  const chargeAccelerationCPerS2 = -2 * dampingRatePerS * currentA - undampedAngularFrequencySquared * chargeC;
  const inductorVoltageV = inductanceH * chargeAccelerationCPerS2;
  const initialEnergyJ = (initialChargeC * initialChargeC) / (2 * capacitanceF);
  const capacitorEnergyJ = (chargeC * chargeC) / (2 * capacitanceF);
  const inductorEnergyJ = (inductanceH * currentA * currentA) / 2;
  const storedEnergyJ = capacitorEnergyJ + inductorEnergyJ;
  const dissipatedEnergyJ = Math.min(initialEnergyJ, Math.max(0, initialEnergyJ - storedEnergyJ));
  const capacitorEnergyFraction = capacitorEnergyJ / initialEnergyJ;
  const inductorEnergyFraction = inductorEnergyJ / initialEnergyJ;
  const storedEnergyFraction = storedEnergyJ / initialEnergyJ;
  const dissipatedEnergyFraction = dissipatedEnergyJ / initialEnergyJ;
  const resistorPowerW = resistanceOhm * currentA * currentA;
  const powerBalanceErrorW = capacitorVoltageV * currentA + inductorVoltageV * currentA + resistorPowerW;
  const energyBalanceErrorJ = storedEnergyJ + dissipatedEnergyJ - initialEnergyJ;

  const result: SeniorCriticalOverdampedSeriesRlcState = {
    inductanceH,
    capacitanceF,
    dampingRatio,
    resistanceOhm,
    initialChargeC,
    dampingRatePerS,
    undampedAngularFrequencyRadPerS,
    overdampedRatePerS,
    slowDecayRatePerS,
    slowTimeConstantS,
    timeWindowS,
    timeS,
    regime: dampingRatio === 1 ? 'critical' : 'overdamped',
    chargeC,
    chargeFraction,
    currentA,
    currentFraction,
    capacitorVoltageV,
    resistorVoltageV,
    inductorVoltageV,
    initialEnergyJ,
    capacitorEnergyJ,
    inductorEnergyJ,
    storedEnergyJ,
    dissipatedEnergyJ,
    capacitorEnergyFraction,
    inductorEnergyFraction,
    storedEnergyFraction,
    dissipatedEnergyFraction,
    resistorPowerW,
    powerBalanceErrorW,
    energyBalanceErrorJ,
  };

  if (Object.values(result).some((value) => typeof value === 'number' && !Number.isFinite(value))
    || initialEnergyJ <= 0 || chargeFraction < 0 || chargeFraction > 1 + 1e-12) {
    throw new RangeError('RLC result is outside the finite numeric range');
  }
  return result;
}
