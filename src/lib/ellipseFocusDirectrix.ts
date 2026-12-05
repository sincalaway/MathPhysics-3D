export type EllipseFocusDirectrixOrientation = 'horizontal' | 'vertical';
export type EllipseFocusDirectrixSide = -1 | 1;
export type EllipsePoint2D = { x: number; y: number };

export type EllipseFocusDirectrixModel = {
  majorSemiAxis: number;
  minorSemiAxis: number;
  focalDistance: number;
  eccentricity: number;
  directrixOffset: number;
  orientation: EllipseFocusDirectrixOrientation;
  focusSide: EllipseFocusDirectrixSide;
  angle: number;
  point: EllipsePoint2D;
  focus: EllipsePoint2D;
  directrixCoordinate: number;
  foot: EllipsePoint2D;
  distanceToFocus: number;
  distanceToDirectrix: number;
  ratio: number;
};

/**
 * Build a point on an origin-centered axis-aligned standard ellipse and compare
 * its distances to one matched focus and directrix. The angle is geometric,
 * not time; 0 < eccentricity < 1 excludes the circle, which has no finite directrix.
 */
export function ellipseFocusDirectrixModel(
  majorSemiAxis: number,
  eccentricity: number,
  orientation: EllipseFocusDirectrixOrientation,
  focusSide: EllipseFocusDirectrixSide,
  angle: number,
): EllipseFocusDirectrixModel {
  if (!Number.isFinite(majorSemiAxis) || majorSemiAxis <= 0) {
    throw new RangeError('半长轴 a 必须是有限正数');
  }
  if (!Number.isFinite(eccentricity) || eccentricity <= 0 || eccentricity >= 1) {
    throw new RangeError('非圆椭圆离心率 e 必须满足 0 < e < 1');
  }
  if (orientation !== 'horizontal' && orientation !== 'vertical') {
    throw new RangeError('长轴方向必须为水平或竖直');
  }
  if (focusSide !== -1 && focusSide !== 1) {
    throw new RangeError('焦点侧符号必须为 -1 或 1');
  }
  if (!Number.isFinite(angle)) {
    throw new RangeError('椭圆参数角必须是有限数');
  }

  const a = majorSemiAxis;
  const e = eccentricity;
  const b = a * Math.sqrt(1 - e ** 2);
  const c = a * e;
  const directrixOffset = a / e;
  if (![b, c, directrixOffset].every(Number.isFinite) || b <= 0 || c <= 0 || directrixOffset <= a) {
    throw new RangeError('输入超出可稳定计算的椭圆数值范围');
  }

  const cosine = Math.cos(angle);
  const sine = Math.sin(angle);
  const point = orientation === 'horizontal'
    ? { x: a * cosine, y: b * sine }
    : { x: b * cosine, y: a * sine };
  const focus = orientation === 'horizontal'
    ? { x: focusSide * c, y: 0 }
    : { x: 0, y: focusSide * c };
  const directrixCoordinate = focusSide * directrixOffset;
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
    majorSemiAxis: a,
    minorSemiAxis: b,
    focalDistance: c,
    eccentricity: e,
    directrixOffset,
    orientation,
    focusSide,
    angle,
    point,
    focus,
    directrixCoordinate,
    foot,
    distanceToFocus,
    distanceToDirectrix,
    ratio: distanceToFocus / distanceToDirectrix,
  };
}
