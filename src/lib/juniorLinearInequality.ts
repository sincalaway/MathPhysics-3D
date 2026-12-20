export const JUNIOR_LINEAR_INEQUALITY_RELATIONS = ['<', '≤', '>', '≥'] as const;

export type JuniorLinearInequalityRelation = (typeof JUNIOR_LINEAR_INEQUALITY_RELATIONS)[number];
export type JuniorLinearInequalityDirection = 'left' | 'right';
export type JuniorLinearInequalityEndpoint = 'open' | 'closed';

export interface JuniorLinearInequalityState {
  a: number;
  b: number;
  c: number;
  originalRelation: JuniorLinearInequalityRelation;
  finalRelation: JuniorLinearInequalityRelation;
  reversed: boolean;
  direction: JuniorLinearInequalityDirection;
  endpoint: JuniorLinearInequalityEndpoint;
  endpointIncluded: boolean;
  numerator: number;
  denominator: number;
  boundary: number;
  boundaryLabel: string;
  originalExpression: string;
  afterSubtractExpression: string;
  solutionExpression: string;
}

export interface JuniorLinearInequalityStep {
  index: 0 | 1 | 2 | 3;
  title: string;
  progress: number;
}

const reversedRelations: Record<JuniorLinearInequalityRelation, JuniorLinearInequalityRelation> = {
  '<': '>',
  '≤': '≥',
  '>': '<',
  '≥': '≤',
};

const stepTitles = ['原不等式', '两边同减常数项', '两边同除系数', '数轴表示解集'] as const;

function greatestCommonDivisor(first: number, second: number): number {
  let a = Math.abs(first);
  let b = Math.abs(second);
  while (b !== 0) {
    [a, b] = [b, a % b];
  }
  return a || 1;
}

function integerText(value: number): string {
  return value < 0 ? `−${Math.abs(value)}` : String(value);
}

function linearTermText(coefficient: number): string {
  if (coefficient === 1) return 'x';
  if (coefficient === -1) return '−x';
  return `${integerText(coefficient)}x`;
}

function signedConstantText(value: number): string {
  return value < 0 ? `− ${Math.abs(value)}` : `+ ${value}`;
}

function fractionText(numerator: number, denominator: number): string {
  if (denominator === 1) return integerText(numerator);
  return `${integerText(numerator)}/${denominator}`;
}

export function computeJuniorLinearInequality(
  a: number,
  b: number,
  c: number,
  relation: JuniorLinearInequalityRelation,
): JuniorLinearInequalityState {
  if (![a, b, c].every(Number.isSafeInteger)) {
    throw new RangeError('一元一次不等式演示只接受安全范围内的整数系数与常数。');
  }
  if (a === 0) {
    throw new RangeError('x 的系数 a 不能为 0。');
  }
  if (!JUNIOR_LINEAR_INEQUALITY_RELATIONS.includes(relation)) {
    throw new RangeError('不等号必须是 <、≤、> 或 ≥。');
  }

  const rawNumerator = c - b;
  if (!Number.isSafeInteger(rawNumerator)) {
    throw new RangeError('移项后的常数超出安全整数范围。');
  }
  const rawDenominator = a;
  const sign = rawDenominator < 0 ? -1 : 1;
  const divisor = greatestCommonDivisor(rawNumerator, rawDenominator);
  const numerator = (rawNumerator * sign) / divisor;
  const denominator = (Math.abs(rawDenominator)) / divisor;
  const boundary = numerator / denominator;
  if (!Number.isFinite(boundary)) {
    throw new RangeError('解集端点无法用有限数值表示。');
  }

  const reversed = a < 0;
  const finalRelation = reversed ? reversedRelations[relation] : relation;
  const endpointIncluded = relation === '≤' || relation === '≥';
  const direction: JuniorLinearInequalityDirection = finalRelation === '<' || finalRelation === '≤' ? 'left' : 'right';
  const boundaryLabel = fractionText(numerator, denominator);
  const originalExpression = `${linearTermText(a)} ${signedConstantText(b)} ${relation} ${integerText(c)}`;
  const afterSubtractExpression = `${linearTermText(a)} ${relation} ${integerText(rawNumerator)}`;
  const solutionExpression = `x ${finalRelation} ${boundaryLabel}`;

  return {
    a,
    b,
    c,
    originalRelation: relation,
    finalRelation,
    reversed,
    direction,
    endpoint: endpointIncluded ? 'closed' : 'open',
    endpointIncluded,
    numerator,
    denominator,
    boundary,
    boundaryLabel,
    originalExpression,
    afterSubtractExpression,
    solutionExpression,
  };
}

export function getJuniorLinearInequalityStep(progress: number): JuniorLinearInequalityStep {
  const normalizedProgress = Number.isFinite(progress) ? Math.max(0, Math.min(1, progress)) : 0;
  const index = Math.min(3, Math.floor(normalizedProgress * 4)) as 0 | 1 | 2 | 3;
  return {
    index,
    title: stepTitles[index],
    progress: normalizedProgress,
  };
}
