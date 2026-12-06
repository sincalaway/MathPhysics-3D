export type DampingRegime = 'undamped' | 'underdamped' | 'critical' | 'overdamped';

export type DampedHarmonicMotionState = {
  amplitudeM: number;
  massKg: number;
  springConstantNPerM: number;
  dampingCoefficientNsPerM: number;
  progress: number;
  timeS: number;
  naturalAngularFrequencyRadPerS: number;
  dampingRateRadPerS: number;
  criticalDampingCoefficientNsPerM: number;
  dampedAngularFrequencyRadPerS: number | null;
  positionM: number;
  velocityMPerS: number;
  regime: DampingRegime;
};

export function dampedHarmonicMotionState(amplitudeM: number, massKg: number, springConstantNPerM: number, dampingCoefficientNsPerM: number, progress: number, durationS = 2.5): DampedHarmonicMotionState {
  if (![amplitudeM, massKg, springConstantNPerM, dampingCoefficientNsPerM, progress, durationS].every(Number.isFinite)
    || amplitudeM < 0 || massKg <= 0 || springConstantNPerM <= 0 || dampingCoefficientNsPerM < 0 || progress < 0 || progress > 1 || durationS <= 0) {
    throw new RangeError('振幅须为非负，质量、劲度系数和观察时长须为正，阻尼系数与进度须为非负');
  }
  const naturalAngularFrequencyRadPerS = Math.sqrt(springConstantNPerM / massKg);
  const dampingRateRadPerS = dampingCoefficientNsPerM / (2 * massKg);
  const criticalDampingCoefficientNsPerM = 2 * Math.sqrt(massKg * springConstantNPerM);
  const tolerance = 1e-6 * Math.max(1, naturalAngularFrequencyRadPerS);
  const difference = dampingRateRadPerS ** 2 - naturalAngularFrequencyRadPerS ** 2;
  const regime: DampingRegime = dampingCoefficientNsPerM === 0 ? 'undamped' : Math.abs(difference) <= tolerance ? 'critical' : difference < 0 ? 'underdamped' : 'overdamped';
  const timeS = durationS * progress;
  let positionM = 0;
  let velocityMPerS = 0;
  if (amplitudeM > 0) {
    if (regime === 'undamped') {
      const phase = naturalAngularFrequencyRadPerS * timeS;
      positionM = amplitudeM * Math.cos(phase);
      velocityMPerS = -amplitudeM * naturalAngularFrequencyRadPerS * Math.sin(phase);
    } else if (regime === 'underdamped') {
      const dampedAngularFrequency = Math.sqrt(naturalAngularFrequencyRadPerS ** 2 - dampingRateRadPerS ** 2);
      const phase = dampedAngularFrequency * timeS;
      const envelope = Math.exp(-dampingRateRadPerS * timeS);
      positionM = amplitudeM * envelope * (Math.cos(phase) + (dampingRateRadPerS / dampedAngularFrequency) * Math.sin(phase));
      velocityMPerS = -amplitudeM * envelope * (naturalAngularFrequencyRadPerS ** 2 / dampedAngularFrequency) * Math.sin(phase);
    } else if (regime === 'critical') {
      const envelope = Math.exp(-dampingRateRadPerS * timeS);
      positionM = amplitudeM * (1 + dampingRateRadPerS * timeS) * envelope;
      velocityMPerS = -amplitudeM * dampingRateRadPerS ** 2 * timeS * envelope;
    } else {
      const rootGap = Math.sqrt(difference);
      const rootFast = -dampingRateRadPerS + rootGap;
      const rootSlow = -dampingRateRadPerS - rootGap;
      const denominator = rootFast - rootSlow;
      positionM = amplitudeM * ((-rootSlow * Math.exp(rootFast * timeS)) + (rootFast * Math.exp(rootSlow * timeS))) / denominator;
      velocityMPerS = amplitudeM * naturalAngularFrequencyRadPerS ** 2 * (Math.exp(rootSlow * timeS) - Math.exp(rootFast * timeS)) / denominator;
    }
  }
  const results = [naturalAngularFrequencyRadPerS, dampingRateRadPerS, criticalDampingCoefficientNsPerM, timeS, positionM, velocityMPerS];
  if (!results.every(Number.isFinite)) throw new RangeError('阻尼简谐运动模型计算结果超出有限数值范围');
  return { amplitudeM, massKg, springConstantNPerM, dampingCoefficientNsPerM, progress, timeS, naturalAngularFrequencyRadPerS, dampingRateRadPerS, criticalDampingCoefficientNsPerM, dampedAngularFrequencyRadPerS: regime === 'underdamped' ? Math.sqrt(naturalAngularFrequencyRadPerS ** 2 - dampingRateRadPerS ** 2) : null, positionM: Math.abs(positionM) < 1e-12 ? 0 : positionM, velocityMPerS: Math.abs(velocityMPerS) < 1e-12 ? 0 : velocityMPerS, regime };
}
