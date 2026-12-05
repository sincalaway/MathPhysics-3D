export type HyperbolaFocusDirectrixOrientation = 'horizontal' | 'vertical';
export type HyperbolaFocusDirectrixBranch = -1 | 1;

export type Point2D = { x: number; y: number };

export type HyperbolaFocusDirectrixModel = {
  transverseSemiAxis: number;
  conjugateSemiAxis: number;
  focalDistance: number;
  eccentricity: number;
  directrixOffset: number;
  orientation: HyperbolaFocusDirectrixOrientation;
  branch: HyperbolaFocusDirectrixBranch;
  parameter: number;
  point: Point2D;
  focus: Point2D;
  directrixCoordinate: number;
  foot: Point2D;
  distanceToFocus: number;
  distanceToDirectrix: number;
  ratio: number;
};

/**
 * Build a point on one branch of an origin-centered standard hyperbola and
 * compare its distance to that branch's corresponding focus and directrix.
 * The nonnegative hyperbolic parameter is a visualization coordinate, not time.
 */
export function hyperbolaFocusDirectrixModel(
  transverseSemiAxis: number,
  eccentricity: number,
  orientation: HyperbolaFocusDirectrixOrientation,
  branch: HyperbolaFocusDirectrixBranch,
  parameter: number,
): HyperbolaFocusDirectrixModel {
  if (!Number.isFinite(transverseSemiAxis) || transverseSemiAxis <= 0) {
    throw new RangeError('半实轴 a 必须是有限正数');
  }
  if (!Number.isFinite(eccentricity) || eccentricity <= 1) {
    throw new RangeError('双曲线离心率 e 必须大于 1');
  }
  if (orientation !== 'horizontal' && orientation !== 'vertical') {
    throw new RangeError('实轴方向必须为水平或竖直');
  }
  if (branch !== -1 && branch !== 1) {
    throw new RangeError('分支符号必须为 -1 或 1');
  }
  if (!Number.isFinite(parameter) || parameter < 0) {
    throw new RangeError('双曲线参数 t 必须是有限非负数');
  }

  const a = transverseSemiAxis;
  const e = eccentricity;
  const b = a * Math.sqrt(e ** 2 - 1);
  const c = a * e;
  const directrixOffset = a / e;
  const cosh = Math.cosh(parameter);
  const sinh = Math.sinh(parameter);
  const point = orientation === 'horizontal'
    ? { x: branch * a * cosh, y: b * sinh }
    : { x: b * sinh, y: branch * a * cosh };
  const focus = orientation === 'horizontal'
    ? { x: branch * c, y: 0 }
    : { x: 0, y: branch * c };
  const directrixCoordinate = branch * directrixOffset;
  const foot = orientation === 'horizontal'
    ? { x: directrixCoordinate, y: point.y }
    : { x: point.x, y: directrixCoordinate };
  const distanceToFocus = Math.hypot(point.x - focus.x, point.y - focus.y);
  const distanceToDirectrix = Math.abs(
    orientation === 'horizontal'
      ? point.x - directrixCoordinate
      : point.y - directrixCoordinate,
  );

  return {
    transverseSemiAxis: a,
    conjugateSemiAxis: b,
    focalDistance: c,
    eccentricity: e,
    directrixOffset,
    orientation,
    branch,
    parameter,
    point,
    focus,
    directrixCoordinate,
    foot,
    distanceToFocus,
    distanceToDirectrix,
    ratio: distanceToFocus / distanceToDirectrix,
  };
}
