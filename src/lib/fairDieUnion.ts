const FAIR_DIE_SAMPLE_SPACE = Object.freeze([1, 2, 3, 4, 5, 6]);

export const FAIR_DIE_UNION_PRESETS = Object.freeze([
  Object.freeze({ label: '偶数或点数为 3', a: Object.freeze([2, 4, 6]), b: Object.freeze([3]) }),
  Object.freeze({ label: '偶数或奇数', a: Object.freeze([2, 4, 6]), b: Object.freeze([1, 3, 5]) }),
  Object.freeze({ label: '偶数或点数至少为 4', a: Object.freeze([2, 4, 6]), b: Object.freeze([4, 5, 6]) }),
  Object.freeze({ label: '空事件或点数为 1', a: Object.freeze([]), b: Object.freeze([1]) }),
] as const);

type FairDieUnionResult = {
  sampleSpace: readonly number[];
  a: number[];
  b: number[];
  intersection: number[];
  union: number[];
  aCount: number;
  bCount: number;
  intersectionCount: number;
  unionCount: number;
  totalCount: number;
  aReducedFraction: string;
  bReducedFraction: string;
  intersectionReducedFraction: string;
  unionReducedFraction: string;
  mutuallyExclusive: boolean;
};

function greatestCommonDivisor(a: number, b: number): number {
  let left = Math.abs(a);
  let right = Math.abs(b);
  while (right !== 0) {
    [left, right] = [right, left % right];
  }
  return left || 1;
}

function reducedFraction(numerator: number, denominator: number): string {
  const divisor = greatestCommonDivisor(numerator, denominator);
  return `${numerator / divisor}/${denominator / divisor}`;
}

function sortedUnique(values: readonly number[]): number[] {
  return [...new Set(values)].sort((left, right) => left - right);
}

export function fairDieUnionProbability(index: number): FairDieUnionResult {
  if (!Number.isInteger(index) || index < 0 || index >= FAIR_DIE_UNION_PRESETS.length) {
    throw new RangeError('index must be an integer from 0 through 3');
  }

  const preset = FAIR_DIE_UNION_PRESETS[index];
  const a = sortedUnique(preset.a);
  const b = sortedUnique(preset.b);
  const intersection = a.filter((outcome) => b.includes(outcome));
  const union = sortedUnique([...a, ...b]);
  const totalCount = FAIR_DIE_SAMPLE_SPACE.length;

  return {
    sampleSpace: [...FAIR_DIE_SAMPLE_SPACE],
    a,
    b,
    intersection,
    union,
    aCount: a.length,
    bCount: b.length,
    intersectionCount: intersection.length,
    unionCount: union.length,
    totalCount,
    aReducedFraction: reducedFraction(a.length, totalCount),
    bReducedFraction: reducedFraction(b.length, totalCount),
    intersectionReducedFraction: reducedFraction(intersection.length, totalCount),
    unionReducedFraction: reducedFraction(union.length, totalCount),
    mutuallyExclusive: intersection.length === 0,
  };
}
