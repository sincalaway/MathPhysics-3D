export type StandingWaveStringState = {
  lengthM: number;
  tensionN: number;
  linearDensityKgPerM: number;
  amplitudeM: number;
  mode: number;
  progress: number;
  waveSpeedMPerS: number;
  wavelengthM: number;
  frequencyHz: number;
  angularFrequencyRadPerS: number;
  timeS: number;
  displacementM: number;
  maximumStandingAmplitudeM: number;
};

export function standingWaveStringState(
  lengthM: number,
  tensionN: number,
  linearDensityKgPerM: number,
  amplitudeM: number,
  mode: number,
  progress: number,
): StandingWaveStringState {
  if (![lengthM, tensionN, linearDensityKgPerM, amplitudeM, mode, progress].every(Number.isFinite)
    || lengthM <= 0 || tensionN <= 0 || linearDensityKgPerM <= 0 || amplitudeM < 0
    || !Number.isInteger(mode) || mode < 1 || mode > 6 || progress < 0 || progress > 1) {
    throw new RangeError('弦长、张力和线密度须为正，振幅须非负，模式须为 1…6，进度须在 0…1');
  }
  const waveSpeedMPerS = Math.sqrt(tensionN / linearDensityKgPerM);
  const wavelengthM = (2 * lengthM) / mode;
  const frequencyHz = waveSpeedMPerS / wavelengthM;
  const angularFrequencyRadPerS = 2 * Math.PI * frequencyHz;
  const timeS = progress / frequencyHz;
  const displacementM = 2 * amplitudeM * Math.sin((mode * Math.PI) / lengthM * (lengthM / 2)) * Math.cos(angularFrequencyRadPerS * timeS);
  const maximumStandingAmplitudeM = 2 * amplitudeM;
  return { lengthM, tensionN, linearDensityKgPerM, amplitudeM, mode, progress, waveSpeedMPerS, wavelengthM, frequencyHz, angularFrequencyRadPerS, timeS, displacementM, maximumStandingAmplitudeM };
}

export function standingWaveDisplacement(state: StandingWaveStringState, xM: number): number {
  if (!Number.isFinite(xM) || xM < 0 || xM > state.lengthM) throw new RangeError('位置须在弦段 0…L 内');
  return 2 * state.amplitudeM * Math.sin((state.mode * Math.PI * xM) / state.lengthM) * Math.cos(state.angularFrequencyRadPerS * state.timeS);
}
