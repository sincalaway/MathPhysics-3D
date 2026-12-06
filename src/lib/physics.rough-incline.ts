export type RoughInclineWorkState = {
  progress: number;
  requestedDisplacement: number;
  displacement: number;
  gravityForce: number;
  normalForce: number;
  frictionForce: number;
  netForce: number;
  gravityWork: number;
  frictionWork: number;
  netWork: number;
  initialKineticEnergy: number;
  kineticEnergy: number;
  speed: number;
  stopped: boolean;
  stoppingDisplacement: number | null;
};

const GRAVITY_M_PER_S2 = 9.8;

/**
 * Work-energy state for a block sliding down a fixed incline.
 * Down the incline is positive; motion is not continued after the first stop.
 */
export function roughInclineWorkState(
  massKg: number,
  initialSpeed: number,
  angleDeg: number,
  frictionCoefficient: number,
  totalDistanceM: number,
  progress: number,
): RoughInclineWorkState {
  if (![massKg, initialSpeed, angleDeg, frictionCoefficient, totalDistanceM, progress].every(Number.isFinite)
    || massKg <= 0
    || initialSpeed <= 0
    || angleDeg < 0
    || angleDeg >= 90
    || frictionCoefficient < 0
    || totalDistanceM <= 0
    || progress < 0
    || progress > 1) {
    throw new RangeError('质量、初速度和总路程必须为正；角度须在 [0, 90)；摩擦因数须非负；进度须在 [0, 1]；所有输入必须有限');
  }

  const angleRadians = angleDeg * Math.PI / 180;
  const gravityForce = massKg * GRAVITY_M_PER_S2 * Math.sin(angleRadians);
  const normalForce = massKg * GRAVITY_M_PER_S2 * Math.cos(angleRadians);
  const frictionForce = frictionCoefficient * normalForce;
  const netForce = gravityForce - frictionForce;
  const requestedDisplacement = totalDistanceM * progress;
  const initialKineticEnergy = 0.5 * massKg * initialSpeed ** 2;

  const forceAndInitialEnergy = [gravityForce, normalForce, frictionForce, netForce,
    requestedDisplacement, initialKineticEnergy];
  if (!forceAndInitialEnergy.every(Number.isFinite)) {
    throw new RangeError('斜面模型中间计算结果超出有限数值范围');
  }

  let stoppingDisplacement: number | null = null;
  if (netForce < 0) {
    const root = initialKineticEnergy / Math.abs(netForce);
    if (!Number.isFinite(root)) {
      throw new RangeError('斜面停止位移计算结果超出有限数值范围');
    }
    // Treat an endpoint discrepancy of a few floating-point ulps as the endpoint,
    // but do not extend the reachable range by a fixed physical distance.
    const tolerance = 16 * Number.EPSILON * Math.max(root, totalDistanceM, Number.MIN_VALUE);
    if (root >= 0 && root <= totalDistanceM + tolerance) {
      stoppingDisplacement = Math.min(root, totalDistanceM);
    }
  }

  const displacement = stoppingDisplacement === null
    ? requestedDisplacement
    : Math.min(requestedDisplacement, stoppingDisplacement);
  const gravityWork = gravityForce * displacement;
  const frictionWork = frictionForce === 0 ? 0 : -frictionForce * displacement;
  const netWork = gravityWork + frictionWork;
  const rawKineticEnergy = initialKineticEnergy + netWork;
  const stopped = stoppingDisplacement !== null && requestedDisplacement >= stoppingDisplacement;
  const kineticEnergy = stopped ? 0 : Math.max(0, rawKineticEnergy);
  const speed = stopped ? 0 : Math.sqrt(2 * kineticEnergy / massKg);

  const values = [displacement, gravityWork, frictionWork, netWork, rawKineticEnergy, kineticEnergy, speed];
  if (!values.every(Number.isFinite)) {
    throw new RangeError('斜面功—能模型计算结果超出有限数值范围');
  }

  return {
    progress,
    requestedDisplacement,
    displacement,
    gravityForce,
    normalForce,
    frictionForce,
    netForce,
    gravityWork,
    frictionWork,
    netWork,
    initialKineticEnergy,
    kineticEnergy,
    speed,
    stopped,
    stoppingDisplacement,
  };
}
