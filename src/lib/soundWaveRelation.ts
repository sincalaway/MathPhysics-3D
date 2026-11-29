export type SoundWaveRelationState = {
  soundSpeedMPerS: number;
  frequencyHz: number;
  wavelengthM: number;
};

export function soundWaveRelationState(soundSpeedMPerS: number, frequencyHz: number): SoundWaveRelationState {
  if (!Number.isFinite(soundSpeedMPerS) || soundSpeedMPerS <= 0) {
    throw new RangeError('Sound speed must be a finite positive number.');
  }
  if (!Number.isFinite(frequencyHz) || frequencyHz <= 0) {
    throw new RangeError('Frequency must be a finite positive number.');
  }

  const wavelengthM = soundSpeedMPerS / frequencyHz;
  if (!Number.isFinite(wavelengthM) || wavelengthM <= 0) {
    throw new RangeError('Calculated wavelength must be finite and positive.');
  }

  return { soundSpeedMPerS, frequencyHz, wavelengthM };
}
