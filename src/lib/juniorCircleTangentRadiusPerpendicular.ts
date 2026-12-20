export interface JuniorCircleTangentRadiusState {
  radius: number;
  angleDeg: number;
  angleRad: number;
  center: { x: number; y: number };
  tangentPoint: { x: number; y: number };
  unitTangent: { x: number; y: number };
  dotProduct: number;
  perpendicularAngleDeg: 90;
}

const RADIUS_MIN = 3;
const RADIUS_MAX = 6;
const ANGLE_MIN_DEG = 30;
const ANGLE_MAX_DEG = 150;

/**
 * Builds a tangent-at-T example for a circle centered at the origin.
 * Coordinates use the usual Cartesian convention (positive y upward).
 */
export function computeJuniorCircleTangentRadiusPerpendicular(
  radius: number,
  angleDeg: number,
): JuniorCircleTangentRadiusState {
  if (!Number.isFinite(radius) || radius < RADIUS_MIN || radius > RADIUS_MAX) {
    throw new RangeError(`radius must be finite and in [${RADIUS_MIN}, ${RADIUS_MAX}]`);
  }
  if (!Number.isFinite(angleDeg) || angleDeg < ANGLE_MIN_DEG || angleDeg > ANGLE_MAX_DEG) {
    throw new RangeError(`angleDeg must be finite and in [${ANGLE_MIN_DEG}, ${ANGLE_MAX_DEG}]`);
  }

  const angleRad = angleDeg * Math.PI / 180;
  const cosine = Math.cos(angleRad);
  const sine = Math.sin(angleRad);
  const tangentPoint = { x: radius * cosine, y: radius * sine };
  const unitTangent = { x: -sine, y: cosine };

  return {
    radius,
    angleDeg,
    angleRad,
    center: { x: 0, y: 0 },
    tangentPoint,
    unitTangent,
    dotProduct: tangentPoint.x * unitTangent.x + tangentPoint.y * unitTangent.y,
    perpendicularAngleDeg: 90,
  };
}
