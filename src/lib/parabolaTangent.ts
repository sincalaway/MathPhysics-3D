export type ParabolaTangentOrientation = 'horizontal' | 'vertical';

export type ParabolaTangentModel = {
  p: number;
  t: number;
  orientation: ParabolaTangentOrientation;
  point: { x: number; y: number };
  coefficients: { a: number; b: number; c: number };
};

function finiteOrThrow(value: number, name: string): number {
  if (!Number.isFinite(value)) {
    throw new RangeError(`抛物线切线计算结果 ${name} 溢出`);
  }
  return value;
}

export function parabolaTangentModel(
  p: number,
  t: number,
  orientation: ParabolaTangentOrientation,
): ParabolaTangentModel {
  if (!Number.isFinite(p) || p <= 0) {
    throw new RangeError('抛物线参数 p 必须是有限正数');
  }
  if (!Number.isFinite(t)) {
    throw new RangeError('切点参数 t 必须是有限数');
  }
  if (orientation !== 'horizontal' && orientation !== 'vertical') {
    throw new RangeError('抛物线方向必须为 horizontal 或 vertical');
  }

  const tSquared = finiteOrThrow(t * t, 't²');
  const pt = finiteOrThrow(p * t, 'pt');
  const ptSquared = finiteOrThrow(p * tSquared, 'pt²');
  const doublePt = finiteOrThrow(2 * pt, '2pt');

  if (orientation === 'horizontal') {
    return {
      p,
      t,
      orientation,
      point: { x: ptSquared, y: doublePt },
      coefficients: { a: 1, b: -t, c: ptSquared },
    };
  }

  return {
    p,
    t,
    orientation,
    point: { x: doublePt, y: ptSquared },
    coefficients: { a: -t, b: 1, c: ptSquared },
  };
}
