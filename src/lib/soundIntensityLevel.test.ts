import { describe, expect, it } from 'vitest';
import { SOUND_INTENSITY_REFERENCE_W_PER_M2, soundIntensityLevelState } from './soundIntensityLevel';

describe('soundIntensityLevelState', () => {
  it('converts the default 60 dB reference level to intensity at 1 m', () => {
    const state = soundIntensityLevelState(60, 1);
    expect(SOUND_INTENSITY_REFERENCE_W_PER_M2).toBe(1e-12);
    expect(state.referenceIntensityWPerM2).toBeCloseTo(1e-6, 14);
    expect(state.intensityWPerM2).toBeCloseTo(1e-6, 14);
    expect(state.intensityLevelDb).toBeCloseTo(60, 12);
    expect(state.levelChangeDb).toBeCloseTo(0, 12);
  });

  it('reduces intensity by a factor of four when distance doubles', () => {
    const reference = soundIntensityLevelState(60, 1);
    const doubled = soundIntensityLevelState(60, 2);
    expect(doubled.intensityRatioToReference).toBeCloseTo(0.25, 14);
    expect(doubled.intensityWPerM2).toBeCloseTo(reference.intensityWPerM2 / 4, 14);
    expect(doubled.intensityLevelDb).toBeCloseTo(53.9794000867, 10);
    expect(doubled.levelChangeDb).toBeCloseTo(-6.0205999133, 10);
  });

  it('increases intensity and level when the observer moves closer', () => {
    const state = soundIntensityLevelState(60, 0.5);
    expect(state.intensityRatioToReference).toBeCloseTo(4, 14);
    expect(state.intensityWPerM2).toBeCloseTo(4e-6, 14);
    expect(state.intensityLevelDb).toBeCloseTo(66.0205999133, 10);
  });

  it('honors a non-default reference distance', () => {
    const state = soundIntensityLevelState(72, 4, 1);
    expect(state.intensityLevelDb).toBeCloseTo(59.9588001734, 10);
  });

  it.each([
    [Number.NaN, 1, 1],
    [60, 0, 1],
    [60, -1, 1],
    [60, Number.POSITIVE_INFINITY, 1],
    [60, 1, 0],
    [60, 1, Number.NaN],
    [4000, 1, 1],
  ])('rejects invalid or unrepresentable inputs %s, %s, %s', (referenceLevelDb, distanceM, referenceDistanceM) => {
    expect(() => soundIntensityLevelState(referenceLevelDb, distanceM, referenceDistanceM)).toThrow(RangeError);
  });
});
