export type SeniorUnderdampedSeriesRlcState = {
  inductanceH: number;
  capacitanceF: number;
  resistanceOhm: number;
  initialChargeC: number;
  dampingRatePerS: number;
  undampedAngularFrequencyRadPerS: number;
  dampedAngularFrequencyRadPerS: number;
  dampedFrequencyHz: number;
  dampedPeriodS: number;
  dampingRatio: number;
  timeS: number;
  phaseRad: number;
  chargeC: number;
  chargeFraction: number;
  currentA: number;
  currentEnvelopeA: number;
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

const TWO_PI = 2 * Math.PI;
const DISPLAYED_DAMPED_CYCLES = 5;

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

/** Underdamped unforced series RLC response from q(0)=Q0>0 and i(0)=q'(0)=0. */
export function seniorUnderdampedSeriesRlcState(
  inductanceH: number,
  capacitanceF: number,
  resistanceOhm: number,
  initialChargeC: number,
  progress: number,
): SeniorUnderdampedSeriesRlcState {
  assertFinitePositive(inductanceH, 'inductance');
  assertFinitePositive(capacitanceF, 'capacitance');
  assertFinitePositive(resistanceOhm, 'resistance');
  assertFinitePositive(initialChargeC, 'initial charge');
  if (!Number.isFinite(progress) || progress < 0 || progress > 1) {
    throw new RangeError('progress must be a finite number in [0, 1]');
  }

  const lcProduct = inductanceH * capacitanceF;
  if (!Number.isFinite(lcProduct) || lcProduct <= 0) {
    throw new RangeError('RLC parameters must produce a positive finite LC product');
  }
  const undampedAngularFrequencyRadPerS = 1 / Math.sqrt(lcProduct);
  const dampingRatePerS = resistanceOhm / (2 * inductanceH);
  const undampedAngularFrequencySquared = undampedAngularFrequencyRadPerS ** 2;
  const dampingRateSquared = dampingRatePerS ** 2;
  const dampedAngularFrequencySquared = undampedAngularFrequencySquared - dampingRateSquared;
  if (![undampedAngularFrequencyRadPerS, dampingRatePerS, undampedAngularFrequencySquared, dampingRateSquared, dampedAngularFrequencySquared].every(Number.isFinite)
    || undampedAngularFrequencyRadPerS <= 0 || dampingRatePerS <= 0 || dampedAngularFrequencySquared <= 0) {
    throw new RangeError('RLC parameters must produce a finite, strictly underdamped response');
  }

  const dampedAngularFrequencyRadPerS = Math.sqrt(dampedAngularFrequencySquared);
  const dampedPeriodS = TWO_PI / dampedAngularFrequencyRadPerS;
  const dampedFrequencyHz = dampedAngularFrequencyRadPerS / TWO_PI;
  const timeS = DISPLAYED_DAMPED_CYCLES * dampedPeriodS * progress;
  const phaseRad = TWO_PI * DISPLAYED_DAMPED_CYCLES * progress;
  if (![dampedAngularFrequencyRadPerS, dampedPeriodS, dampedFrequencyHz, timeS, phaseRad].every(Number.isFinite)
    || dampedAngularFrequencyRadPerS <= 0 || dampedPeriodS <= 0 || dampedFrequencyHz <= 0) {
    throw new RangeError('RLC parameters produce a non-finite frequency, period, or time');
  }

  const decay = Math.exp(-dampingRatePerS * timeS);
  const cosine = snapUnitTrig(Math.cos(phaseRad));
  const sine = snapUnitTrig(Math.sin(phaseRad));
  const chargeC = initialChargeC * decay * (cosine + (dampingRatePerS / dampedAngularFrequencyRadPerS) * sine);
  const currentEnvelopeA = initialChargeC * (undampedAngularFrequencySquared / dampedAngularFrequencyRadPerS);
  const currentFraction = snapUnitTrig(-decay * sine);
  const currentA = currentEnvelopeA * currentFraction;
  const chargeAccelerationCPerS2 = -2 * dampingRatePerS * currentA - undampedAngularFrequencySquared * chargeC;
  const capacitorVoltageV = chargeC / capacitanceF;
  const resistorVoltageV = resistanceOhm * currentA;
  const inductorVoltageV = inductanceH * chargeAccelerationCPerS2;
  const initialEnergyJ = (initialChargeC * initialChargeC) / (2 * capacitanceF);
  const capacitorEnergyJ = (chargeC * chargeC) / (2 * capacitanceF);
  const inductorEnergyJ = (inductanceH * currentA * currentA) / 2;
  const storedEnergyJ = capacitorEnergyJ + inductorEnergyJ;
  const rawDissipatedEnergyJ = initialEnergyJ - storedEnergyJ;
  const dissipatedEnergyJ = Math.min(initialEnergyJ, Math.max(0, rawDissipatedEnergyJ));
  const capacitorEnergyFraction = capacitorEnergyJ / initialEnergyJ;
  const inductorEnergyFraction = inductorEnergyJ / initialEnergyJ;
  const storedEnergyFraction = storedEnergyJ / initialEnergyJ;
  const dissipatedEnergyFraction = dissipatedEnergyJ / initialEnergyJ;
  const resistorPowerW = resistanceOhm * currentA * currentA;
  const capacitorPowerW = capacitorVoltageV * currentA;
  const inductorPowerW = inductorVoltageV * currentA;
  const powerBalanceErrorW = capacitorPowerW + inductorPowerW + resistorPowerW;
  const energyBalanceErrorJ = storedEnergyJ + dissipatedEnergyJ - initialEnergyJ;
  const dampingRatio = dampingRatePerS / undampedAngularFrequencyRadPerS;

  const result = {
    inductanceH,
    capacitanceF,
    resistanceOhm,
    initialChargeC,
    dampingRatePerS,
    undampedAngularFrequencyRadPerS,
    dampedAngularFrequencyRadPerS,
    dampedFrequencyHz,
    dampedPeriodS,
    dampingRatio,
    timeS,
    phaseRad,
    chargeC,
    chargeFraction: chargeC / initialChargeC,
    currentA,
    currentEnvelopeA,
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

  if (Object.values(result).some((value) => !Number.isFinite(value))
    || initialEnergyJ <= 0 || currentEnvelopeA <= 0) {
    throw new RangeError('RLC result is outside the finite numeric range');
  }
  return result;
}
