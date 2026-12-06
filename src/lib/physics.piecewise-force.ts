export type PiecewiseForceNodes = readonly [number, number, number, number];

export type PiecewiseForceWorkState = {
  progress: number;
  requestedDisplacement: number;
  displacement: number;
  forceAtDisplacementN: number;
  work: number;
  initialKineticEnergy: number;
  kineticEnergy: number;
  speed: number;
  stopped: boolean;
  stoppingDisplacement: number | null;
  segmentIndex: number;
};

function segmentWork(forceStartN: number, forceEndN: number, segmentLengthM: number): number {
  return 0.5 * (forceStartN + forceEndN) * segmentLengthM;
}

function workToPosition(nodes: PiecewiseForceNodes, totalDistanceM: number, positionM: number): number {
  const segmentLengthM = totalDistanceM / 3;
  let workJ = 0;
  for (let index = 0; index < 3; index += 1) {
    const segmentStartM = index * segmentLengthM;
    const traversedM = Math.max(0, Math.min(segmentLengthM, positionM - segmentStartM));
    if (traversedM === 0) continue;
    const forceStartN = nodes[index];
    const slopeNPerM = (nodes[index + 1] - forceStartN) / segmentLengthM;
    const forceAtEndN = forceStartN + slopeNPerM * traversedM;
    workJ += segmentWork(forceStartN, forceAtEndN, traversedM);
    if (traversedM < segmentLengthM) break;
  }
  return workJ;
}

function energyInSegment(energyAtStartJ: number, forceStartN: number, slopeNPerM: number, offsetM: number): number {
  return energyAtStartJ + forceStartN * offsetM + 0.5 * slopeNPerM * offsetM ** 2;
}

function firstRootOnDecreasingInterval(
  energyAtStartJ: number,
  forceStartN: number,
  slopeNPerM: number,
  lowerM: number,
  upperM: number,
): number {
  let low = lowerM;
  let high = upperM;
  for (let iteration = 0; iteration < 80; iteration += 1) {
    const middle = low + (high - low) / 2;
    if (middle === low || middle === high) break;
    if (energyInSegment(energyAtStartJ, forceStartN, slopeNPerM, middle) > 0) low = middle;
    else high = middle;
  }
  return high;
}

/** Finds the first point in a linearly varying-force segment where K reaches zero. */
function firstStoppingOffset(
  energyAtStartJ: number,
  forceStartN: number,
  forceEndN: number,
  segmentLengthM: number,
): number | null {
  const slopeNPerM = (forceEndN - forceStartN) / segmentLengthM;
  if (forceStartN < 0) {
    const minimumM = forceEndN > 0 ? -forceStartN / slopeNPerM : segmentLengthM;
    const minimumEnergyJ = energyInSegment(energyAtStartJ, forceStartN, slopeNPerM, minimumM);
    if (minimumEnergyJ === 0) return minimumM;
    if (minimumEnergyJ < 0) {
      return firstRootOnDecreasingInterval(energyAtStartJ, forceStartN, slopeNPerM, 0, minimumM);
    }
    return null;
  }
  if (forceEndN < 0) {
    const forceZeroM = forceStartN === 0 ? 0 : segmentLengthM * forceStartN / (forceStartN - forceEndN);
    const energyAtEndJ = energyInSegment(energyAtStartJ, forceStartN, slopeNPerM, segmentLengthM);
    if (energyAtEndJ <= 0) {
      return firstRootOnDecreasingInterval(energyAtStartJ, forceStartN, slopeNPerM, forceZeroM, segmentLengthM);
    }
  }
  return null;
}

/**
 * A one-dimensional, one-way work-energy model with exactly three equal-length
 * piecewise-linear force segments. Force values are signed; actual travel stops
 * at the first K=0 root and never continues into an unmodelled reversal.
 */
export function piecewiseForceWorkState(
  massKg: number,
  initialSpeedMPerS: number,
  forceNodesN: PiecewiseForceNodes,
  totalDistanceM: number,
  progress: number,
): PiecewiseForceWorkState {
  if (![massKg, initialSpeedMPerS, totalDistanceM, progress, ...forceNodesN].every(Number.isFinite)
    || massKg <= 0 || initialSpeedMPerS <= 0 || totalDistanceM <= 0 || progress < 0 || progress > 1
    || forceNodesN.length !== 4) {
    throw new RangeError('质量、初速度和总位移必须为正有限数值，四个节点力须为有限数值，进度须在 0 到 1 之间');
  }

  const initialKineticEnergy = 0.5 * massKg * initialSpeedMPerS ** 2;
  const segmentLengthM = totalDistanceM / 3;
  let energyAtSegmentStartJ = initialKineticEnergy;
  let stoppingDisplacement: number | null = null;
  for (let index = 0; index < 3; index += 1) {
    const offsetM = firstStoppingOffset(energyAtSegmentStartJ, forceNodesN[index], forceNodesN[index + 1], segmentLengthM);
    if (offsetM !== null) {
      stoppingDisplacement = index * segmentLengthM + offsetM;
      break;
    }
    energyAtSegmentStartJ += segmentWork(forceNodesN[index], forceNodesN[index + 1], segmentLengthM);
    if (!Number.isFinite(energyAtSegmentStartJ)) throw new RangeError('分段功—能计算超出有限数值范围');
  }

  const requestedDisplacement = totalDistanceM * progress;
  const reachedStoppingPoint = stoppingDisplacement !== null && requestedDisplacement >= stoppingDisplacement;
  const displacement = reachedStoppingPoint ? (stoppingDisplacement ?? requestedDisplacement) : requestedDisplacement;
  const stopped = reachedStoppingPoint;
  const work = stopped ? -initialKineticEnergy : workToPosition(forceNodesN, totalDistanceM, displacement);
  const kineticEnergy = stopped ? 0 : initialKineticEnergy + work;
  const segmentIndex = Math.min(2, Math.floor(displacement / segmentLengthM));
  const localPositionM = Math.max(0, Math.min(segmentLengthM, displacement - segmentIndex * segmentLengthM));
  const forceAtDisplacementN = forceNodesN[segmentIndex]
    + ((forceNodesN[segmentIndex + 1] - forceNodesN[segmentIndex]) / segmentLengthM) * localPositionM;
  const speed = Math.sqrt(2 * kineticEnergy / massKg);
  const result = {
    progress,
    requestedDisplacement,
    displacement,
    forceAtDisplacementN,
    work,
    initialKineticEnergy,
    kineticEnergy,
    speed,
    stopped,
    stoppingDisplacement,
    segmentIndex,
  };
  if (!Number.isFinite(speed) || kineticEnergy < 0 || !Number.isFinite(work)
    || !Number.isFinite(forceAtDisplacementN) || (stoppingDisplacement !== null && !Number.isFinite(stoppingDisplacement))) {
    throw new RangeError('分段功—能模型结果超出有限数值范围');
  }
  return result;
}
