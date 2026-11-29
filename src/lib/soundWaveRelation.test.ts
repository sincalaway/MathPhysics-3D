import { describe, expect, it } from 'vitest';
import { soundWaveRelationState } from './soundWaveRelation';

describe('soundWaveRelationState', () => {
  it('calculates wavelength for the default air example', () => {
    expect(soundWaveRelationState(343, 500)).toEqual({
      soundSpeedMPerS: 343,
      frequencyHz: 500,
      wavelengthM: 0.686,
    });
  });

  it('keeps source frequency and calculates a longer wavelength for faster water sound', () => {
    expect(soundWaveRelationState(1480, 500)).toEqual({
      soundSpeedMPerS: 1480,
      frequencyHz: 500,
      wavelengthM: 2.96,
    });
  });

  it('shows the inverse frequency relationship at fixed sound speed', () => {
    const lowFrequency = soundWaveRelationState(343, 200);
    const highFrequency = soundWaveRelationState(343, 1000);
    expect(lowFrequency.wavelengthM).toBeCloseTo(1.715);
    expect(highFrequency.wavelengthM).toBeCloseTo(0.343);
    expect(lowFrequency.wavelengthM / highFrequency.wavelengthM).toBeCloseTo(5);
  });

  it.each([0, -1, Number.NaN, Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY])(
    'rejects invalid sound speed %s',
    (soundSpeedMPerS) => {
      expect(() => soundWaveRelationState(soundSpeedMPerS, 500)).toThrow(RangeError);
    },
  );

  it.each([0, -1, Number.NaN, Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY])(
    'rejects invalid frequency %s',
    (frequencyHz) => {
      expect(() => soundWaveRelationState(343, frequencyHz)).toThrow(RangeError);
    },
  );

  it('rejects a wavelength that underflows to zero', () => {
    expect(() => soundWaveRelationState(Number.MIN_VALUE, Number.MAX_VALUE)).toThrow(RangeError);
  });
});
