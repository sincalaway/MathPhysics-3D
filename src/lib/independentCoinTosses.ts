export type CoinFace = 'H' | 'T';

export type OrderedCoinOutcome = {
  id: `${CoinFace}${CoinFace}`;
  first: CoinFace;
  second: CoinFace;
  inA: boolean;
  inB: boolean;
  inIntersection: boolean;
};

export type IndependentCoinTossResult = {
  sampleSpace: OrderedCoinOutcome[];
  eventA: string[];
  eventB: string[];
  intersection: string[];
  totalOutcomeCount: number;
  eventACount: number;
  eventBCount: number;
  intersectionCount: number;
  probabilityA: string;
  probabilityB: string;
  probabilityIntersection: string;
  probabilityProduct: string;
  conditionalProbabilityBGivenA: string;
  independent: boolean;
};

const OUTCOME_PAIRS: ReadonlyArray<readonly [CoinFace, CoinFace]> = [
  ['H', 'H'],
  ['H', 'T'],
  ['T', 'H'],
  ['T', 'T'],
];

function gcd(left: number, right: number): number {
  let a = Math.abs(left);
  let b = Math.abs(right);
  while (b !== 0) [a, b] = [b, a % b];
  return a || 1;
}

function fraction(numerator: number, denominator: number): string {
  const divisor = gcd(numerator, denominator);
  return `${numerator / divisor}/${denominator / divisor}`;
}

/**
 * Enumerates the theoretical model for two ordered, independent fair tosses.
 * Fairness and independence are assumptions of this model, not empirical claims.
 */
export function independentFairCoinTossModel(): IndependentCoinTossResult {
  const sampleSpace: OrderedCoinOutcome[] = OUTCOME_PAIRS.map(([first, second]) => {
    const inA = first === 'H';
    const inB = second === 'H';
    return {
      id: `${first}${second}`,
      first,
      second,
      inA,
      inB,
      inIntersection: inA && inB,
    };
  });
  const eventA = sampleSpace.filter((outcome) => outcome.inA).map((outcome) => outcome.id);
  const eventB = sampleSpace.filter((outcome) => outcome.inB).map((outcome) => outcome.id);
  const intersection = sampleSpace.filter((outcome) => outcome.inIntersection).map((outcome) => outcome.id);
  const totalOutcomeCount = sampleSpace.length;
  const eventACount = eventA.length;
  const eventBCount = eventB.length;
  const intersectionCount = intersection.length;
  const probabilityA = fraction(eventACount, totalOutcomeCount);
  const probabilityB = fraction(eventBCount, totalOutcomeCount);
  const probabilityIntersection = fraction(intersectionCount, totalOutcomeCount);
  const probabilityProduct = `${probabilityA} × ${probabilityB} = ${fraction(eventACount * eventBCount, totalOutcomeCount ** 2)}`;
  const conditionalProbabilityBGivenA = fraction(intersectionCount, eventACount);

  return {
    sampleSpace,
    eventA,
    eventB,
    intersection,
    totalOutcomeCount,
    eventACount,
    eventBCount,
    intersectionCount,
    probabilityA: `${eventACount}/${totalOutcomeCount} = ${probabilityA}`,
    probabilityB: `${eventBCount}/${totalOutcomeCount} = ${probabilityB}`,
    probabilityIntersection,
    probabilityProduct,
    conditionalProbabilityBGivenA,
    independent: fraction(intersectionCount, totalOutcomeCount) === fraction(eventACount * eventBCount, totalOutcomeCount ** 2),
  };
}
