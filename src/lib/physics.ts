export function cuboidVolume(length: number, width: number, height: number): number {
  if ([length, width, height].some((value) => !Number.isFinite(value) || value < 0)) {
    throw new RangeError('长、宽、高必须是非负有限数值');
  }
  return length * width * height;
}

export function linearValue(slope: number, intercept: number, x: number): number {
  if ([slope, intercept, x].some((value) => !Number.isFinite(value))) {
    throw new RangeError('斜率、截距和自变量必须是有限数值');
  }
  return slope * x + intercept;
}

export function uniformDistance(speed: number, time: number): number {
  if (![speed, time].every(Number.isFinite) || speed < 0 || time < 0) {
    throw new RangeError('速度和时间必须是非负有限数值');
  }
  return speed * time;
}

export function densityGramsPerCubicCentimeter(massGram: number, volumeCm3: number): number {
  if (!Number.isFinite(massGram) || massGram < 0 || !Number.isFinite(volumeCm3) || volumeCm3 <= 0) {
    throw new RangeError('质量必须是非负有限数值，体积必须是正的有限数值');
  }
  const density = massGram / volumeCm3;
  if (!Number.isFinite(density)) throw new RangeError('计算得到的密度超出有限数值范围');
  return density;
}

export type ArchimedesBuoyancyState = {
  displacedVolumeM3: number;
  displacedFluidMassKg: number;
  displacedFluidWeightN: number;
  buoyantForceN: number;
};

/** Computes the Archimedes buoyant force; the supplied displaced volume is in litres. */
export function archimedesBuoyancyState(
  fluidDensityKgPerM3: number,
  displacedVolumeLiters: number,
  gravityMPerS2 = 9.8,
): ArchimedesBuoyancyState {
  if (![fluidDensityKgPerM3, displacedVolumeLiters, gravityMPerS2].every(Number.isFinite)
    || fluidDensityKgPerM3 <= 0 || displacedVolumeLiters < 0 || gravityMPerS2 <= 0) {
    throw new RangeError('液体密度和重力加速度必须为正，排开液体体积须为非负有限数值');
  }
  const displacedVolumeM3 = displacedVolumeLiters / 1000;
  const displacedFluidMassKg = fluidDensityKgPerM3 * displacedVolumeM3;
  const displacedFluidWeightN = displacedFluidMassKg * gravityMPerS2;
  const buoyantForceN = fluidDensityKgPerM3 * gravityMPerS2 * displacedVolumeM3;
  const results = [displacedVolumeM3, displacedFluidMassKg, displacedFluidWeightN, buoyantForceN];
  if (!results.every(Number.isFinite)) throw new RangeError('浮力模型计算结果超出有限数值范围');
  return { displacedVolumeM3, displacedFluidMassKg, displacedFluidWeightN, buoyantForceN };
}

export type LiquidPressureState = {
  pressurePa: number;
};

/** Computes the pressure increase caused by a uniform-density liquid column below its free surface. */
export function liquidPressureState(
  densityKgPerM3: number,
  depthM: number,
  gravityMPerS2 = 9.8,
): LiquidPressureState {
  if (![densityKgPerM3, depthM, gravityMPerS2].every(Number.isFinite)
    || densityKgPerM3 <= 0 || depthM < 0 || gravityMPerS2 <= 0) {
    throw new RangeError('液体密度和重力加速度必须为正，深度必须为非负有限数值');
  }
  const pressurePa = densityKgPerM3 * gravityMPerS2 * depthM;
  if (!Number.isFinite(pressurePa)) throw new RangeError('液柱压强计算结果超出有限数值范围');
  return { pressurePa };
}

export function reflectionAngle(incidentAngleDegrees: number): number {
  if (!Number.isFinite(incidentAngleDegrees) || incidentAngleDegrees < 0 || incidentAngleDegrees > 90) {
    throw new RangeError('入射角必须是 0° 到 90° 之间的有限角度，并以法线为基准');
  }
  return incidentAngleDegrees;
}

