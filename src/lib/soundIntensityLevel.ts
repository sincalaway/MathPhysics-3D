export const SOUND_INTENSITY_REFERENCE_W_PER_M2 = 1e-12;

export type SoundIntensityLevelState = {
  referenceLevelDb: number;
  referenceDistanceM: number;
  distanceM: number;
  referenceIntensityWPerM2: number;
  intensityWPerM2: number;
  intensityRatioToReference: number;
  intensityLevelDb: number;
  levelChangeDb: number;
};

export function soundIntensityLevelState(
  referenceLevelDb: number,
  distanceM: number,
  referenceDistanceM = 1,
): SoundIntensityLevelState {
  if (!Number.isFinite(referenceLevelDb)) {
    throw new RangeError('Reference intensity level must be finite.');
  }
  if (!Number.isFinite(distanceM) || distanceM <= 0) {
    throw new RangeError('Observation distance must be finite and positive.');
  }
  if (!Number.isFinite(referenceDistanceM) || referenceDistanceM <= 0) {
    throw new RangeError('Reference distance must be finite and positive.');
  }

  const referenceIntensityWPerM2 = SOUND_INTENSITY_REFERENCE_W_PER_M2 * 10 ** (referenceLevelDb / 10);
  const distanceRatio = referenceDistanceM / distanceM;
  const intensityRatioToReference = distanceRatio ** 2;
  const intensityWPerM2 = referenceIntensityWPerM2 * intensityRatioToReference;
  if (!Number.isFinite(referenceIntensityWPerM2) || referenceIntensityWPerM2 <= 0
    || !Number.isFinite(intensityRatioToReference) || intensityRatioToReference <= 0
    || !Number.isFinite(intensityWPerM2) || intensityWPerM2 <= 0) {
    throw new RangeError('Calculated sound intensity must be finite and positive.');
  }

  const intensityLevelDb = 10 * Math.log10(intensityWPerM2 / SOUND_INTENSITY_REFERENCE_W_PER_M2);
  const levelChangeDb = intensityLevelDb - referenceLevelDb;
  if (!Number.isFinite(intensityLevelDb) || !Number.isFinite(levelChangeDb)) {
    throw new RangeError('Calculated sound intensity level must be finite.');
  }

  return {
    referenceLevelDb,
    referenceDistanceM,
    distanceM,
    referenceIntensityWPerM2,
    intensityWPerM2,
    intensityRatioToReference,
    intensityLevelDb,
    levelChangeDb,
  };
}
