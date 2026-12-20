export const BOLTZMANN_CONSTANT_J_PER_K = 1.380649e-23;
export const AVOGADRO_CONSTANT_PER_MOL = 6.02214076e23;
export const MOLAR_GAS_CONSTANT_J_PER_MOL_K = BOLTZMANN_CONSTANT_J_PER_K * AVOGADRO_CONSTANT_PER_MOL;
export const KINETIC_GAS_AMOUNT_MOL = 0.5;
export const KINETIC_GAS_DEFAULT_TEMPERATURE_K = 300;
export const KINETIC_GAS_DEFAULT_MOLAR_MASS_G_PER_MOL = 28;
export const KINETIC_GAS_DEFAULT_VOLUME_L = 10;

export interface IdealGasKineticInput {
  temperatureK: number;
  molarMassGPerMol: number;
  volumeL: number;
  amountMol?: number;
}

export interface IdealGasKineticState {
  amountMol: number;
  temperatureK: number;
  molarMassGPerMol: number;
  molarMassKgPerMol: number;
  volumeL: number;
  volumeM3: number;
  moleculeCount: number;
  molecularMassKg: number;
  numberDensityPerM3: number;
  massDensityKgPerM3: number;
  rmsSpeedMPerS: number;
  rmsSpeedFromMolecularMassMPerS: number;
  meanTranslationalKineticEnergyJ: number;
  meanTranslationalKineticEnergyFromSpeedJ: number;
  pressureFromKineticTheoryPa: number;
  pressureFromIdealGasLawPa: number;
  pressureFromKineticTheoryKPa: number;
  pressureFromIdealGasLawKPa: number;
}

function requirePositiveFinite(value: number, name: string): void {
  if (!Number.isFinite(value) || value <= 0) {
    throw new RangeError(`${name} must be a positive finite number`);
  }
}

export function idealGasKineticState({
  temperatureK,
  molarMassGPerMol,
  volumeL,
  amountMol = KINETIC_GAS_AMOUNT_MOL,
}: IdealGasKineticInput): IdealGasKineticState {
  requirePositiveFinite(temperatureK, 'temperatureK');
  requirePositiveFinite(molarMassGPerMol, 'molarMassGPerMol');
  requirePositiveFinite(volumeL, 'volumeL');
  requirePositiveFinite(amountMol, 'amountMol');

  const molarMassKgPerMol = molarMassGPerMol / 1000;
  const volumeM3 = volumeL / 1000;
  const moleculeCount = amountMol * AVOGADRO_CONSTANT_PER_MOL;
  const molecularMassKg = molarMassKgPerMol / AVOGADRO_CONSTANT_PER_MOL;
  const numberDensityPerM3 = moleculeCount / volumeM3;
  const massDensityKgPerM3 = amountMol * molarMassKgPerMol / volumeM3;
  const rmsSpeedMPerS = Math.sqrt(3 * MOLAR_GAS_CONSTANT_J_PER_MOL_K * temperatureK / molarMassKgPerMol);
  const rmsSpeedFromMolecularMassMPerS = Math.sqrt(3 * BOLTZMANN_CONSTANT_J_PER_K * temperatureK / molecularMassKg);
  const meanTranslationalKineticEnergyJ = 1.5 * BOLTZMANN_CONSTANT_J_PER_K * temperatureK;
  const meanTranslationalKineticEnergyFromSpeedJ = 0.5 * molecularMassKg * rmsSpeedMPerS ** 2;
  const pressureFromKineticTheoryPa = massDensityKgPerM3 * rmsSpeedMPerS ** 2 / 3;
  const pressureFromIdealGasLawPa = amountMol * MOLAR_GAS_CONSTANT_J_PER_MOL_K * temperatureK / volumeM3;
  const derivedValues = [
    molarMassKgPerMol,
    volumeM3,
    moleculeCount,
    molecularMassKg,
    numberDensityPerM3,
    massDensityKgPerM3,
    rmsSpeedMPerS,
    rmsSpeedFromMolecularMassMPerS,
    meanTranslationalKineticEnergyJ,
    meanTranslationalKineticEnergyFromSpeedJ,
    pressureFromKineticTheoryPa,
    pressureFromIdealGasLawPa,
  ];
  if (derivedValues.some((value) => !Number.isFinite(value) || value <= 0)) {
    throw new RangeError('ideal-gas kinetic state is outside the finite numeric range');
  }

  return {
    amountMol,
    temperatureK,
    molarMassGPerMol,
    molarMassKgPerMol,
    volumeL,
    volumeM3,
    moleculeCount,
    molecularMassKg,
    numberDensityPerM3,
    massDensityKgPerM3,
    rmsSpeedMPerS,
    rmsSpeedFromMolecularMassMPerS,
    meanTranslationalKineticEnergyJ,
    meanTranslationalKineticEnergyFromSpeedJ,
    pressureFromKineticTheoryPa,
    pressureFromIdealGasLawPa,
    pressureFromKineticTheoryKPa: pressureFromKineticTheoryPa / 1000,
    pressureFromIdealGasLawKPa: pressureFromIdealGasLawPa / 1000,
  };
}
