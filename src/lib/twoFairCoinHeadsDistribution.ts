export type CoinHeadsOutcome = {
  id: 'HH' | 'HT' | 'TH' | 'TT';
  heads: 0 | 1 | 2;
};

export type TwoFairCoinHeadsDistribution = {
  sampleSpace: CoinHeadsOutcome[];
  outcomes: Array<{ value: 0 | 1 | 2; favorableCount: number; probability: number; probabilityLabel: string; binomialLabel: string }>;
  totalOutcomeCount: number;
  totalProbabilityLabel: string;
};

const SAMPLE_SPACE: CoinHeadsOutcome[] = [
  { id: 'HH', heads: 2 },
  { id: 'HT', heads: 1 },
  { id: 'TH', heads: 1 },
  { id: 'TT', heads: 0 },
];

function binomialCoefficient(n: number, k: number): number {
  if (k < 0 || k > n) return 0;
  let result = 1;
  for (let i = 1; i <= k; i += 1) result = (result * (n - i + 1)) / i;
  return result;
}

function fractionLabel(numerator: number, denominator: number): string {
  const divisor = numerator === 0 ? denominator : gcd(numerator, denominator);
  return `${numerator / divisor}/${denominator / divisor}`;
}

function gcd(a: number, b: number): number {
  let left = Math.abs(a);
  let right = Math.abs(b);
  while (right !== 0) [left, right] = [right, left % right];
  return left || 1;
}

/** Fixed n=2, p=1/2 binomial model; fairness and independence are assumptions. */
export function twoFairCoinHeadsDistribution(): TwoFairCoinHeadsDistribution {
  const outcomes = ([0, 1, 2] as const).map((value) => {
    const favorableCount = SAMPLE_SPACE.filter((outcome) => outcome.heads === value).length;
    const coefficient = binomialCoefficient(2, value);
    return {
      value,
      favorableCount,
      probability: favorableCount / SAMPLE_SPACE.length,
      probabilityLabel: fractionLabel(favorableCount, SAMPLE_SPACE.length),
      binomialLabel: `${coefficient} × (1/2)^2 = ${fractionLabel(coefficient, 4)}`,
    };
  });
  return { sampleSpace: SAMPLE_SPACE.map((outcome) => ({ ...outcome })), outcomes, totalOutcomeCount: 4, totalProbabilityLabel: '1/4 + 1/2 + 1/4 = 1' };
}
