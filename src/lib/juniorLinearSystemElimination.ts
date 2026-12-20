export interface ExactRational {
  numerator: number;
  denominator: number;
  label: string;
}

export interface JuniorLinearSystemEliminationState {
  a: number;
  k: number;
  u: number;
  v: number;
  firstEquation: string;
  secondEquation: string;
  multipliedFirstEquation: string;
  eliminatedEquation: string;
  x: ExactRational;
  y: ExactRational;
  orderedPair: string;
  firstCheck: string;
  secondCheck: string;
  checksPass: boolean;
}

export interface JuniorLinearSystemEliminationStep {
  index: 0 | 1 | 2 | 3 | 4 | 5 | 6;
  title: string;
  progress: number;
}

const stepTitles = [
  '原方程组',
  '倍乘第一式',
  '相加消元',
  '解出 x',
  '回代求 y',
  '写成有序对',
  '代回两式检验',
] as const;

function greatestCommonDivisor(first: number, second: number): number {
  let a = Math.abs(first);
  let b = Math.abs(second);
  while (b !== 0) [a, b] = [b, a % b];
  return a || 1;
}

function integerText(value: number): string {
  return value < 0 ? `−${Math.abs(value)}` : String(value);
}

function rational(numerator: number, denominator: number): ExactRational {
  if (!Number.isSafeInteger(numerator) || !Number.isSafeInteger(denominator) || denominator === 0) {
    throw new RangeError('方程组解超出安全整数范围，无法精确表示。');
  }
  const sign = denominator < 0 ? -1 : 1;
  const divisor = greatestCommonDivisor(numerator, denominator);
  const reducedNumerator = (numerator * sign) / divisor;
  const reducedDenominator = Math.abs(denominator) / divisor;
  return {
    numerator: reducedNumerator,
    denominator: reducedDenominator,
    label: reducedDenominator === 1
      ? integerText(reducedNumerator)
      : `${integerText(reducedNumerator)}/${reducedDenominator}`,
  };
}

function linearExpression(coefficientX: number, coefficientY: number): string {
  const terms = [[coefficientX, 'x'], [coefficientY, 'y']] as const;
  return terms
    .filter(([coefficient]) => coefficient !== 0)
    .map(([coefficient, variable], index) => {
      const magnitude = Math.abs(coefficient);
      const term = `${magnitude === 1 ? '' : magnitude}${variable}`;
      if (index === 0) return coefficient < 0 ? `−${term}` : term;
      return `${coefficient < 0 ? ' − ' : ' + '}${term}`;
    })
    .join('');
}

function parenthesized(value: ExactRational): string {
  return `(${value.label})`;
}

export function computeJuniorLinearSystemElimination(
  a: number,
  k: number,
  u: number,
  v: number,
): JuniorLinearSystemEliminationState {
  if (![a, k, u, v].every(Number.isSafeInteger)) {
    throw new RangeError('消元演示仅接受安全范围内的整数参数。');
  }
  if (a < 1 || a > 4 || k < 1 || k > 4) {
    throw new RangeError('a 与 k 需在 1 至 4 的演示范围内。');
  }
  if (u < -6 || u > 12 || v < -6 || v > 12) {
    throw new RangeError('等式右侧常数需在 −6 至 12 的演示范围内。');
  }

  const eliminationMultiplier = k;
  const remainingCoefficient = a * k + 1;
  const remainingConstant = k * u + v;
  const x = rational(remainingConstant, remainingCoefficient);
  const y = rational(u - a * v, remainingCoefficient);
  const firstEquation = `${linearExpression(a, 1)} = ${integerText(u)}`;
  const secondEquation = `${linearExpression(1, -k)} = ${integerText(v)}`;
  const multipliedFirstEquation = `${linearExpression(a * eliminationMultiplier, eliminationMultiplier)} = ${integerText(u * eliminationMultiplier)}`;
  const eliminatedEquation = `${remainingCoefficient}x = ${integerText(remainingConstant)}`;
  const orderedPair = `(${x.label}, ${y.label})`;

  const firstCheckPasses = a * x.numerator * y.denominator + y.numerator * x.denominator
    === u * x.denominator * y.denominator;
  const secondCheckPasses = x.numerator * y.denominator - k * y.numerator * x.denominator
    === v * x.denominator * y.denominator;
  const firstCheck = `${a}×${parenthesized(x)} + ${parenthesized(y)} = ${integerText(u)} ${firstCheckPasses ? '✓' : '✗'}`;
  const secondCheck = `${x.label} − ${k}×${parenthesized(y)} = ${integerText(v)} ${secondCheckPasses ? '✓' : '✗'}`;

  return {
    a,
    k,
    u,
    v,
    firstEquation,
    secondEquation,
    multipliedFirstEquation,
    eliminatedEquation,
    x,
    y,
    orderedPair,
    firstCheck,
    secondCheck,
    checksPass: firstCheckPasses && secondCheckPasses,
  };
}

export function getJuniorLinearSystemEliminationStep(progress: number): JuniorLinearSystemEliminationStep {
  const normalizedProgress = Number.isFinite(progress) ? Math.max(0, Math.min(1, progress)) : 0;
  const index = Math.min(6, Math.floor(normalizedProgress * 7)) as JuniorLinearSystemEliminationStep['index'];
  return { index, title: stepTitles[index], progress: normalizedProgress };
}