export function ohmicCurrent(voltage: number, resistance: number): number {
  if (!Number.isFinite(voltage) || voltage < 0 || !Number.isFinite(resistance) || resistance <= 0) {
    throw new RangeError('电压必须是非负有限数值，电阻必须是正的有限数值');
  }
  const current = voltage / resistance;
  if (!Number.isFinite(current)) throw new RangeError('计算得到的电流超出有限数值范围');
  return current;
}

export type HorizontalProjectileState = {
  time: number;
  flightTime: number;
  range: number;
  x: number;
  y: number;
  verticalVelocity: number;
};

export function horizontalProjectileState(
  initialHeight: number,
  horizontalSpeed: number,
  time: number,
  gravity = 9.8,
): HorizontalProjectileState {
  if (![initialHeight, horizontalSpeed, time, gravity].every(Number.isFinite)
    || initialHeight <= 0 || horizontalSpeed < 0 || time < 0 || gravity <= 0) {
    throw new RangeError('高度和重力加速度必须为正，水平速度与时间必须为非负有限数值');
  }
  const flightTime = Math.sqrt(2 * initialHeight / gravity);
  if (time > flightTime) throw new RangeError('时间不能超过物体到达地面的飞行时间');
  const range = horizontalSpeed * flightTime;
  const x = horizontalSpeed * time;
  const y = Math.max(0, initialHeight - 0.5 * gravity * time ** 2);
  const verticalVelocity = -gravity * time;
  if (![flightTime, range, x, y, verticalVelocity].every(Number.isFinite)) {
    throw new RangeError('平抛模型计算结果超出有限数值范围');
  }
  return { time, flightTime, range, x, y, verticalVelocity };
}

export type NewtonSecondLawState = {
  acceleration: number;
  velocity: number;
  displacement: number;
};

export function newtonSecondLawState(massKg: number, netForceN: number, time: number): NewtonSecondLawState {
  if (![massKg, netForceN, time].every(Number.isFinite) || massKg <= 0 || time < 0) {
    throw new RangeError('质量必须为正，合力可带方向符号，时间必须为非负有限数值');
  }
  const acceleration = netForceN / massKg;
  const velocity = acceleration * time;
  const displacement = 0.5 * acceleration * time ** 2;
  if (![acceleration, velocity, displacement].every(Number.isFinite)) {
    throw new RangeError('牛顿第二定律模型计算结果超出有限数值范围');
  }
  return { acceleration, velocity, displacement };
}

export type WorkEnergyTheoremState = {
  displacement: number;
  requestedDisplacement: number;
  work: number;
  initialKineticEnergy: number;
  kineticEnergy: number;
  finalKineticEnergy: number;
  speed: number;
  stopped: boolean;
};

/** One-dimensional constant-force work-energy model; negative work stops at K=0. */
export function workEnergyTheoremState(
  massKg: number, initialSpeedMPerS: number, netForceN: number, totalDisplacementM: number, progress: number,
): WorkEnergyTheoremState {
  if (![massKg, initialSpeedMPerS, netForceN, totalDisplacementM, progress].every(Number.isFinite)
    || massKg <= 0 || initialSpeedMPerS < 0 || totalDisplacementM < 0 || progress < 0 || progress > 1) {
    throw new RangeError('质量必须为正，初速度和位移必须为非负有限数值，进度须在 0 到 1 之间');
  }
  const requestedDisplacement = totalDisplacementM * progress;
  const initialKineticEnergy = 0.5 * massKg * initialSpeedMPerS ** 2;
  const stoppingDisplacement = netForceN < 0 && initialKineticEnergy > 0
    ? initialKineticEnergy / Math.abs(netForceN)
    : 0;
  const displacement = netForceN < 0
    ? Math.min(requestedDisplacement, stoppingDisplacement)
    : requestedDisplacement;
  const work = netForceN * displacement || 0;
  const kineticEnergy = Math.max(0, initialKineticEnergy + work);
  const finalDisplacement = netForceN < 0
    ? Math.min(totalDisplacementM, stoppingDisplacement)
    : totalDisplacementM;
  const finalKineticEnergy = Math.max(0, initialKineticEnergy + netForceN * finalDisplacement);
  const speed = Math.sqrt(2 * kineticEnergy / massKg);
  const stopped = netForceN < 0 && (initialKineticEnergy === 0 || requestedDisplacement >= stoppingDisplacement);
  const result = { displacement, requestedDisplacement, work, initialKineticEnergy, kineticEnergy, finalKineticEnergy, speed, stopped };
  if (![displacement, requestedDisplacement, work, initialKineticEnergy, kineticEnergy, finalKineticEnergy, speed].every(Number.isFinite)) {
    throw new RangeError('功—能模型结果超出有限数值范围');
  }
  return result;
}

