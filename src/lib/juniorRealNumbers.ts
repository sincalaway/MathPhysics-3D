export const JUNIOR_REAL_NUMBER_MIN_RADICAND = 2;
export const JUNIOR_REAL_NUMBER_MAX_RADICAND = 10;
export const JUNIOR_REAL_NUMBER_DEFAULT_RADICAND = 2;

export type SquareRootKind = 'rational' | 'irrational';

export type SquareRootClassification = {
  radicand: number;
  value: number;
  kind: SquareRootKind;
  exactValue: number | null;
  lowerInteger: number;
  upperInteger: number;
};

export function normalizeRadicand(value: number | undefined): number {
  if (!Number.isFinite(value)) return JUNIOR_REAL_NUMBER_DEFAULT_RADICAND;
  const rounded = Math.round(value as number);
  return Math.max(JUNIOR_REAL_NUMBER_MIN_RADICAND, Math.min(JUNIOR_REAL_NUMBER_MAX_RADICAND, rounded));
}

export function classifySquareRoot(radicand: number): SquareRootClassification {
  if (!Number.isSafeInteger(radicand) || radicand < 0) {
    throw new RangeError('根号示例必须是非负安全整数');
  }

  const value = Math.sqrt(radicand);
  const nearestInteger = Math.round(value);
  const exactValue = nearestInteger * nearestInteger === radicand ? nearestInteger : null;
  const lowerInteger = Math.floor(value);
  const upperInteger = exactValue ?? Math.ceil(value);

  return {
    radicand,
    value,
    kind: exactValue === null ? 'irrational' : 'rational',
    exactValue,
    lowerInteger,
    upperInteger,
  };
}

export function formatRootApproximation(value: number): string {
  const rounded = Math.round(value * 1000) / 1000;
  return rounded.toFixed(3).replace(/0+$/, '').replace(/\.$/, '');
}

export function formatSquareRoot(classification: SquareRootClassification): string {
  return classification.exactValue === null
    ? `√${classification.radicand} ≈ ${formatRootApproximation(classification.value)}`
    : `√${classification.radicand} = ${classification.exactValue}`;
}
