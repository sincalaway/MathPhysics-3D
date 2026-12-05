export type ParabolaNormalsDiscriminantStatus = 'positive' | 'negative' | 'zero' | 'uncertain';

export type ParabolaNormalRoot = {
  t: number;
  multiplicity: 1 | 2 | 3;
  residual: number;
  point: { x: number; y: number };
  coefficients: { a: number; b: number; c: number };
};

export type ParabolaNormalsFromPointModel = {
  p: number;
  h: number;
  k: number;
  discriminant: number;
  discriminantStatus: ParabolaNormalsDiscriminantStatus;
  polynomial: { a: number; b: number; c: number; d: number };
  roots: ParabolaNormalRoot[];
  distinctRootCount: number;
  rootCountWithMultiplicity: 3;
};

const TWO_PI = 2 * Math.PI;
const RELATIVE_ERROR_FACTOR = 2e-12;
const cubeRoot = (value: number) => Math.sign(value) * Math.pow(Math.abs(value), 1 / 3);
const finite = (value: number, name: string) => {
  if (!Number.isFinite(value)) throw new RangeError(`抛物线法线计算结果 ${name} 溢出`);
  return value;
};

function deduplicate(values: number[], tolerance: number): number[] {
  return values.sort((a, b) => a - b).filter((value, index, sorted) => index === 0 || Math.abs(value - sorted[index - 1]) > tolerance);
}

/** Solve pt³+(2p−h)t−k=0 for all numerically distinguishable real parameters t. */
export function parabolaNormalsFromPoint(p: number, h: number, k: number): ParabolaNormalsFromPointModel {
  if (![p, h, k].every(Number.isFinite) || p <= 0) throw new RangeError('p 必须为有限正数，Q=(h,k) 必须为有限点');
  const a = finite((2 * p - h) / p, '三次项归一化系数');
  const b = finite(-k / p, '常数项归一化系数');
  const rawDiscriminant = finite(-4 * a ** 3 - 27 * b ** 2, '判别式');
  // No absolute floor: the tolerance scales with the terms that form the discriminant.
  const scale = Math.max(Math.abs(4 * a ** 3), Math.abs(27 * b ** 2));
  const tolerance = RELATIVE_ERROR_FACTOR * scale;
  const isNearMultiple = rawDiscriminant !== 0 && Math.abs(rawDiscriminant) <= tolerance;
  const discriminantStatus: ParabolaNormalsDiscriminantStatus = rawDiscriminant === 0
    ? 'zero'
    : isNearMultiple ? 'uncertain' : rawDiscriminant > 0 ? 'positive' : 'negative';

  let roots: number[];
  let repeatedRoot: number | undefined;
  if (rawDiscriminant > 0) {
    if (b === 0) {
      const radius = Math.sqrt(-a);
      roots = [-radius, 0, radius];
    } else {
    const radius = 2 * Math.sqrt(Math.max(0, -a / 3));
    const argument = Math.max(-1, Math.min(1, (3 * b / (2 * a)) * Math.sqrt(-3 / a)));
    const theta = Math.acos(argument);
    roots = [0, 1, 2].map((index) => radius * Math.cos((theta + TWO_PI * index) / 3));
    }
  } else if (rawDiscriminant < 0) {
    const half = -b / 2;
    const radicand = Math.max(0, half * half + (a / 3) ** 3);
    const u = cubeRoot(half + Math.sqrt(radicand));
    const v = cubeRoot(half - Math.sqrt(radicand));
    roots = [u + v];
  } else if (a === 0 && b === 0) {
    roots = [0];
    repeatedRoot = 0;
  } else {
    const repeated = -3 * b / (2 * a);
    const simple = 3 * b / a;
    roots = [repeated, simple];
    repeatedRoot = repeated;
  }

  // Do not round small nonzero t to zero; tolerance has no absolute floor.
  const rootMagnitude = Math.max(...roots.map((root) => Math.abs(root)), Number.MIN_VALUE);
  const rootTolerance = RELATIVE_ERROR_FACTOR * rootMagnitude;
  const uniqueRoots = deduplicate(roots, rootTolerance);
  const rootData = uniqueRoots.map((t) => {
    const repeatedTolerance = RELATIVE_ERROR_FACTOR * Math.max(Math.abs(t), Math.abs(repeatedRoot ?? 0), Number.MIN_VALUE);
    const isRepeated = rawDiscriminant === 0 && repeatedRoot !== undefined && Math.abs(t - repeatedRoot) <= repeatedTolerance;
    const multiplicity = (isRepeated ? (a === 0 && b === 0 ? 3 : 2) : 1) as 1 | 2 | 3;
    const t2 = finite(t * t, 't²');
    const point = { x: finite(p * t2, 'pt²'), y: finite(2 * p * t, '2pt') };
    const c = finite(-p * t * (t2 + 2), 'pt(t²+2)');
    const residual = finite(p * t * t2 + (2 * p - h) * t - k, '回代残差');
    return { t, multiplicity, residual, point, coefficients: { a: t, b: 1, c } } satisfies ParabolaNormalRoot;
  });
  return {
    p, h, k,
    discriminant: rawDiscriminant,
    discriminantStatus,
    polynomial: { a: p, b: 0, c: 2 * p - h, d: -k },
    roots: rootData,
    distinctRootCount: rootData.length,
    rootCountWithMultiplicity: 3,
  };
}
