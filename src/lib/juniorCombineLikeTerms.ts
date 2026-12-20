export type JuniorLikeTermKey = 'quadratic' | 'linear' | 'constant';

export type JuniorLikeTermGroup = {
  key: JuniorLikeTermKey;
  label: string;
  monomial: 'x²' | 'x' | '1';
  coefficients: readonly [number, number];
  coefficientSum: number;
};

export type JuniorCombineLikeTermsResult = {
  a: number;
  b: number;
  c: number;
  groups: readonly JuniorLikeTermGroup[];
  inputExpression: string;
  simplifiedExpression: string;
};

const MIN_COEFFICIENT = -5;
const MAX_COEFFICIENT = 5;
const COEFFICIENT_STEP = 0.5;

function normalizeZero(value: number): number {
  return Object.is(value, -0) || value === 0 ? 0 : value;
}

function validateCoefficient(value: number, name: string): number {
  if (!Number.isFinite(value)
    || value < MIN_COEFFICIENT
    || value > MAX_COEFFICIENT
    || Math.abs(value / COEFFICIENT_STEP - Math.round(value / COEFFICIENT_STEP)) > 1e-9) {
    throw new RangeError(`${name} must be a finite half-step coefficient between -5 and 5`);
  }
  return normalizeZero(value);
}

function formatNumber(value: number): string {
  const normalized = normalizeZero(value);
  const magnitude = Math.abs(normalized);
  const formatted = Number.isInteger(magnitude)
    ? String(magnitude)
    : magnitude.toFixed(2).replace(/0+$/, '').replace(/\.$/, '');
  return normalized < 0 ? `−${formatted}` : formatted;
}

function magnitudeTerm(coefficient: number, monomial: 'x²' | 'x' | '1'): string {
  const magnitude = Math.abs(coefficient);
  if (monomial === '1') return formatNumber(magnitude);
  if (magnitude === 0) return '0';
  return `${magnitude === 1 ? '' : formatNumber(magnitude)}${monomial}`;
}

export function formatJuniorLikeTerm(coefficient: number, monomial: 'x²' | 'x' | '1'): string {
  const normalized = normalizeZero(coefficient);
  if (normalized === 0) return '0';
  return `${normalized < 0 ? '−' : ''}${magnitudeTerm(normalized, monomial)}`;
}

export function formatJuniorCoefficientAddition(coefficients: readonly [number, number], sum: number): string {
  const [first, second] = coefficients;
  const firstText = formatNumber(first);
  const secondOperator = second < 0 ? '−' : '+';
  return `${firstText} ${secondOperator} ${formatNumber(Math.abs(second))} = ${formatNumber(sum)}`;
}

function formatExpressionTerms(terms: readonly { coefficient: number; monomial: 'x²' | 'x' | '1' }[]): string {
  const visible = terms.filter((term) => term.coefficient !== 0);
  if (visible.length === 0) return '0';
  return visible.map((term, index) => {
    const signed = formatJuniorLikeTerm(term.coefficient, term.monomial);
    if (index === 0) return signed;
    return term.coefficient < 0 ? ` − ${magnitudeTerm(term.coefficient, term.monomial)}` : ` + ${signed}`;
  }).join('');
}

export function computeJuniorCombineLikeTerms(
  rawA: number,
  rawB: number,
  rawC: number,
): JuniorCombineLikeTermsResult {
  const a = validateCoefficient(rawA, 'a');
  const b = validateCoefficient(rawB, 'b');
  const c = validateCoefficient(rawC, 'c');

  const groups: readonly JuniorLikeTermGroup[] = [
    { key: 'quadratic', label: 'x² 项', monomial: 'x²', coefficients: [a, 3], coefficientSum: normalizeZero(a + 3) },
    { key: 'linear', label: 'x 项', monomial: 'x', coefficients: [b, 2], coefficientSum: normalizeZero(b + 2) },
    { key: 'constant', label: '常数项', monomial: '1', coefficients: [c, 5], coefficientSum: normalizeZero(c + 5) },
  ];
  if (groups.some((group) => !Number.isFinite(group.coefficientSum))) {
    throw new RangeError('Combined coefficient exceeds the finite number range');
  }

  const inputTerms = [
    { coefficient: a, monomial: 'x²' as const },
    { coefficient: 3, monomial: 'x²' as const },
    { coefficient: b, monomial: 'x' as const },
    { coefficient: 2, monomial: 'x' as const },
    { coefficient: c, monomial: '1' as const },
    { coefficient: 5, monomial: '1' as const },
  ];
  const outputTerms = groups.map((group) => ({ coefficient: group.coefficientSum, monomial: group.monomial }));

  return {
    a,
    b,
    c,
    groups,
    inputExpression: formatExpressionTerms(inputTerms),
    simplifiedExpression: formatExpressionTerms(outputTerms),
  };
}
