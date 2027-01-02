export const PRIMARY_ANGLE_CLASSIFICATION_MIN_DEGREES = 1;
export const PRIMARY_ANGLE_CLASSIFICATION_MAX_DEGREES = 180;
export const PRIMARY_ANGLE_CLASSIFICATION_DEFAULT_DEGREES = 60;

export type PrimaryAngleKind = 'acute' | 'right' | 'obtuse' | 'straight';

export type PrimaryAngleClassification = {
  kind: PrimaryAngleKind;
  label: string;
  rule: string;
  angleDegrees: number;
};

export function normalizePrimaryAngleClassificationDegrees(
  value: number,
  fallback = PRIMARY_ANGLE_CLASSIFICATION_DEFAULT_DEGREES,
): number {
  const safeFallback = Number.isInteger(fallback)
    && fallback >= PRIMARY_ANGLE_CLASSIFICATION_MIN_DEGREES
    && fallback <= PRIMARY_ANGLE_CLASSIFICATION_MAX_DEGREES
    ? fallback
    : PRIMARY_ANGLE_CLASSIFICATION_DEFAULT_DEGREES;
  return Number.isInteger(value)
    && value >= PRIMARY_ANGLE_CLASSIFICATION_MIN_DEGREES
    && value <= PRIMARY_ANGLE_CLASSIFICATION_MAX_DEGREES
    ? value
    : safeFallback;
}

export function classifyPrimaryAngleDegrees(value: number): PrimaryAngleClassification {
  const angleDegrees = normalizePrimaryAngleClassificationDegrees(value);
  if (angleDegrees === 90) {
    return { kind: 'right', label: '直角', rule: 'θ = 90°', angleDegrees };
  }
  if (angleDegrees === 180) {
    return { kind: 'straight', label: '平角', rule: 'θ = 180°', angleDegrees };
  }
  if (angleDegrees < 90) {
    return { kind: 'acute', label: '锐角', rule: '0° < θ < 90°', angleDegrees };
  }
  return { kind: 'obtuse', label: '钝角', rule: '90° < θ < 180°', angleDegrees };
}
