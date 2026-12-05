export type EllipseOrientation = 'horizontal' | 'vertical';
export type Point2D = { x: number; y: number };

function assertEllipseAxes(major: number, minor: number): void {
  if (!Number.isFinite(major) || !Number.isFinite(minor) || major <= 0 || minor <= 0 || minor > major) {
    throw new RangeError('椭圆半轴必须满足 a≥b>0');
  }
}

function assertOrientation(orientation: EllipseOrientation): void {
  if (orientation !== 'horizontal' && orientation !== 'vertical') {
    throw new RangeError('椭圆长轴方向必须是水平或竖直');
  }
}

export function ellipseFocalDistance(major: number, minor: number): number {
  assertEllipseAxes(major, minor);
  return Math.sqrt(Math.max(0, major * major - minor * minor));
}

export function ellipsePoint(
  major: number,
  minor: number,
  orientation: EllipseOrientation,
  angleRadians: number,
): Point2D {
  assertEllipseAxes(major, minor);
  assertOrientation(orientation);
  if (!Number.isFinite(angleRadians)) throw new RangeError('椭圆参数角必须是有限数');
  const cosine = Math.cos(angleRadians);
  const sine = Math.sin(angleRadians);
  return orientation === 'horizontal'
    ? { x: major * cosine, y: minor * sine }
    : { x: minor * cosine, y: major * sine };
}

export function ellipseFocalDistanceSum(
  major: number,
  minor: number,
  orientation: EllipseOrientation,
  angleRadians: number,
): number {
  const point = ellipsePoint(major, minor, orientation, angleRadians);
  const focalDistance = ellipseFocalDistance(major, minor);
  const focus1 = orientation === 'horizontal' ? { x: -focalDistance, y: 0 } : { x: 0, y: -focalDistance };
  const focus2 = orientation === 'horizontal' ? { x: focalDistance, y: 0 } : { x: 0, y: focalDistance };
  const distanceTo = (focus: Point2D) => Math.hypot(point.x - focus.x, point.y - focus.y);
  return distanceTo(focus1) + distanceTo(focus2);
}
