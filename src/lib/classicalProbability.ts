export const FAIR_DIE_OUTCOMES = [1, 2, 3, 4, 5, 6] as const;

export type FairDieThresholdResult = {
  threshold: number;
  sampleSpace: readonly number[];
  eventOutcomes: number[];
  favorableCount: number;
  totalCount: number;
  probability: number;
  reducedFraction: string;
};

export type FairDieComplementResult = {
  threshold: number;
  sampleSpace: readonly number[];
  eventOutcomes: number[];
  complementOutcomes: number[];
  eventFavorableCount: number;
  complementFavorableCount: number;
  totalCount: number;
  eventProbability: number;
  complementProbability: number;
  eventReducedFraction: string;
  complementReducedFraction: string;
};

function greatestCommonDivisor(a: number, b: number): number {
  let left = Math.abs(a);
  let right = Math.abs(b);
  while (right !== 0) {
    [left, right] = [right, left % right];
  }
  return left || 1;
}

/**
 * Classical probability for event A = {die outcome x: x >= threshold}
 * in the equally likely sample space of a fair six-sided die.
 */
export function fairDieAtLeastProbability(threshold: number): FairDieThresholdResult {
  if (!Number.isInteger(threshold) || threshold < 1 || threshold > FAIR_DIE_OUTCOMES.length) {
    throw new RangeError('threshold must be an integer from 1 through 6');
  }

  const eventOutcomes = FAIR_DIE_OUTCOMES.filter((outcome) => outcome >= threshold);
  const favorableCount = eventOutcomes.length;
  const totalCount = FAIR_DIE_OUTCOMES.length;
  const divisor = greatestCommonDivisor(favorableCount, totalCount);

  return {
    threshold,
    sampleSpace: FAIR_DIE_OUTCOMES,
    eventOutcomes,
    favorableCount,
    totalCount,
    probability: favorableCount / totalCount,
    reducedFraction: `${favorableCount / divisor}/${totalCount / divisor}`,
  };
}

/**
 * Complement rule for A = {x: x >= threshold} in one fair six-sided die roll.
 * The complement contains exactly the sample-space outcomes with x < threshold.
 */
export function fairDieComplementProbability(threshold: number): FairDieComplementResult {
  const event = fairDieAtLeastProbability(threshold);
  const complementOutcomes = event.sampleSpace.filter((outcome) => outcome < threshold);
  const complementFavorableCount = complementOutcomes.length;
  const complementDivisor = greatestCommonDivisor(complementFavorableCount, event.totalCount);

  return {
    threshold,
    sampleSpace: event.sampleSpace,
    eventOutcomes: event.eventOutcomes,
    complementOutcomes,
    eventFavorableCount: event.favorableCount,
    complementFavorableCount,
    totalCount: event.totalCount,
    eventProbability: event.probability,
    complementProbability: complementFavorableCount / event.totalCount,
    eventReducedFraction: event.reducedFraction,
    complementReducedFraction: `${complementFavorableCount / complementDivisor}/${event.totalCount / complementDivisor}`,
  };
}
