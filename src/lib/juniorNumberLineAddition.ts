export type JuniorNumberLineAdditionDirection = 'positive' | 'negative' | 'zero';

export type JuniorNumberLineAdditionResult = {
  a: number;
  b: number;
  result: number;
  current: number;
  progress: number;
  direction: JuniorNumberLineAdditionDirection;
};

function assertFinite(value: number, label: string): void {
  if (!Number.isFinite(value)) {
    throw new RangeError(`${label} must be a finite number`);
  }
}

function normalizeZero(value: number): number {
  return value === 0 ? 0 : value;
}

/** Return the decimal places represented by a finite JavaScript number. */
function decimalPlaces(value: number): number {
  if (value === 0) return 0;

  const text = Math.abs(value).toString().toLowerCase();
  const [coefficient, exponentText] = text.split('e');
  const fractionLength = coefficient.includes('.') ? coefficient.length - coefficient.indexOf('.') - 1 : 0;
  const exponent = exponentText === undefined ? 0 : Number(exponentText);
  return Math.max(0, fractionLength - exponent);
}

/**
 * Remove the usual binary floating-point tail for ordinary decimal inputs.
 * For very small or very large values, leave the native finite value alone
 * rather than introducing a scaling overflow or loss of significant digits.
 */
function roundOrdinaryDecimal(value: number, places: number): number {
  if (!Number.isFinite(value) || places > 15 || Math.abs(value) >= 1e21) {
    return normalizeZero(value);
  }

  const rounded = Number(value.toFixed(places));
  return normalizeZero(rounded);
}

export function computeJuniorNumberLineAddition(
  a: number,
  b: number,
  progress: number,
): JuniorNumberLineAdditionResult {
  assertFinite(a, 'a');
  assertFinite(b, 'b');
  assertFinite(progress, 'progress');

  const normalizedA = normalizeZero(a);
  const normalizedB = normalizeZero(b);
  const clampedProgress = normalizeZero(Math.min(1, Math.max(0, progress)));
  const direction: JuniorNumberLineAdditionDirection = normalizedB > 0
    ? 'positive'
    : normalizedB < 0
      ? 'negative'
      : 'zero';

  const resultPlaces = Math.max(decimalPlaces(normalizedA), decimalPlaces(normalizedB));
  const result = roundOrdinaryDecimal(normalizedA + normalizedB, resultPlaces);
  const currentRaw = normalizedA + normalizedB * clampedProgress;
  const currentPlaces = Math.max(
    decimalPlaces(normalizedA),
    decimalPlaces(normalizedB) + decimalPlaces(clampedProgress),
  );
  const current = roundOrdinaryDecimal(currentRaw, currentPlaces);

  if (!Number.isFinite(result) || !Number.isFinite(current)) {
    throw new RangeError('Number-line addition exceeds the finite number range');
  }

  return {
    a: normalizedA,
    b: normalizedB,
    result,
    current,
    progress: clampedProgress,
    direction,
  };
}
