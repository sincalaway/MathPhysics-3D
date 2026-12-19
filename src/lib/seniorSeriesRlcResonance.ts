export interface SeniorSeriesRlcResonanceParameters {
  inductanceH: number;
  capacitanceF: number;
  resistanceOhm: number;
  sourceVoltageRmsV: number;
  frequencyRatio: number;
}

export interface SeniorSeriesRlcResonanceState {
  resonantAngularFrequencyRadPerS: number;
  resonantFrequencyHz: number;
  angularFrequencyRadPerS: number;
  frequencyHz: number;
  periodS: number;
  timeS: number;
  phaseRad: number;
  frequencyRatio: number;
  characteristicImpedanceOhm: number;
  inductiveReactanceOhm: number;
  capacitiveReactanceOhm: number;
  netReactanceOhm: number;
  impedanceOhm: number;
  currentRmsA: number;
  resonantCurrentRmsA: number;
  currentPeakA: number;
  phaseAngleRad: number;
  powerFactor: number;
  averagePowerW: number;
  resistorVoltageRmsV: number;
  inductorVoltageRmsV: number;
  capacitorVoltageRmsV: number;
  sourceVoltageInstantaneousV: number;
  currentInstantaneousA: number;
  resistorVoltageInstantaneousV: number;
  inductorVoltageInstantaneousV: number;
  capacitorVoltageInstantaneousV: number;
  instantaneousKvlErrorV: number;
}

const finite = (value: number) => Number.isFinite(value);
const stableSin = (value: number) => {
  const result = Math.sin(value);
  return Math.abs(result) < 1e-14 ? 0 : result;
};
const stableCos = (value: number) => {
  const result = Math.cos(value);
  return Math.abs(result) < 1e-14 ? 0 : result;
};

/**
 * Ideal, sinusoidally driven series RLC in sinusoidal steady state.
 * The source voltage is the phase reference: i(t)=√2 I_rms sin(ωt−φ),
 * where φ=atan2(X_L−X_C, R). Positive φ is inductive; negative φ is capacitive.
 */