export type LinearForceWorkState = {
  progress: number;
  displacement: number;
  forceAtDisplacementN: number;
  work: number;
  initialKineticEnergy: number;
  kineticEnergy: number;
  speed: number;
};

/** Linear non-negative force over a positive one-way displacement; progress is a position fraction, not time. */
export function linearForceWorkState(
  massKg: number, initialSpeedMPerS: number, force0N: number, force1N: number, totalDistanceM: number, progress: number,
): LinearForceWorkState {
  if (![massKg, initialSpeedMPerS, force0N, force1N, totalDistanceM, progress].every(Number.isFinite)
    || massKg <= 0 || initialSpeedMPerS <= 0 || force0N < 0 || force1N < 0 || totalDistanceM <= 0 || progress < 0 || progress > 1) {
    throw new RangeError('质量和总路程必须为正，初速度必须为正，端点力须为非负，进度须在 0 到 1 之间');
  }
  const displacement = totalDistanceM * progress;
  const forceAtDisplacementN = force0N + (force1N - force0N) * progress;
  const work = force0N * displacement + (force1N - force0N) * displacement ** 2 / (2 * totalDistanceM);
  const initialKineticEnergy = 0.5 * massKg * initialSpeedMPerS ** 2;
  const kineticEnergy = initialKineticEnergy + work;
  const speed = Math.sqrt(2 * kineticEnergy / massKg);
  const result = { progress, displacement, forceAtDisplacementN, work, initialKineticEnergy, kineticEnergy, speed };
  if (!Object.values(result).every(Number.isFinite)) throw new RangeError('线性变力模型结果超出有限数值范围');
  return result;
}

export type MechanicalEnergyDropState = {
  height: number;
  potentialEnergy: number;
  kineticEnergy: number;
  totalEnergy: number;
  speed: number;
  verticalVelocity: number;
};

export function mechanicalEnergyDropState(
  massKg: number,
  initialHeight: number,
  progress: number,
  gravity = 9.8,
): MechanicalEnergyDropState {
  if (![massKg, initialHeight, progress, gravity].every(Number.isFinite)
    || massKg <= 0 || initialHeight <= 0 || progress < 0 || progress > 1 || gravity <= 0) {
    throw new RangeError('质量、高度和重力加速度必须为正，进度必须在 0 到 1 之间');
  }
  const height = initialHeight * (1 - progress);
  const potentialEnergy = massKg * gravity * height;
  const kineticEnergy = massKg * gravity * (initialHeight - height);
  const totalEnergy = massKg * gravity * initialHeight;
  const speed = Math.sqrt(2 * gravity * (initialHeight - height));
  const verticalVelocity = speed === 0 ? 0 : -speed;
  if (![height, potentialEnergy, kineticEnergy, totalEnergy, speed, verticalVelocity].every(Number.isFinite)) {
    throw new RangeError('机械能模型计算结果超出有限数值范围');
  }
  return { height, potentialEnergy, kineticEnergy, totalEnergy, speed, verticalVelocity };
}

export type InelasticCollisionState = {
  momentum1Before: number;
  momentum2Before: number;
  totalMomentumBefore: number;
  finalVelocity: number;
  momentumChange1: number;
  momentumChange2: number;
  momentumChangeTotal: number;
  totalMomentumAfter: number;
  initialKineticEnergy: number;
  finalKineticEnergy: number;
  reducedMassKg: number;
  relativeVelocityDifferenceMPerS: number;
  kineticEnergyLoss: number;
};

