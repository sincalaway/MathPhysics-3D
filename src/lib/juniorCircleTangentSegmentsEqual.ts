export interface JuniorCircleTangentSegmentsEqualState {
  radius: number;
  clearance: number;
  centerDistance: number;
  tangentLength: number;
  center: { x: number; y: number };
  externalPoint: { x: number; y: number };
  upperTangentPoint: { x: number; y: number };
  lowerTangentPoint: { x: number; y: number };
  upperTangentVector: { x: number; y: number };
  lowerTangentVector: { x: number; y: number };
  upperTangentLength: number;
  lowerTangentLength: number;
  upperOrthogonalityDot: number;
  lowerOrthogonalityDot: number;
  lengthDifference: number;
}

const RADIUS_MIN = 2;
const RADIUS_MAX = 6;
const CLEARANCE_MIN = 1;
const CLEARANCE_MAX = 4;

/**
 * Builds the two tangent segments from P=(r+clearance, 0) to a circle
 * centered at O=(0, 0). The display parameters are finite examples only.
 */
export function computeJuniorCircleTangentSegmentsEqual(
  radius: number,
  clearance: number,
): JuniorCircleTangentSegmentsEqualState {
  if (!Number.isFinite(radius) || radius < RADIUS_MIN || radius > RADIUS_MAX) {
    throw new RangeError(`radius must be finite and in [${RADIUS_MIN}, ${RADIUS_MAX}]`);
  }
  if (!Number.isFinite(clearance) || clearance < CLEARANCE_MIN || clearance > CLEARANCE_MAX) {
    throw new RangeError(`clearance must be finite and in [${CLEARANCE_MIN}, ${CLEARANCE_MAX}]`);
  }

  const centerDistance = radius + clearance;
  if (!(centerDistance > radius)) {
    throw new RangeError('the external point must be outside the circle');
  }

  const tangentLength = Math.sqrt(centerDistance * centerDistance - radius * radius);
  const tangentX = radius * radius / centerDistance;
  const tangentY = radius * tangentLength / centerDistance;
  const center = { x: 0, y: 0 };
  const externalPoint = { x: centerDistance, y: 0 };
  const upperTangentPoint = { x: tangentX, y: tangentY };
  const lowerTangentPoint = { x: tangentX, y: -tangentY };
  const upperTangentVector = {
    x: externalPoint.x - upperTangentPoint.x,
    y: externalPoint.y - upperTangentPoint.y,
  };
  const lowerTangentVector = {
    x: externalPoint.x - lowerTangentPoint.x,
    y: externalPoint.y - lowerTangentPoint.y,
  };
  const upperTangentLength = Math.hypot(upperTangentVector.x, upperTangentVector.y);
  const lowerTangentLength = Math.hypot(lowerTangentVector.x, lowerTangentVector.y);
  const upperOrthogonalityDot = upperTangentPoint.x * upperTangentVector.x
    + upperTangentPoint.y * upperTangentVector.y;
  const lowerOrthogonalityDot = lowerTangentPoint.x * lowerTangentVector.x
    + lowerTangentPoint.y * lowerTangentVector.y;

  return {
    radius,
    clearance,
    centerDistance,
    tangentLength,
    center,
    externalPoint,
    upperTangentPoint,
    lowerTangentPoint,
    upperTangentVector,
    lowerTangentVector,
    upperTangentLength,
    lowerTangentLength,
    upperOrthogonalityDot,
    lowerOrthogonalityDot,
    lengthDifference: upperTangentLength - lowerTangentLength,
  };
}
