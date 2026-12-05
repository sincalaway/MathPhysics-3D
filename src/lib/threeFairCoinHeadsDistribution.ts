export type ThreeCoinHeadsOutcome = {
  id: string;
  heads: 0 | 1 | 2 | 3;
};

export type ThreeFairCoinHeadsDistribution = {
  sampleSpace: ThreeCoinHeadsOutcome[];
  outcomes: Array<{ value: 0 | 1 | 2 | 3; favorableCount: number; probability: number; probabilityLabel: string; binomialLabel: string }>;
  totalOutcomeCount: number;
  totalProbabilityLabel: string;
};

const SAMPLE_SPACE: ThreeCoinHeadsOutcome[] = ['HHH', 'HHT', 'HTH', 'THH', 'HTT', 'THT', 'TTH', 'TTT'].map((id) => ({
  id,
  heads: id.split('').filter((value) => value === 'H').length as 0 | 1 | 2 | 3,
}));

function binomialCoefficient(n: number, k: number): number {
  if (k < 0 || k > n) return 0;
  let result = 1;
  for (let i = 1; i <= k; i += 1) result = (result * (n - i + 1)) / i;
  return result;
}

function gcd(a: number, b: number): number {
  let left = Math.abs(a);
  let right = Math.abs(b);
  while (right !== 0) [left, right] = [right, left % right];
  return left || 1;
}

function fractionLabel(numerator: number, denominator: number): string {
  const divisor = gcd(numerator, denominator);
  return `${numerator / divisor}/${denominator / divisor}`;
}

/** Fixed n=3, p=1/2 binomial model; fairness and independence are assumptions. */
export function threeFairCoinHeadsDistribution(): ThreeFairCoinHeadsDistribution {
  const outcomes = ([0, 1, 2, 3] as const).map((value) => {
    const favorableCount = SAMPLE_SPACE.filter((outcome) => outcome.heads === value).length;
    const coefficient = binomialCoefficient(3, value);
    return {
      value,
      favorableCount,
      probability: favorableCount / SAMPLE_SPACE.length,
      probabilityLabel: fractionLabel(favorableCount, SAMPLE_SPACE.length),
      binomialLabel: `${coefficient} × (1/2)^3 = ${fractionLabel(coefficient, 8)}`,
    };
  });
  return {
    sampleSpace: SAMPLE_SPACE.map((outcome) => ({ ...outcome })),
    outcomes,
    totalOutcomeCount: 8,
    totalProbabilityLabel: '1/8 + 3/8 + 3/8 + 1/8 = 1',
  };
}