/**
 * One-dimensional perfectly inelastic collision state. The system's net external
 * impulse is assumed negligible during the collision; each momentum change is
 * the net impulse on that object and only approximates the pair-contact impulse
 * when other external impulses on that object are negligible as well.
 */
export function perfectlyInelasticCollisionState(
  mass1Kg: number,
  mass2Kg: number,
  velocity1Before: number,
  velocity2Before: number,
): InelasticCollisionState {
  if (![mass1Kg, mass2Kg, velocity1Before, velocity2Before].every(Number.isFinite)
    || mass1Kg <= 0 || mass2Kg <= 0) {
    throw new RangeError('两物体质量必须为正的有限数值，碰前速度可带方向符号且必须有限');
  }
  const momentum1Before = mass1Kg * velocity1Before;
  const momentum2Before = mass2Kg * velocity2Before;
  const totalMomentumBefore = momentum1Before + momentum2Before;
  const totalMassKg = mass1Kg + mass2Kg;
  const finalVelocity = totalMomentumBefore / totalMassKg;
  const momentumChange1 = mass1Kg * (finalVelocity - velocity1Before);
  const momentumChange2 = mass2Kg * (finalVelocity - velocity2Before);
  const momentumChangeTotal = momentumChange1 + momentumChange2;
  const totalMomentumAfter = totalMassKg * finalVelocity;
  const initialKineticEnergy = 0.5 * mass1Kg * velocity1Before ** 2 + 0.5 * mass2Kg * velocity2Before ** 2;
  const finalKineticEnergy = 0.5 * (mass1Kg + mass2Kg) * finalVelocity ** 2;
  const reducedMassKg = mass1Kg * (mass2Kg / totalMassKg);
  const relativeVelocityDifferenceMPerS = velocity1Before - velocity2Before;
  const kineticEnergyLoss = 0.5 * reducedMassKg * relativeVelocityDifferenceMPerS ** 2;
  const results = [momentum1Before, momentum2Before, totalMomentumBefore, totalMassKg, finalVelocity,
    momentumChange1, momentumChange2, momentumChangeTotal, totalMomentumAfter,
    initialKineticEnergy, finalKineticEnergy, reducedMassKg, relativeVelocityDifferenceMPerS, kineticEnergyLoss];
  if (!results.every(Number.isFinite)) throw new RangeError('完全非弹性碰撞计算结果超出有限数值范围');
  return {
    momentum1Before,
    momentum2Before,
    totalMomentumBefore,
    finalVelocity,
    momentumChange1,
    momentumChange2,
    momentumChangeTotal,
    totalMomentumAfter,
    initialKineticEnergy,
    finalKineticEnergy,
    reducedMassKg,
    relativeVelocityDifferenceMPerS,
    kineticEnergyLoss,
  };
}

export type UniformCircularMotionState = {
  time: number;
  period: number | null;
  angleRadians: number;
  angularSpeed: number;
  positionX: number;
  positionY: number;
  velocityX: number;
  velocityY: number;
  centripetalAcceleration: number;
  accelerationX: number;
  accelerationY: number;
  centripetalForce: number;
};

