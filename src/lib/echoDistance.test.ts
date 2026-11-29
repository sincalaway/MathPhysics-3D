import { describe, expect, it } from 'vitest';
import { echoDistanceState } from './echoDistance';

describe('echoDistanceState', () => {
  it('calculates one-way and round-trip distances from the echo time', () => {
    const result = echoDistanceState(343, 0.4);
    expect(result.soundSpeedMPerS).toBe(343);
    expect(result.echoTimeS).toBe(0.4);
    expect(result.roundTripDistanceM).toBeCloseTo(137.2);
    expect(result.oneWayDistanceM).toBeCloseTo(68.6);
  });

  it('allows zero echo time and returns zero distances', () => {
    expect(echoDistanceState(343, 0)).toEqual({
      soundSpeedMPerS: 343,
      echoTimeS: 0,
      roundTripDistanceM: 0,
      oneWayDistanceM: 0,
    });
  });

  it.each([0, -1, Number.NaN, Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY])(
    'rejects invalid sound speed %s',
    (soundSpeedMPerS) => {
      expect(() => echoDistanceState(soundSpeedMPerS, 0.4)).toThrow(RangeError);
    },
  );

  it.each([-1, Number.NaN, Number.POSITIVE_INFINITY, Number.NEGATIVE_INFINITY])(
    'rejects invalid echo time %s',
    (echoTimeS) => {
      expect(() => echoDistanceState(343, echoTimeS)).toThrow(RangeError);
    },
  );

  it('rejects non-finite calculated distances caused by overflow', () => {
    expect(() => echoDistanceState(Number.MAX_VALUE, 2)).toThrow(RangeError);
  });
});
