export interface TrapezoidAreaBreakdown {
  triangleFromBaseA: number;
  triangleFromBaseB: number;
  totalArea: number;
}

/**
 * Computes a trapezoid's area by splitting it along a diagonal into two
 * triangles that share the perpendicular distance between the parallel bases.
 * Returns null for non-positive, non-finite, or overflowing inputs.
 */
export function getTrapezoidAreaBreakdown(baseA: number, baseB: number, height: number): TrapezoidAreaBreakdown | null {
  if (![baseA, baseB, height].every((value) => Number.isFinite(value) && value > 0)) return null;

  const triangleFromBaseA = (baseA * height) / 2;
  const triangleFromBaseB = (baseB * height) / 2;
  const totalArea = triangleFromBaseA + triangleFromBaseB;

  if (![triangleFromBaseA, triangleFromBaseB, totalArea].every(Number.isFinite)) return null;
  return { triangleFromBaseA, triangleFromBaseB, totalArea };
}
