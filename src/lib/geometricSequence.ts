const FIRST_TERM_MIN = 1;
const FIRST_TERM_MAX = 8;
const RATIO_MIN = 0.5;
const RATIO_MAX = 3;
const COUNT_MIN = 1;
const COUNT_MAX = 8;

function assertFinite(value: number, label: string): void {
  if (!Number.isFinite(value)) throw new RangeError(`${label}必须为有限数`);
}

export function geometricTerm(firstTerm: number, ratio: number, index: number): number {
  assertFinite(firstTerm, '首项 a₁');
  assertFinite(ratio, '公比 r');
  assertFinite(index, '项号 n');
  if (firstTerm <= 0) throw new RangeError('首项 a₁必须为正数');
  if (ratio <= 0) throw new RangeError('公比 r必须为正数');
  if (!Number.isInteger(index) || index < 1) throw new RangeError('项号 n必须为正整数');
  const value = firstTerm * ratio ** (index - 1);
  if (!Number.isFinite(value)) throw new RangeError('等比数列项超出有限数值范围');
  return value;
}

export function geometricSequence(firstTerm: number, ratio: number, count: number): number[] {
  assertFinite(count, '项数 n');
  if (!Number.isInteger(count) || count < COUNT_MIN || count > COUNT_MAX) throw new RangeError(`项数 n必须为 ${COUNT_MIN}–${COUNT_MAX} 的正整数`);
  return Array.from({ length: count }, (_, index) => geometricTerm(firstTerm, ratio, index + 1));
}

export function boundedGeometricSequence(firstTerm: number, ratio: number, count: number): number[] {
  assertFinite(firstTerm, '首项 a₁');
  assertFinite(ratio, '公比 r');
  assertFinite(count, '项数 n');
  const boundedFirstTerm = Math.min(FIRST_TERM_MAX, Math.max(FIRST_TERM_MIN, firstTerm));
  const boundedRatio = Math.min(RATIO_MAX, Math.max(RATIO_MIN, ratio));
  const boundedCount = Math.min(COUNT_MAX, Math.max(COUNT_MIN, Math.round(count)));
  return geometricSequence(boundedFirstTerm, boundedRatio, boundedCount);
}
