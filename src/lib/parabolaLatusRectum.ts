export type ParabolaLatusRectumOrientation = 'horizontal' | 'vertical';

export type Point2D = { x: number; y: number };

export type ParabolaLatusRectumModel = {
  p: number;
  orientation: ParabolaLatusRectumOrientation;
  equation: string;
  focus: Point2D;
  directrix: { axis: 'x' | 'y'; value: number };
  latusRectumLine: { axis: 'x' | 'y'; value: number };
  endpoints: [Point2D, Point2D];
  length: number;
};

export function parabolaLatusRectumModel(
  p: number,
  orientation: ParabolaLatusRectumOrientation,
): ParabolaLatusRectumModel {
  if (!Number.isFinite(p) || p <= 0) {
    throw new RangeError('抛物线参数 p 必须是有限正数');
  }
  if (orientation !== 'horizontal' && orientation !== 'vertical') {
    throw new RangeError('抛物线方向必须为水平向右或竖直向上');
  }

  if (orientation === 'horizontal') {
    return {
      p,
      orientation,
      equation: `y² = ${4 * p}x`,
      focus: { x: p, y: 0 },
      directrix: { axis: 'x', value: -p },
      latusRectumLine: { axis: 'x', value: p },
      endpoints: [{ x: p, y: -2 * p }, { x: p, y: 2 * p }],
      length: 4 * p,
    };
  }

  return {
    p,
    orientation,
    equation: `x² = ${4 * p}y`,
    focus: { x: 0, y: p },
    directrix: { axis: 'y', value: -p },
    latusRectumLine: { axis: 'y', value: p },
    endpoints: [{ x: -2 * p, y: p }, { x: 2 * p, y: p }],
    length: 4 * p,
  };
}
