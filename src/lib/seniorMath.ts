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
