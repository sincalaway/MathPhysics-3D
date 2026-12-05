export type ParabolaOrientation = 'horizontal' | 'vertical';
export type ParabolaPoint2D = { x: number; y: number };

function assertP(p: number): void {
  if (!Number.isFinite(p) || p <= 0) throw new RangeError('抛物线参数 p 必须是有限正数');
}

function assertOrientation(orientation: string): asserts orientation is ParabolaOrientation {
  if (orientation !== 'horizontal' && orientation !== 'vertical') throw new RangeError('抛物线开口方向必须是水平向右或竖直向上');
}

function assertFinite(value: number, label: string): void {
  if (!Number.isFinite(value)) throw new RangeError(`抛物线${label}必须是有限数`);
}

export function parabolaFocus(p: number, orientation: ParabolaOrientation): ParabolaPoint2D {
  assertP(p); assertOrientation(orientation);
  return orientation === 'horizontal' ? { x: p, y: 0 } : { x: 0, y: p };
}

export function parabolaDirectrix(p: number, orientation: ParabolaOrientation): number {
  assertP(p); assertOrientation(orientation);
  return -p;
}

/** Parameter points: horizontal y²=4px => (pt²,2pt); vertical x²=4py => (2pt,pt²). */
export function parabolaPoint(p: number, orientation: ParabolaOrientation, parameter: number): ParabolaPoint2D {
  assertP(p); assertOrientation(orientation); assertFinite(parameter, '参数 t');
  const point = orientation === 'horizontal'
    ? { x: p * parameter ** 2, y: 2 * p * parameter }
    : { x: 2 * p * parameter, y: p * parameter ** 2 };
  if (!Number.isFinite(point.x) || !Number.isFinite(point.y)) throw new RangeError('抛物线参数点超出当前数值精度可表示范围');
  return point;
}

export function parabolaFootOnDirectrix(p: number, orientation: ParabolaOrientation, parameter: number): ParabolaPoint2D {
  const point = parabolaPoint(p, orientation, parameter);
  const directrix = parabolaDirectrix(p, orientation);
  return orientation === 'horizontal' ? { x: directrix, y: point.y } : { x: point.x, y: directrix };
}

export function distanceBetweenPoints(a: ParabolaPoint2D, b: ParabolaPoint2D): number {
  return Math.hypot(a.x - b.x, a.y - b.y);
}

export function parabolaFocusDistance(p: number, orientation: ParabolaOrientation, parameter: number): number {
  return distanceBetweenPoints(parabolaPoint(p, orientation, parameter), parabolaFocus(p, orientation));
}

export function parabolaDirectrixDistance(p: number, orientation: ParabolaOrientation, parameter: number): number {
  const point = parabolaPoint(p, orientation, parameter);
  return Math.abs(orientation === 'horizontal' ? point.x - parabolaDirectrix(p, orientation) : point.y - parabolaDirectrix(p, orientation));
}
