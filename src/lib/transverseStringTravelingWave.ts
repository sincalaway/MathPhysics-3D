export type PropagationSign = -1 | 1;

export type TransverseStringTravelingWaveInput = {
  amplitudeM: number;
  wavelengthM: number;
  frequencyHz: number;
  linearDensityKgPerM: number;
  direction: PropagationSign;
  progress: number;
  positionM: number;
};

export type TransverseStringTravelingWaveState = TransverseStringTravelingWaveInput & {
  timeS: number;
  waveNumberRadPerM: number;
  angularFrequencyRadPerS: number;
  phaseRad: number;
  signedPhaseSpeedMPerS: number;
  phaseSpeedMPerS: number;
  stringTensionN: number;
  displacementM: number;
  transverseVelocityMPerS: number;
  transverseAccelerationMPerS2: number;
  spatialSlope: number;
};

const STRING_LENGTH_IN_WAVELENGTHS = 3;

function assertPosition(positionM: number, wavelengthM: number): void {
  if (!Number.isFinite(positionM) || positionM < 0 || positionM > STRING_LENGTH_IN_WAVELENGTHS * wavelengthM) {
    throw new RangeError('观察坐标 x 须位于弦段 0…3λ 内');
  }
}

export function transverseStringTravelingWaveDisplacement(
  amplitudeM: number,
  wavelengthM: number,
  frequencyHz: number,
  direction: PropagationSign,
  progress: number,
  positionM: number,
): number {
  if (![amplitudeM, wavelengthM, frequencyHz, progress].every(Number.isFinite)
    || amplitudeM < 0 || wavelengthM <= 0 || frequencyHz <= 0 || progress < 0 || progress > 1
    || (direction !== 1 && direction !== -1)) {
    throw new RangeError('振幅须非负，波长和频率须为正，方向须为 ±1，进度须在 0…1');
  }
  assertPosition(positionM, wavelengthM);
  const waveNumberRadPerM = (2 * Math.PI) / wavelengthM;
  const angularFrequencyRadPerS = 2 * Math.PI * frequencyHz;
  const timeS = progress / frequencyHz;
  const phaseRad = waveNumberRadPerM * positionM - direction * angularFrequencyRadPerS * timeS;
  return amplitudeM * Math.sin(phaseRad);
}

export function transverseStringTravelingWaveState(input: TransverseStringTravelingWaveInput): TransverseStringTravelingWaveState {
  const { amplitudeM, wavelengthM, frequencyHz, linearDensityKgPerM, direction, progress, positionM } = input;
  if (![amplitudeM, wavelengthM, frequencyHz, linearDensityKgPerM, progress].every(Number.isFinite)
    || amplitudeM < 0 || wavelengthM <= 0 || frequencyHz <= 0 || linearDensityKgPerM <= 0
    || progress < 0 || progress > 1 || (direction !== 1 && direction !== -1)) {
    throw new RangeError('振幅须非负，波长、频率和线密度须为正，方向须为 ±1，进度须在 0…1');
  }
  assertPosition(positionM, wavelengthM);

  const timeS = progress / frequencyHz;
  const waveNumberRadPerM = (2 * Math.PI) / wavelengthM;
  const angularFrequencyRadPerS = 2 * Math.PI * frequencyHz;
  const phaseRad = waveNumberRadPerM * positionM - direction * angularFrequencyRadPerS * timeS;
  const phaseSpeedMPerS = wavelengthM * frequencyHz;
  const displacementM = amplitudeM === 0 ? 0 : amplitudeM * Math.sin(phaseRad);
  const transverseVelocityMPerS = amplitudeM === 0 ? 0 : -direction * amplitudeM * angularFrequencyRadPerS * Math.cos(phaseRad);
  const transverseAccelerationMPerS2 = displacementM === 0 ? 0 : -(angularFrequencyRadPerS ** 2) * displacementM;
  const spatialSlope = amplitudeM === 0 ? 0 : amplitudeM * waveNumberRadPerM * Math.cos(phaseRad);
  const stringTensionN = linearDensityKgPerM * phaseSpeedMPerS ** 2;

  return {
    ...input,
    timeS,
    waveNumberRadPerM,
    angularFrequencyRadPerS,
    phaseRad,
    signedPhaseSpeedMPerS: direction * phaseSpeedMPerS,
    phaseSpeedMPerS,
    stringTensionN,
    displacementM,
    transverseVelocityMPerS,
    transverseAccelerationMPerS2,
    spatialSlope,
  };
}
