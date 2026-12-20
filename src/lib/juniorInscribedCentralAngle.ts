export type JuniorInscribedCentralAnglePoint = { x: number; y: number };

export interface JuniorInscribedCentralAngleState {
  angle: number;
  vertexAngle: number;
  radius: number;
  center: JuniorInscribedCentralAnglePoint;
  pointA: JuniorInscribedCentralAnglePoint;
  pointB: JuniorInscribedCentralAnglePoint;
  pointC: JuniorInscribedCentralAnglePoint;
  centralAngle: number;
  inscribedAngle: number;
}

const MIN_ANGLE = 40;
const MAX_ANGLE = 160;
const MIN_VERTEX_ANGLE = 140;
const MAX_VERTEX_ANGLE = 220;

function assertFiniteInRange(value: number, name: string, min: number, max: number): void {
  if (!Number.isFinite(value) || value < min || value > max) {
    throw new RangeError(`${name} must be a finite number in [${min}, ${max}] degrees`);
  }
}

function pointOnCircle(radius: number, degrees: number): JuniorInscribedCentralAnglePoint {
  const radians = degrees * Math.PI / 180;
  const point = { x: radius * Math.cos(radians), y: radius * Math.sin(radians) };
  if (!Number.isFinite(point.x) || !Number.isFinite(point.y)) {
    throw new RangeError('computed circle points must be finite');
  }
  return point;
}

/**
 * Model O, A, B and C on one circle. A and B are symmetric about the
 * right-hand radius, while C stays on the left-hand circumference (the major
 * arc AB). Thus the inscribed angle at C subtends the minor arc AB.
 */
export function computeJuniorInscribedCentralAngle(
  angle: number,
  vertexAngle: number,
  radius = 4,
): JuniorInscribedCentralAngleState {
  assertFiniteInRange(angle, 'angle', MIN_ANGLE, MAX_ANGLE);
  assertFiniteInRange(vertexAngle, 'vertexAngle', MIN_VERTEX_ANGLE, MAX_VERTEX_ANGLE);
  if (!Number.isFinite(radius) || radius <= 0) {
    throw new RangeError('radius must be a positive finite number');
  }

  const center = { x: 0, y: 0 };
  const halfAngle = angle / 2;
  const pointA = pointOnCircle(radius, -halfAngle);
  const pointB = pointOnCircle(radius, halfAngle);
  const pointC = pointOnCircle(radius, vertexAngle);
  const inscribedAngle = angle / 2;
  if (!Number.isFinite(inscribedAngle) || Math.abs(inscribedAngle - angle / 2) > Number.EPSILON) {
    throw new RangeError('computed angle values must be finite');
  }

  return {
    angle,
    vertexAngle,
    radius,
    center,
    pointA,
    pointB,
    pointC,
    centralAngle: angle,
    inscribedAngle,
  };
}
