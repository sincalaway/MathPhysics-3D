export type UnitCircleCoordinates = { x: number; y: number };

function cleanTrigValue(value: number): number {
  if (Math.abs(value) < 1e-12) return 0;
  if (Math.abs(value - 1) < 1e-12) return 1;
  if (Math.abs(value + 1) < 1e-12) return -1;
  return value;
}

export function unitCircleCoordinates(angleDegrees: number): UnitCircleCoordinates {
  const radians = angleDegrees * Math.PI / 180;
  return {
    x: cleanTrigValue(Math.cos(radians)),
    y: cleanTrigValue(Math.sin(radians)),
  };
}

export function arithmeticTerm(firstTerm: number, difference: number, index: number): number {
  return firstTerm + (index - 1) * difference;
}

export function arithmeticSequence(firstTerm: number, difference: number, count: number): number[] {
  return Array.from({ length: count }, (_, index) => arithmeticTerm(firstTerm, difference, index + 1));
}

export function arithmeticSequenceSum(firstTerm: number, lastTerm: number, count: number): number {
  return count * (firstTerm + lastTerm) / 2;
}

/** The value model used by the bounded exponential-growth demonstration. */
export function exponentialValue(base: number, exponent: number): number {
  if (!Number.isFinite(base) || base <= 0 || base === 1) throw new RangeError('指数函数底数必须满足 a>0 且 a≠1');
  if (!Number.isFinite(exponent)) throw new RangeError('指数函数自变量必须为有限数');
  return base ** exponent;
}