export function uniformCircularMotionState(
  massKg: number,
  radiusM: number,
  speedMPerS: number,
  progress: number,
): UniformCircularMotionState {
  if (![massKg, radiusM, speedMPerS, progress].every(Number.isFinite)
    || massKg <= 0 || radiusM <= 0 || speedMPerS < 0 || progress < 0 || progress > 1) {
    throw new RangeError('质量和半径必须为正，速率须为非负，进度须在 0 到 1 之间；输入必须有限');
  }
  const angularSpeed = speedMPerS / radiusM;
  const period = speedMPerS === 0 ? null : 2 * Math.PI / angularSpeed;
  const time = period === null ? 0 : progress * period;
  const angleRadians = speedMPerS === 0 ? 0 : 2 * Math.PI * progress;
  const positionX = radiusM * Math.cos(angleRadians);
  const positionY = radiusM * Math.sin(angleRadians);
  const velocityX = -speedMPerS * Math.sin(angleRadians);
  const velocityY = speedMPerS * Math.cos(angleRadians);
  const centripetalAcceleration = speedMPerS ** 2 / radiusM;
  const accelerationX = -centripetalAcceleration * Math.cos(angleRadians);
  const accelerationY = -centripetalAcceleration * Math.sin(angleRadians);
  const centripetalForce = massKg * centripetalAcceleration;
  const results = [angularSpeed, time, angleRadians, positionX, positionY, velocityX, velocityY,
    centripetalAcceleration, accelerationX, accelerationY, centripetalForce];
  if (!results.every(Number.isFinite) || (period !== null && !Number.isFinite(period))) {
    throw new RangeError('匀速圆周运动计算结果超出有限数值范围');
  }
  return {
    time,
    period,
    angleRadians,
    angularSpeed,
    positionX,
    positionY,
    velocityX,
    velocityY,
    centripetalAcceleration,
    accelerationX,
    accelerationY,
    centripetalForce,
  };
}

export type UniformMagneticFieldParticleState = {
  time: number; period: number; angularSpeed: number; angleRadians: number;
  positionX: number; positionY: number; velocityX: number; velocityY: number;
  magneticForceX: number; magneticForceY: number; radiusM: number;
  kineticEnergyJ: number; workByMagneticForceJ: number;
  rotation: 'clockwise' | 'counterclockwise';
};

/** Ideal non-relativistic 2D motion for v perpendicular to signed Bz. */
export function uniformMagneticFieldParticleState(
  massKg: number, chargeC: number, speedMPerS: number, magneticFieldT: number, progress: number,
): UniformMagneticFieldParticleState {
  if (![massKg, chargeC, speedMPerS, magneticFieldT, progress].every(Number.isFinite)
    || massKg <= 0 || chargeC === 0 || speedMPerS <= 0 || magneticFieldT === 0
    || progress < 0 || progress > 1) {
    throw new RangeError('质量、带电量、速率和磁场必须为非零有限值，进度须在 0 到 1 之间');
  }
  const radiusM = massKg * speedMPerS / (Math.abs(chargeC) * Math.abs(magneticFieldT));
  const angularSpeed = Math.abs(chargeC) * Math.abs(magneticFieldT) / massKg;
  const period = 2 * Math.PI / angularSpeed;
  const signedRotation = Math.sign(chargeC * magneticFieldT);
  const angleRadians = -signedRotation * 2 * Math.PI * progress;
  const positionX = radiusM * Math.cos(angleRadians);
  const positionY = radiusM * Math.sin(angleRadians);
  const velocityX = signedRotation * speedMPerS * Math.sin(angleRadians);
  const velocityY = -signedRotation * speedMPerS * Math.cos(angleRadians);
  const magneticForceX = chargeC * magneticFieldT * velocityY;
  const magneticForceY = -chargeC * magneticFieldT * velocityX;
  const time = progress * period;
  const kineticEnergyJ = 0.5 * massKg * speedMPerS ** 2;
  const results = [time, period, angularSpeed, angleRadians, positionX, positionY, velocityX, velocityY, magneticForceX, magneticForceY, radiusM, kineticEnergyJ];
  if (!results.every(Number.isFinite)) throw new RangeError('带电粒子磁场模型结果超出有限数值范围');
  return { time, period, angularSpeed, angleRadians, positionX, positionY, velocityX, velocityY, magneticForceX, magneticForceY, radiusM, kineticEnergyJ, workByMagneticForceJ: 0, rotation: signedRotation > 0 ? 'clockwise' : 'counterclockwise' };
}

export type UniformElectricFieldEndpoint = 'upper-plate' | 'lower-plate' | 'right-edge';

export type UniformElectricFieldState = {
  time: number;
  eventTime: number;
  exitTime: number;
  plateImpactTime: number | null;
  positionX: number;
  positionY: number;
  horizontalVelocity: number;
  verticalVelocity: number;
  electricForceY: number;
  accelerationY: number;
  endpoint: UniformElectricFieldEndpoint;
};

