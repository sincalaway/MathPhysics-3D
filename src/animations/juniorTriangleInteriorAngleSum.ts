export type TriangleInteriorAngles = {
  alpha: number;
  beta: number;
  gamma: number;
};

export type Point = {
  x: number;
  y: number;
};

export type TriangleVertices = {
  a: Point;
  b: Point;
  c: Point;
};

const DEGREES_TO_RADIANS = Math.PI / 180;

export function getTriangleInteriorAngles(alpha: number, beta: number): TriangleInteriorAngles | null {
  if (!Number.isFinite(alpha) || !Number.isFinite(beta) || alpha <= 0 || beta <= 0 || alpha + beta >= 180) {
    return null;
  }

  return { alpha, beta, gamma: 180 - alpha - beta };
}

export function getTriangleVertices(
  alpha: number,
  beta: number,
  baseLength = 390,
  origin: Point = { x: 95, y: 330 },
): TriangleVertices | null {
  if (!Number.isFinite(baseLength) || baseLength <= 0 || !Number.isFinite(origin.x) || !Number.isFinite(origin.y)) {
    return null;
  }
  if (!getTriangleInteriorAngles(alpha, beta)) return null;

  const alphaRadians = alpha * DEGREES_TO_RADIANS;
  const betaRadians = beta * DEGREES_TO_RADIANS;
  const sumRadians = (alpha + beta) * DEGREES_TO_RADIANS;
  const denominator = Math.sin(sumRadians);
  if (Math.abs(denominator) < 1e-12) return null;

  const height = baseLength * Math.sin(alphaRadians) * Math.sin(betaRadians) / denominator;
  const offsetFromA = baseLength * Math.sin(betaRadians) * Math.cos(alphaRadians) / denominator;
  const a = { ...origin };
  const b = { x: origin.x + baseLength, y: origin.y };
  const c = { x: origin.x + offsetFromA, y: origin.y - height };
  if (![height, offsetFromA, c.x, c.y].every(Number.isFinite) || height <= 0) {
    return null;
  }

  return { a, b, c };
}
