export type HyperbolaOrientation = 'horizontal' | 'vertical';
export type HyperbolaBranch = -1 | 1;
export type HyperbolaPoint2D = { x: number; y: number };

function assertAxes(major: number, conjugate: number): void {
  if (!Number.isFinite(major) || !Number.isFinite(conjugate) || major <= 0 || conjugate <= 0) {
    throw new RangeError('双曲线半实轴 a 与半共轭轴 b 必须都是有限正数');
  }
}

function assertOrientation(orientation: HyperbolaOrientation): void {
  if (orientation !== 'horizontal' && orientation !== 'vertical') {
    throw new RangeError('双曲线实轴方向必须是水平或竖直');
  }
}

function assertBranch(branch: number): asserts branch is HyperbolaBranch {
  if (branch !== -1 && branch !== 1) throw new RangeError('双曲线分支符号必须是 −1 或 1');
}

export function hyperbolaCenterToFocusDistance(major: number, conjugate: number): number {
  assertAxes(major, conjugate);
  return Math.hypot(major, conjugate);
}

export function hyperbolaFoci(
  major: number,
  conjugate: number,
  orientation: HyperbolaOrientation,
): [HyperbolaPoint2D, HyperbolaPoint2D] {
  assertAxes(major, conjugate);
  assertOrientation(orientation);
  const centerToFocus = hyperbolaCenterToFocusDistance(major, conjugate);
  return orientation === 'horizontal'
    ? [{ x: -centerToFocus, y: 0 }, { x: centerToFocus, y: 0 }]
    : [{ x: 0, y: -centerToFocus }, { x: 0, y: centerToFocus }];
}

export function hyperbolaAsymptoteSlope(
  major: number,
  conjugate: number,
  orientation: HyperbolaOrientation,
): number {
  assertAxes(major, conjugate);
  assertOrientation(orientation);
  return orientation === 'horizontal' ? conjugate / major : major / conjugate;
}

export function hyperbolaPoint(
  major: number,
  conjugate: number,
  orientation: HyperbolaOrientation,
  branch: HyperbolaBranch,
  parameter: number,
): HyperbolaPoint2D {
  assertAxes(major, conjugate);
  assertOrientation(orientation);
  assertBranch(branch);
  if (!Number.isFinite(parameter)) throw new RangeError('双曲线参数必须是有限数');

  const hyperbolicCosine = Math.cosh(parameter);
  const hyperbolicSine = Math.sinh(parameter);
  const point = orientation === 'horizontal'
    ? { x: branch * major * hyperbolicCosine, y: conjugate * hyperbolicSine }
    : { x: conjugate * hyperbolicSine, y: branch * major * hyperbolicCosine };
  if (!Number.isFinite(point.x) || !Number.isFinite(point.y)) {
    throw new RangeError('双曲线参数点超出当前数值精度可表示范围');
  }
  return point;
}

export function hyperbolaFocalDistanceDifference(
  major: number,
  conjugate: number,
  orientation: HyperbolaOrientation,
  branch: HyperbolaBranch,
  parameter: number,
): number {
  const point = hyperbolaPoint(major, conjugate, orientation, branch, parameter);
  assertOrientation(orientation);
  const [focus1, focus2] = hyperbolaFoci(major, conjugate, orientation);
  const distanceTo = (focus: HyperbolaPoint2D) => Math.hypot(point.x - focus.x, point.y - focus.y);
  return Math.abs(distanceTo(focus1) - distanceTo(focus2));
}