/**
 * Ideal 2D motion in a uniform field directed along +y. The particle starts
 * at the field-region midpoint with a positive horizontal velocity and zero
 * vertical velocity. The model stops at the first plate impact or right edge.
 */
export function uniformElectricFieldState(
  massKg: number,
  chargeC: number,
  fieldStrengthNPerC: number,
  initialHorizontalSpeedMPerS: number,
  progress: number,
  plateLengthM = 0.4,
  plateGapM = 0.08,
): UniformElectricFieldState {
  if (![massKg, chargeC, fieldStrengthNPerC, initialHorizontalSpeedMPerS,
    progress, plateLengthM, plateGapM].every(Number.isFinite)
    || massKg <= 0 || fieldStrengthNPerC < 0 || initialHorizontalSpeedMPerS <= 0
    || progress < 0 || progress > 1 || plateLengthM <= 0 || plateGapM <= 0) {
    throw new RangeError('质量、板长和板间距必须为正；电场强度须非负，水平初速度须为正，进度须在 0 到 1 之间；输入必须有限');
  }

  const electricForceY = chargeC * fieldStrengthNPerC;
  const accelerationY = electricForceY / massKg;
  const exitTime = plateLengthM / initialHorizontalSpeedMPerS;
  // From the centerline, |y| = gap/2 at t = sqrt(gap / |a_y|).
  const plateImpactTime = accelerationY === 0 ? null : Math.sqrt(plateGapM / Math.abs(accelerationY));
  const hitsPlateFirst = plateImpactTime !== null && plateImpactTime <= exitTime;
  const eventTime = hitsPlateFirst ? plateImpactTime : exitTime;
  const time = progress * eventTime;
  const endpoint: UniformElectricFieldEndpoint = hitsPlateFirst
    ? accelerationY > 0 ? 'upper-plate' : 'lower-plate'
    : 'right-edge';
  const positionX = progress === 1 && !hitsPlateFirst
    ? plateLengthM
    : initialHorizontalSpeedMPerS * time;
  const positionY = progress === 1 && hitsPlateFirst
    ? (endpoint === 'upper-plate' ? 1 : -1) * plateGapM / 2
    : 0.5 * accelerationY * time ** 2;
  const verticalVelocity = accelerationY * time;

  const results = [electricForceY, accelerationY, exitTime, eventTime, time,
    positionX, positionY, verticalVelocity, ...(plateImpactTime === null ? [] : [plateImpactTime])];
  if (!results.every(Number.isFinite)) {
    throw new RangeError('匀强电场模型计算结果超出有限数值范围');
  }
  return {
    time,
    eventTime,
    exitTime,
    plateImpactTime,
    positionX,
    positionY,
    horizontalVelocity: initialHorizontalSpeedMPerS,
    verticalVelocity,
    electricForceY,
    accelerationY,
    endpoint,
  };
}



export type UniformElectricPotentialState = {
  y: number;
  potentialV: number;
  deltaVAB: number;
  potentialEnergyMicroJ: number;
  workMicroJ: number;
  forceMilliN: number;
};

/** Ideal parallel-plate uniform-field potential model. Inputs use d in m, E in N/C, q in μC. */
export function uniformElectricPotentialState(
  separationM: number,
  fieldY_NPerC: number,
  chargeMicroC: number,
  progress: number,
): UniformElectricPotentialState {
  if (![separationM, fieldY_NPerC, chargeMicroC, progress].every(Number.isFinite)
    || separationM <= 0 || progress < 0 || progress > 1) {
    throw new RangeError('板间距必须为正，电场强度与电荷可带符号，位置进度必须在 0 到 1 之间');
  }
  const y = progress * separationM;
  const potentialV = -fieldY_NPerC * y;
  const deltaVAB = -fieldY_NPerC * separationM;
  const chargeC = chargeMicroC * 1e-6;
  const potentialEnergyMicroJ = chargeC * potentialV * 1e6;
  const workMicroJ = -potentialEnergyMicroJ;
  const forceMilliN = chargeC * fieldY_NPerC * 1e3;
  const results = [y, potentialV, deltaVAB, potentialEnergyMicroJ, workMicroJ, forceMilliN];
  if (!results.every(Number.isFinite)) throw new RangeError('电势模型计算结果超出有限数值范围');
  return { y, potentialV, deltaVAB, potentialEnergyMicroJ, workMicroJ, forceMilliN };
}

