export const PRIMARY_NUMBER_COMPOSITION_MIN = 0;
export const PRIMARY_NUMBER_COMPOSITION_MAX = 20;

export interface PrimaryNumberComposition {
  value: number;
  tens: number;
  ones: number;
}

/**
 * Splits a whole number from 0 through 20 into complete tens and ones.
 * Returns null for values outside this topic's finite demonstration range.
 */
export function getPrimaryNumberComposition(value: number): PrimaryNumberComposition | null {
  if (!Number.isFinite(value) || !Number.isInteger(value)) return null;
  if (value < PRIMARY_NUMBER_COMPOSITION_MIN || value > PRIMARY_NUMBER_COMPOSITION_MAX) return null;

  return {
    value,
    tens: Math.floor(value / 10),
    ones: value % 10,
  };
}

/**
 * Composes a whole number from complete tens and ones in the same range.
 * Two tens may only be paired with zero ones so the result never exceeds 20.
 */
export function composePrimaryNumber(tens: number, ones: number): number | null {
  if (![tens, ones].every(Number.isFinite) || ![tens, ones].every(Number.isInteger)) return null;
  if (tens < 0 || tens > 2 || ones < 0 || ones > 9) return null;

  const value = tens * 10 + ones;
  return value <= PRIMARY_NUMBER_COMPOSITION_MAX ? value : null;
}
