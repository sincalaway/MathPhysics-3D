export type DampingRegime = 'undamped' | 'underdamped' | 'critical' | 'overdamped';

export type DampedHarmonicMotionState = {
  amplitudeM: number;
  massKg: number;
  springConstantNPerM: number;
  dampingCoefficientNsPerM: number;
  progress: number;
  timeS: number;
  naturalAngularFrequencyRadPerS: number;
  dampingRatePerS: number;
  criticalDampingCoefficientNsPerM: number;
  dampedAngularFrequencyRadPerS: number | null;
  positionM: number;
  velocityMPerS: number;
  regime: DampingRegime;
};

const sinhc = (z: number): number => {
  if (Math.abs(z) < 1e-4) {
    const z2 = z * z;
    return 1 + z2 / 6 + (z2 * z2) / 120 + (z2 * z2 * z2) / 5040;
  }
  return Math.sinh(z) / z;
};

const sinc = (z: number): number => {
  if (Math.abs(z) < 1e-4) {
    const z2 = z * z;
    return 1 - z2 / 6 + (z2 * z2) / 120 - (z2 * z2 * z2) / 5040;
  }
  return Math.sin(z) / z;
};

export function dampedHarmonicMotionState(amplitudeM: number, massKg: number, springConstantNPerM: number, dampingCoefficientNsPerM: number, progress: number, durationS = 2.5): DampedHarmonicMotionState {
  if (![amplitudeM, massKg, springConstantNPerM, dampingCoefficientNsPerM, progress, durationS].every(Number.isFinite)
    || amplitudeM < 0 || massKg <= 0 || springConstantNPerM <= 0 || dampingCoefficientNsPerM < 0 || progress < 0 || progress > 1 || durationS <= 0) {
    throw new RangeError('振幅须为非负，质量、劲度系数和观察时长须为正，阻尼系数与进度须为非负');
  }
  const naturalAngularFrequencyRadPerS = Math.sqrt(springConstantNPerM / massKg);
  const dampingRatePerS = dampingCoefficientNsPerM / (2 * massKg);
  const criticalDampingCoefficientNsPerM = 2 * Math.sqrt(massKg * springConstantNPerM);
  // The dedicated UI control uses this exact computed value. No tolerance is used:
  // a rounded manually entered value is classified by its actual strict relation.
  const regime: DampingRegime = dampingCoefficientNsPerM === 0
    ? 'undamped'
    : dampingCoefficientNsPerM === criticalDampingCoefficientNsPerM
      ? 'critical'
      : dampingCoefficientNsPerM < criticalDampingCoefficientNsPerM ? 'underdamped' : 'overdamped';
  const timeS = durationS * progress;
  let positionM = 0;
  let velocityMPerS = 0;
  if (amplitudeM > 0) {
    const decay = Math.exp(-dampingRatePerS * timeS);
    if (regime === 'undamped') {
      const phase = naturalAngularFrequencyRadPerS * timeS;
      positionM = amplitudeM * Math.cos(phase);
      velocityMPerS = -amplitudeM * naturalAngularFrequencyRadPerS * Math.sin(phase);
    } else if (regime === 'critical') {
      positionM = amplitudeM * (1 + dampingRatePerS * timeS) * decay;
      velocityMPerS = -amplitudeM * dampingRatePerS * dampingRatePerS * timeS * decay;
    } else if (regime === 'underdamped') {
      const dampedAngularFrequency = Math.sqrt(naturalAngularFrequencyRadPerS ** 2 - dampingRatePerS ** 2);
      const z = dampedAngularFrequency * timeS;
      positionM = amplitudeM * decay * (Math.cos(z) + dampingRatePerS * timeS * sinc(z));
      velocityMPerS = -amplitudeM * naturalAngularFrequencyRadPerS ** 2 * timeS * decay * sinc(z);
    } else {
      const rootGap = Math.sqrt(dampingRatePerS ** 2 - naturalAngularFrequencyRadPerS ** 2);
      const z = rootGap * timeS;
      // Equivalent to e^(-γt)[cosh(qt)+(γt)sinhc(qt)], but written with
      // bounded exponentials to avoid overflow for very large finite inputs.
      if (Math.abs(z) < 1e-4) {
        positionM = amplitudeM * decay * (Math.cosh(z) + dampingRatePerS * timeS * sinhc(z));
        velocityMPerS = -amplitudeM * naturalAngularFrequencyRadPerS ** 2 * timeS * decay * sinhc(z);
      } else {
        // Rationalized slow root avoids cancellation for large damping.
        const fast = Math.exp((-(naturalAngularFrequencyRadPerS ** 2) / (dampingRatePerS + rootGap)) * timeS);
        const slow = Math.exp((-dampingRatePerS - rootGap) * timeS);
        positionM = amplitudeM * (0.5 * (fast + slow) + 0.5 * dampingRatePerS * timeS * (fast - slow) / z);
        velocityMPerS = -amplitudeM * naturalAngularFrequencyRadPerS ** 2 * timeS * (fast - slow) / (2 * z);
      }
    }
  }
  const results = [naturalAngularFrequencyRadPerS, dampingRatePerS, criticalDampingCoefficientNsPerM, timeS, positionM, velocityMPerS];
  if (!results.every(Number.isFinite)) throw new RangeError('阻尼简谐运动模型计算结果超出有限数值范围');
  return { amplitudeM, massKg, springConstantNPerM, dampingCoefficientNsPerM, progress, timeS, naturalAngularFrequencyRadPerS, dampingRatePerS, criticalDampingCoefficientNsPerM, dampedAngularFrequencyRadPerS: regime === 'underdamped' ? Math.sqrt(naturalAngularFrequencyRadPerS ** 2 - dampingRatePerS ** 2) : null, positionM, velocityMPerS, regime };
}