export type SeriesParallelCircuitMode = 'series' | 'parallel';

export type SeriesParallelCircuitState = {
  equivalentResistance: number;
  sourceCurrent: number;
  current1: number;
  current2: number;
  voltage1: number;
  voltage2: number;
};

/**
 * Ideal two-resistor DC circuit. Source voltage may be zero; both resistances
 * must be positive. Wire resistance and source internal resistance are ignored.
 */
export function seriesParallelCircuitState(
  mode: SeriesParallelCircuitMode,
  voltage: number,
  resistance1: number,
  resistance2: number,
): SeriesParallelCircuitState {
  if ((mode !== 'series' && mode !== 'parallel')
    || ![voltage, resistance1, resistance2].every(Number.isFinite)
    || voltage < 0 || resistance1 <= 0 || resistance2 <= 0) {
    throw new RangeError('连接方式必须为串联或并联；电压须为非负有限数值，两个电阻须为正的有限数值');
  }

  let equivalentResistance: number;
  let sourceCurrent: number;
  let current1: number;
  let current2: number;
  let voltage1: number;
  let voltage2: number;

  if (mode === 'series') {
    equivalentResistance = resistance1 + resistance2;
    sourceCurrent = voltage / equivalentResistance;
    current1 = sourceCurrent;
    current2 = sourceCurrent;
    voltage1 = current1 * resistance1;
    voltage2 = current2 * resistance2;
  } else {
    const conductance = 1 / resistance1 + 1 / resistance2;
    equivalentResistance = 1 / conductance;
    voltage1 = voltage;
    voltage2 = voltage;
    current1 = voltage1 / resistance1;
    current2 = voltage2 / resistance2;
    sourceCurrent = current1 + current2;
  }

  const results = [equivalentResistance, sourceCurrent, current1, current2, voltage1, voltage2];
  if (equivalentResistance <= 0 || !results.every(Number.isFinite)) {
    throw new RangeError('串并联电路模型计算结果超出有限数值范围');
  }

  return { equivalentResistance, sourceCurrent, current1, current2, voltage1, voltage2 };
}


export type LeverBalanceState = {
  leftTorqueNm: number;
  rightTorqueNm: number;
  netTorqueNm: number;
  pivotReactionN: number;
  isBalanced: boolean;
};

/**
 * Ideal horizontal, massless lever with vertical downward forces on opposite
 * sides of one pivot. Counterclockwise torque (left-side load) is positive.
 */
export function leverBalanceState(
  leftForceN: number,
  leftArmM: number,
  rightForceN: number,
  rightArmM: number,
): LeverBalanceState {
  if (![leftForceN, leftArmM, rightForceN, rightArmM].every(Number.isFinite)
    || leftForceN < 0 || rightForceN < 0 || leftArmM <= 0 || rightArmM <= 0) {
    throw new RangeError('两侧竖直向下的力必须为非负有限数值，力臂必须为正的有限数值');
  }

  const leftTorqueNm = leftForceN * leftArmM;
  const rightTorqueNm = rightForceN * rightArmM;
  const netTorqueNm = leftTorqueNm - rightTorqueNm;
  const pivotReactionN = leftForceN + rightForceN;
  const results = [leftTorqueNm, rightTorqueNm, netTorqueNm, pivotReactionN];
  if (!results.every(Number.isFinite)) throw new RangeError('杠杆平衡计算结果超出有限数值范围');

  const toleranceNm = 1e-9 * Math.max(1, leftTorqueNm, rightTorqueNm);
  return {
    leftTorqueNm,
    rightTorqueNm,
    netTorqueNm,
    pivotReactionN,
    isBalanced: Math.abs(netTorqueNm) <= toleranceNm,
  };
}
