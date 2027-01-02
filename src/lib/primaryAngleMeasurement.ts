export const PRIMARY_ANGLE_DEFAULT_DEGREES = 60;
export const PRIMARY_ANGLE_MIN_DEGREES = 0;
export const PRIMARY_ANGLE_MAX_DEGREES = 180;

export type Point2D = { x: number; y: number };

export function normalizePrimaryAngleDegrees(
  value: number,
  fallback = PRIMARY_ANGLE_DEFAULT_DEGREES,
): number {
  const safeFallback = Number.isInteger(fallback)
    && fallback >= PRIMARY_ANGLE_MIN_DEGREES
    && fallback <= PRIMARY_ANGLE_MAX_DEGREES
    ? fallback
    : PRIMARY_ANGLE_DEFAULT_DEGREES;
  return Number.isInteger(value)
    && value >= PRIMARY_ANGLE_MIN_DEGREES
    && value <= PRIMARY_ANGLE_MAX_DEGREES
    ? value
    : safeFallback;
}

export function getPrimaryAnglePoint(
  angleDegrees: number,
  radius: number,
  center: Point2D,
): Point2D {
  const safeAngle = Number.isFinite(angleDegrees)
    && angleDegrees >= PRIMARY_ANGLE_MIN_DEGREES
    && angleDegrees <= PRIMARY_ANGLE_MAX_DEGREES
    ? angleDegrees
    : PRIMARY_ANGLE_DEFAULT_DEGREES;
  const angle = safeAngle * Math.PI / 180;
  return {
    x: center.x + radius * Math.cos(angle),
    y: center.y - radius * Math.sin(angle),
  };
}

export function getPrimaryAngleArcPath(
  angleDegrees: number,
  radius: number,
  center: Point2D,
): string {
  const angle = normalizePrimaryAngleDegrees(angleDegrees);
  if (angle === 0 || !Number.isFinite(radius) || radius <= 0) return '';

  const segments = Math.max(1, Math.ceil(angle / 2));
  return Array.from({ length: segments + 1 }, (_, index) => {
    const point = getPrimaryAnglePoint(angle * index / segments, radius, center);
    const command = index === 0 ? 'M' : 'L';
    return `${command} ${point.x.toFixed(2)} ${point.y.toFixed(2)}`;
  }).join(' ');
}
