export type DopplerEffectInput = {
  soundSpeedMPerS: number;
  sourceFrequencyHz: number;
  sourceVelocityMPerS: number;
  observerVelocityMPerS: number;
};

export type DopplerEffectState = {
  stationarySourceWavelengthM: number;
  forwardWavelengthM: number;
  observerRelativeWaveSpeedMPerS: number;
  observedFrequencyHz: number;
  frequencyShiftHz: number;
  frequencyRatio: number;
};

export function dopplerEffectState({
  soundSpeedMPerS,
  sourceFrequencyHz,
  sourceVelocityMPerS,
  observerVelocityMPerS,
}: DopplerEffectInput): DopplerEffectState {
  const inputs = [soundSpeedMPerS, sourceFrequencyHz, sourceVelocityMPerS, observerVelocityMPerS];
  if (inputs.some((value) => !Number.isFinite(value))) {
    throw new RangeError('多普勒模型的输入必须为有限数值。');
  }
  if (soundSpeedMPerS <= 0 || sourceFrequencyHz <= 0) {
    throw new RangeError('声速与声源频率必须为正数。');
  }
  if (Math.abs(sourceVelocityMPerS) >= soundSpeedMPerS) {
    throw new RangeError('本模型仅适用于亚声速声源；声源速率必须小于声速。');
  }
  if (Math.abs(observerVelocityMPerS) >= soundSpeedMPerS) {
    throw new RangeError('本模型仅适用于亚声速观察者；观察者速率必须小于声速。');
  }

  const stationarySourceWavelengthM = soundSpeedMPerS / sourceFrequencyHz;
  const forwardWavelengthM = (soundSpeedMPerS - sourceVelocityMPerS) / sourceFrequencyHz;
  const observerRelativeWaveSpeedMPerS = soundSpeedMPerS - observerVelocityMPerS;
  const observedFrequencyHz = observerRelativeWaveSpeedMPerS / forwardWavelengthM;

  return {
    stationarySourceWavelengthM,
    forwardWavelengthM,
    observerRelativeWaveSpeedMPerS,
    observedFrequencyHz,
    frequencyShiftHz: observedFrequencyHz - sourceFrequencyHz,
    frequencyRatio: observedFrequencyHz / sourceFrequencyHz,
  };
}
