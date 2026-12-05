const fairDieFaces = [1, 2, 3, 4, 5, 6] as const;

function greatestCommonDivisor(first: number, second: number): number {
  let a = Math.abs(first);
  let b = Math.abs(second);
  while (b !== 0) [a, b] = [b, a % b];
  return a || 1;
}

export function fairTwoSixSidedDiceSumDistribution() {
  const orderedPairs: Array<{ firstDie: number; secondDie: number; sum: number; id: string }> = [];
  const favorableCounts = new Map<number, number>(Array.from({ length: 11 }, (_, index) => [index + 2, 0]));

  for (const firstDie of fairDieFaces) {
    for (const secondDie of fairDieFaces) {
      const sum = firstDie + secondDie;
      orderedPairs.push({ firstDie, secondDie, sum, id: `${firstDie}-${secondDie}` });
      favorableCounts.set(sum, (favorableCounts.get(sum) ?? 0) + 1);
    }
  }

  const outcomes = Array.from({ length: 11 }, (_, index) => {
    const sum = index + 2;
    const favorableOutcomeCount = favorableCounts.get(sum) ?? 0;
    const divisor = greatestCommonDivisor(favorableOutcomeCount, orderedPairs.length);
    const probabilityNumerator = favorableOutcomeCount / divisor;
    const probabilityDenominator = orderedPairs.length / divisor;

    return {
      sum,
      favorableOutcomeCount,
      totalOrderedOutcomeCount: orderedPairs.length,
      rawProbabilityLabel: `${favorableOutcomeCount}/${orderedPairs.length}`,
      probabilityNumerator,
      probabilityDenominator,
      probabilityLabel: `${probabilityNumerator}/${probabilityDenominator}`,
      probability: favorableOutcomeCount / orderedPairs.length,
    };
  });

  const totalFavorableOutcomeCount = outcomes.reduce((total, outcome) => total + outcome.favorableOutcomeCount, 0);

  return {
    orderedPairs,
    outcomes,
    totalOrderedOutcomeCount: orderedPairs.length,
    totalFavorableOutcomeCount,
    totalProbabilityNumerator: totalFavorableOutcomeCount,
    totalProbabilityDenominator: orderedPairs.length,
    totalProbability: totalFavorableOutcomeCount / orderedPairs.length,
    totalProbabilityLabel: `${totalFavorableOutcomeCount}/${orderedPairs.length} = ${totalFavorableOutcomeCount / orderedPairs.length}`,
  };
}
