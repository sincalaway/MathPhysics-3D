export type ParabolaTangentsDiscriminantStatus = 'positive' | 'negative' | 'zero' | 'uncertain';
export type ParabolaTangentRoot = {
  t: number;
  residual: number;
  point: { x: number; y: number };
  coefficients: { a: number; b: number; c: number };
};
export type ParabolaTangentsFromPointModel = {
  p: number; h: number; k: number;
  discriminant: number;
  discriminantStatus: ParabolaTangentsDiscriminantStatus;
  roots: ParabolaTangentRoot[];
  distinctRootCount: number;
};
const RELATIVE_ERROR_FACTOR = 2e-12;
const finite = (value: number, name: string) => {
  if (!Number.isFinite(value)) throw new RangeError(`抛物线切线计算结果 ${name} 溢出`);
  return value;
};
/** Solve pt²−kt+h=0 for distinct real tangent parameters. */
export function parabolaTangentsFromPoint(p: number, h: number, k: number): ParabolaTangentsFromPointModel {
  if (![p, h, k].every(Number.isFinite) || p <= 0) throw new RangeError('p 必须为有限正数，Q=(h,k) 必须为有限点');
  const discriminant = finite(k * k - 4 * p * h, '判别式 S');
  const scale = Math.max(Math.abs(k * k), Math.abs(4 * p * h), Number.MIN_VALUE);
  const nearBoundary = discriminant !== 0 && Math.abs(discriminant) <= RELATIVE_ERROR_FACTOR * scale;
  const discriminantStatus = discriminant === 0 ? 'zero' : nearBoundary ? 'uncertain' : discriminant > 0 ? 'positive' : 'negative';
  let values: number[] = [];
  if (discriminant > 0) {
    const root = Math.sqrt(discriminant);
    // Compute the root without subtracting nearly equal numbers, then use the
    // product of roots h/p for its partner. Halving first avoids extra overflow.
    const q = k / 2 + (k < 0 ? -root / 2 : root / 2);
    values = [q / p, h / q].sort((a, b) => a - b);
  } else if (discriminant === 0) {
    values = [k / (2 * p)];
  }
  const roots = values.map((t) => {
    const t2 = finite(t * t, 't²');
    const x = finite(p * t2, 'pt²');
    const y = finite(2 * p * t, '2pt');
    const c = finite(p * t2, 'pt²');
    const residual = finite(p * t2 - k * t + h, '回代残差');
    return { t, residual, point: { x, y }, coefficients: { a: 1, b: -t, c } } satisfies ParabolaTangentRoot;
  });
  return { p, h, k, discriminant, discriminantStatus, roots, distinctRootCount: roots.length };
}