export function seniorSeriesRlcResonanceState(
  parameters: SeniorSeriesRlcResonanceParameters,
  phaseProgress: number,
): SeniorSeriesRlcResonanceState {
  const { inductanceH, capacitanceF, resistanceOhm, sourceVoltageRmsV, frequencyRatio } = parameters;
  const values = [inductanceH, capacitanceF, resistanceOhm, sourceVoltageRmsV, frequencyRatio, phaseProgress];
  if (!values.every(finite) || inductanceH <= 0 || capacitanceF <= 0 || resistanceOhm <= 0
    || sourceVoltageRmsV <= 0 || frequencyRatio <= 0 || phaseProgress < 0 || phaseProgress > 1) {
    throw new RangeError('RLC steady-state parameters must be finite and positive, with phase progress in [0, 1]');
  }

  const inductanceCapacitanceProduct = inductanceH * capacitanceF;
  if (!finite(inductanceCapacitanceProduct) || inductanceCapacitanceProduct <= 0) {
    throw new RangeError('LC product is outside the representable range');
  }
  const resonantAngularFrequencyRadPerS = 1 / Math.sqrt(inductanceCapacitanceProduct);
  const resonantFrequencyHz = resonantAngularFrequencyRadPerS / (2 * Math.PI);
  const angularFrequencyRadPerS = frequencyRatio * resonantAngularFrequencyRadPerS;
  const frequencyHz = angularFrequencyRadPerS / (2 * Math.PI);
  const periodS = 1 / frequencyHz;
  const characteristicImpedanceOhm = Math.sqrt(inductanceH / capacitanceF);
  if (![resonantAngularFrequencyRadPerS, resonantFrequencyHz, angularFrequencyRadPerS, frequencyHz, periodS, characteristicImpedanceOhm].every(finite)
    || frequencyHz <= 0 || periodS <= 0 || characteristicImpedanceOhm <= 0) {
    throw new RangeError('RLC frequency or characteristic impedance is outside the representable range');
  }

  // These equivalent forms make X_L−X_C exactly zero for frequencyRatio=1.
  const inductiveReactanceOhm = frequencyRatio * characteristicImpedanceOhm;
  const capacitiveReactanceOhm = characteristicImpedanceOhm / frequencyRatio;
  const netReactanceOhm = characteristicImpedanceOhm * (frequencyRatio - 1 / frequencyRatio);
  const impedanceOhm = Math.hypot(resistanceOhm, netReactanceOhm);
  const currentRmsA = sourceVoltageRmsV / impedanceOhm;
  const resonantCurrentRmsA = sourceVoltageRmsV / resistanceOhm;
  const currentPeakA = Math.SQRT2 * currentRmsA;
  const phaseAngleRad = Math.atan2(netReactanceOhm, resistanceOhm);
  const powerFactor = resistanceOhm / impedanceOhm;
  const averagePowerW = currentRmsA * currentRmsA * resistanceOhm;
  const resistorVoltageRmsV = currentRmsA * resistanceOhm;
  const inductorVoltageRmsV = currentRmsA * inductiveReactanceOhm;
  const capacitorVoltageRmsV = currentRmsA * capacitiveReactanceOhm;
  if (![inductiveReactanceOhm, capacitiveReactanceOhm, netReactanceOhm, impedanceOhm, currentRmsA,
    resonantCurrentRmsA, currentPeakA, phaseAngleRad, powerFactor, averagePowerW, resistorVoltageRmsV,
    inductorVoltageRmsV, capacitorVoltageRmsV].every(finite)
    || impedanceOhm <= 0 || currentRmsA <= 0 || powerFactor <= 0) {
    throw new RangeError('RLC steady-state values are outside the representable range');
  }

  const phaseRad = 2 * Math.PI * phaseProgress;
  const currentPhaseRad = phaseRad - phaseAngleRad;
  const sourcePeakV = Math.SQRT2 * sourceVoltageRmsV;
  const sourceVoltageInstantaneousV = sourcePeakV * stableSin(phaseRad);
  const currentInstantaneousA = currentPeakA * stableSin(currentPhaseRad);
  const resistorVoltageInstantaneousV = currentInstantaneousA * resistanceOhm;
  const inductorVoltageInstantaneousV = currentPeakA * inductiveReactanceOhm * stableCos(currentPhaseRad);
  const capacitorVoltageInstantaneousV = -currentPeakA * capacitiveReactanceOhm * stableCos(currentPhaseRad);
  const rawInstantaneousKvlErrorV = resistorVoltageInstantaneousV + inductorVoltageInstantaneousV
    + capacitorVoltageInstantaneousV - sourceVoltageInstantaneousV;
  const kvlToleranceV = Math.max(1, Math.abs(sourceVoltageInstantaneousV),
    Math.abs(resistorVoltageInstantaneousV) + Math.abs(inductorVoltageInstantaneousV) + Math.abs(capacitorVoltageInstantaneousV)) * 1e-12;
  const instantaneousKvlErrorV = Math.abs(rawInstantaneousKvlErrorV) <= kvlToleranceV ? 0 : rawInstantaneousKvlErrorV;
  const timeS = phaseProgress * periodS;
  if (![sourceVoltageInstantaneousV, currentInstantaneousA, resistorVoltageInstantaneousV,
    inductorVoltageInstantaneousV, capacitorVoltageInstantaneousV, instantaneousKvlErrorV, timeS].every(finite)) {
    throw new RangeError('RLC instantaneous values are outside the representable range');
  }

  return {
    resonantAngularFrequencyRadPerS,
    resonantFrequencyHz,
    angularFrequencyRadPerS,
    frequencyHz,
    periodS,
    timeS,
    phaseRad,
    frequencyRatio,
    characteristicImpedanceOhm,
    inductiveReactanceOhm,
    capacitiveReactanceOhm,
    netReactanceOhm,
    impedanceOhm,
    currentRmsA,
    resonantCurrentRmsA,
    currentPeakA,
    phaseAngleRad,
    powerFactor,
    averagePowerW,
    resistorVoltageRmsV,
    inductorVoltageRmsV,
    capacitorVoltageRmsV,
    sourceVoltageInstantaneousV,
    currentInstantaneousA,
    resistorVoltageInstantaneousV,
    inductorVoltageInstantaneousV,
    capacitorVoltageInstantaneousV,
    instantaneousKvlErrorV,
  };
}
