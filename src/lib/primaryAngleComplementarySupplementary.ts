export const PRIMARY_ANGLE_RELATION_MIN_DEGREES = 1;
export const PRIMARY_ANGLE_RELATION_MAX_DEGREES = 179;
export const PRIMARY_ANGLE_RELATION_DEMO_MAX_DEGREES = 89;
export const PRIMARY_ANGLE_RELATION_DEFAULT_DEGREES = 30;

export type PrimaryAngleSumRelation = 'complementary' | 'supplementary';
export type PrimaryAngleSumRelationKind = PrimaryAngleSumRelation | 'neither';

export type PrimaryAngleRelationPair = {
  relation: PrimaryAngleSumRelation;
  label: '互余' | '互补';
  targetSumDegrees: 90 | 180;
  knownAngleDegrees: number;
  otherAngleDegrees: number | null;
  isValid: boolean;
};

function isWholeAngleInRange(value: number, max: number): boolean {
  return Number.isInteger(value)
    && value >= PRIMARY_ANGLE_RELATION_MIN_DEGREES
    && value <= max;
}

export function normalizePrimaryAngleRelationDegrees(
  value: number,
  fallback = PRIMARY_ANGLE_RELATION_DEFAULT_DEGREES,
): number {
  const safeFallback = isWholeAngleInRange(fallback, PRIMARY_ANGLE_RELATION_MAX_DEGREES)
    ? fallback
    : PRIMARY_ANGLE_RELATION_DEFAULT_DEGREES;
  return isWholeAngleInRange(value, PRIMARY_ANGLE_RELATION_MAX_DEGREES) ? value : safeFallback;
}

export function normalizePrimaryAngleRelationDemoDegrees(value: number): number {
  return isWholeAngleInRange(value, PRIMARY_ANGLE_RELATION_DEMO_MAX_DEGREES)
    ? value
    : PRIMARY_ANGLE_RELATION_DEFAULT_DEGREES;
}

export function getPrimaryAngleRelationPair(
  value: number,
  relation: PrimaryAngleSumRelation,
): PrimaryAngleRelationPair {
  const knownAngleDegrees = normalizePrimaryAngleRelationDegrees(value);
  const targetSumDegrees = relation === 'complementary' ? 90 : 180;
  const otherAngleDegrees = targetSumDegrees - knownAngleDegrees;
  const isValid = otherAngleDegrees >= PRIMARY_ANGLE_RELATION_MIN_DEGREES
    && otherAngleDegrees <= PRIMARY_ANGLE_RELATION_MAX_DEGREES;

  return {
    relation,
    label: relation === 'complementary' ? '互余' : '互补',
    targetSumDegrees,
    knownAngleDegrees,
    otherAngleDegrees: isValid ? otherAngleDegrees : null,
    isValid,
  };
}

export function classifyPrimaryAngleSumRelation(
  firstAngleDegrees: number,
  secondAngleDegrees: number,
): PrimaryAngleSumRelationKind {
  if (!isWholeAngleInRange(firstAngleDegrees, PRIMARY_ANGLE_RELATION_MAX_DEGREES)
    || !isWholeAngleInRange(secondAngleDegrees, PRIMARY_ANGLE_RELATION_MAX_DEGREES)) {
    return 'neither';
  }
  const sum = firstAngleDegrees + secondAngleDegrees;
  if (sum === 90) return 'complementary';
  if (sum === 180) return 'supplementary';
  return 'neither';
}
