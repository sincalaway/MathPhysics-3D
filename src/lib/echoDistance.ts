export type EchoDistanceState = {
  soundSpeedMPerS: number;
  echoTimeS: number;
  roundTripDistanceM: number;
  oneWayDistanceM: number;
};

export function echoDistanceState(
  soundSpeedMPerS: number,
  echoTimeS: number,
): EchoDistanceState {
  if (!Number.isFinite(soundSpeedMPerS) || soundSpeedMPerS <= 0) {
    throw new RangeError('Sound speed must be finite and greater than zero.');
  }

  if (!Number.isFinite(echoTimeS) || echoTimeS < 0) {
    throw new RangeError('Echo time must be finite and non-negative.');
  }

  const roundTripDistanceM = soundSpeedMPerS * echoTimeS;
  const oneWayDistanceM = roundTripDistanceM / 2;

  if (!Number.isFinite(roundTripDistanceM) || !Number.isFinite(oneWayDistanceM)) {
    throw new RangeError('Calculated distance must be finite.');
  }

  return {
    soundSpeedMPerS,
    echoTimeS,
    roundTripDistanceM,
    oneWayDistanceM,
  };
}
