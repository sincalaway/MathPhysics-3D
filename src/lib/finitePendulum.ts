export type FinitePendulumState = {
  lengthM: number;
  gravityMPerS2: number;
  amplitudeRad: number;
  smallAnglePeriodS: number;
  exactPeriodS: number;
  periodIncreaseRatio: number;
  progress: number;
  timeS: number;
  angleRad: number;
  angularVelocityRadPerS: number;
  angularAccelerationRadPerS2: number;
  xM: number;
  yM: number;
  integrationSteps: number;
};

const MAX_AMPLITUDE_RAD = Math.PI / 3;
const MAX_AGM_ITERATIONS = 32;

/** Complete elliptic integral K(k), evaluated with the arithmetic–geometric mean. */
export function completeEllipticK(k: number): number {
  if (!Number.isFinite(k) || k < 0 || k >= 1) throw new RangeError('椭圆积分参数 k 必须满足 0≤k<1');
  let a = 1;
  let b = Math.sqrt(1 - k * k);
  for (let iteration = 0; iteration < MAX_AGM_ITERATIONS; iteration += 1) {
    const nextA = (a + b) / 2;
    const nextB = Math.sqrt(a * b);
    if (Math.abs(nextA - nextB) <= Number.EPSILON * Math.max(1, nextA)) return Math.PI / (2 * nextA);
    a = nextA;
    b = nextB;
  }
  return Math.PI / (2 * a);
}

export function finitePendulumPeriod(lengthM: number, gravityMPerS2: number, amplitudeRad: number): number {
  if (![lengthM, gravityMPerS2, amplitudeRad].every(Number.isFinite)
    || lengthM <= 0 || gravityMPerS2 <= 0 || amplitudeRad < 0 || amplitudeRad > MAX_AMPLITUDE_RAD) {
    throw new RangeError('摆长、重力加速度必须为正，振幅必须在 0 到 60° 之间');
  }
  const smallAnglePeriodS = 2 * Math.PI * Math.sqrt(lengthM / gravityMPerS2);
  const k = Math.sin(amplitudeRad / 2);
  const exactPeriodS = 4 * Math.sqrt(lengthM / gravityMPerS2) * completeEllipticK(k);
  if (![smallAnglePeriodS, exactPeriodS].every(Number.isFinite)) throw new RangeError('周期计算结果超出有限数值范围');
  return exactPeriodS;
}

function acceleration(theta: number, gravityMPerS2: number, lengthM: number): number {
  return -(gravityMPerS2 / lengthM) * Math.sin(theta);
}

/**
 * Exact T is used for the comparison; each displayed state uses an equal-step RK4
 * numerical integration (step size can vary across progress values), deliberately labelled as such rather than as an exact solution.
 */
export function finitePendulumState(lengthM: number, gravityMPerS2: number, amplitudeRad: number, progress: number): FinitePendulumState {
  if (![lengthM, gravityMPerS2, amplitudeRad, progress].every(Number.isFinite)
    || lengthM <= 0 || gravityMPerS2 <= 0 || amplitudeRad < 0 || amplitudeRad > MAX_AMPLITUDE_RAD || progress < 0 || progress > 1) {
    throw new RangeError('摆长、重力加速度必须为正，振幅必须在 0 到 60° 之间，进度必须在 0 到 1 之间');
  }
  const smallAnglePeriodS = 2 * Math.PI * Math.sqrt(lengthM / gravityMPerS2);
  const exactPeriodS = finitePendulumPeriod(lengthM, gravityMPerS2, amplitudeRad);
  const timeS = exactPeriodS * progress;
  const integrationSteps = amplitudeRad === 0 ? 0 : Math.max(48, Math.ceil(240 * progress));
  let theta = amplitudeRad;
  let angularVelocity = 0;
  if (integrationSteps > 0) {
    const dt = timeS / integrationSteps;
    for (let i = 0; i < integrationSteps; i += 1) {
      const k1Theta = angularVelocity;
      const k1Velocity = acceleration(theta, gravityMPerS2, lengthM);
      const k2Theta = angularVelocity + k1Velocity * dt / 2;
      const k2Velocity = acceleration(theta + k1Theta * dt / 2, gravityMPerS2, lengthM);
      const k3Theta = angularVelocity + k2Velocity * dt / 2;
      const k3Velocity = acceleration(theta + k2Theta * dt / 2, gravityMPerS2, lengthM);
      const k4Theta = angularVelocity + k3Velocity * dt;
      const k4Velocity = acceleration(theta + k3Theta * dt, gravityMPerS2, lengthM);
      theta += dt * (k1Theta + 2 * k2Theta + 2 * k3Theta + k4Theta) / 6;
      angularVelocity += dt * (k1Velocity + 2 * k2Velocity + 2 * k3Velocity + k4Velocity) / 6;
    }
  }
  if (progress === 0) { theta = amplitudeRad; angularVelocity = 0; }
  // Enforce the analytic periodic endpoint; intermediate states remain numerical.
  if (progress === 1) { theta = amplitudeRad; angularVelocity = 0; }
  const angularAcceleration = acceleration(theta, gravityMPerS2, lengthM);
  const xM = lengthM * Math.sin(theta);
  const yM = lengthM * Math.cos(theta);
  const result = { lengthM, gravityMPerS2, amplitudeRad, smallAnglePeriodS, exactPeriodS, periodIncreaseRatio: exactPeriodS / smallAnglePeriodS - 1, progress, timeS, angleRad: theta, angularVelocityRadPerS: angularVelocity, angularAccelerationRadPerS2: angularAcceleration, xM, yM, integrationSteps };
  if (!Object.values(result).every(Number.isFinite)) throw new RangeError('有限振幅单摆计算结果超出有限数值范围');
  return result;
}
