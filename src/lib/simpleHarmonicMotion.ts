export type SimpleHarmonicMotionState = {
  amplitudeM: number;
  massKg: number;
  springConstantNPerM: number;
  angularFrequencyRadPerS: number;
  periodS: number;
  progress: number;
  timeS: number;
  positionM: number;
  velocityMPerS: number;
  accelerationMPerS2: number;
};

export function simpleHarmonicMotionState(
  amplitudeM: number,
  massKg: number,
  springConstantNPerM: number,
  progress: number,
): SimpleHarmonicMotionState {
  if (![amplitudeM, massKg, springConstantNPerM, progress].every(Number.isFinite)
    || amplitudeM <= 0 || massKg <= 0 || springConstantNPerM <= 0 || progress < 0 || progress > 1) {
    throw new RangeError('振幅、质量和劲度系数必须为正，进度必须在 0 到 1 之间');
  }
  const angularFrequencyRadPerS = Math.sqrt(springConstantNPerM / massKg);
  const periodS = 2 * Math.PI / angularFrequencyRadPerS;
  const timeS = periodS * progress;
  const phase = angularFrequencyRadPerS * timeS;
  const positionM = amplitudeM * Math.cos(phase);
  const velocityMPerS = -amplitudeM * angularFrequencyRadPerS * Math.sin(phase);
  const accelerationMPerS2 = -(angularFrequencyRadPerS ** 2) * positionM;
  const cleanZero = (value: number, scale: number) => scale !== 0 && Number.isFinite(scale) && Math.abs(value / scale) <= 16 * Number.EPSILON ? 0 : value;
  const results = [angularFrequencyRadPerS, periodS, timeS, positionM, velocityMPerS, accelerationMPerS2];
  if (!results.every(Number.isFinite)) throw new RangeError('简谐运动模型计算结果超出有限数值范围');
  return { amplitudeM, massKg, springConstantNPerM, angularFrequencyRadPerS, periodS, progress, timeS, positionM: cleanZero(positionM, amplitudeM), velocityMPerS: cleanZero(velocityMPerS, amplitudeM * angularFrequencyRadPerS), accelerationMPerS2: cleanZero(accelerationMPerS2, amplitudeM * angularFrequencyRadPerS ** 2) };
}
