export type ParabolaNormalOrientation = 'horizontal' | 'vertical';

export type ParabolaNormalModel = {
  p: number;
  t: number;
  orientation: ParabolaNormalOrientation;
  point: { x: number; y: number };
  coefficients: { a: number; b: number; c: number };
};

function finiteOrThrow(value: number, name: string): number {
  if (!Number.isFinite(value)) throw new RangeError(`抛物线法线计算结果 ${name} 溢出`);
  return value;
}

export function parabolaNormalModel(p: number, t: number, orientation: ParabolaNormalOrientation): ParabolaNormalModel {
  if (!Number.isFinite(p) || p <= 0) throw new RangeError('抛物线参数 p 必须是有限正数');
  if (!Number.isFinite(t)) throw new RangeError('法线参数 t 必须是有限数');
  if (orientation !== 'horizontal' && orientation !== 'vertical') throw new RangeError('抛物线方向必须为 horizontal 或 vertical');
  const tSquared = finiteOrThrow(t * t, 't²');
  const pt = finiteOrThrow(p * t, 'pt');
  const ptSquared = finiteOrThrow(p * tSquared, 'pt²');
  const pointX = orientation === 'horizontal' ? ptSquared : finiteOrThrow(2 * pt, '2pt');
  const pointY = orientation === 'horizontal' ? finiteOrThrow(2 * pt, '2pt') : ptSquared;
  const c = finiteOrThrow(-pt * (tSquared + 2), 'pt(t²+2)');
  return {
    p, t, orientation,
    point: { x: pointX, y: pointY },
    coefficients: orientation === 'horizontal' ? { a: t, b: 1, c } : { a: 1, b: t, c },
  };
}
