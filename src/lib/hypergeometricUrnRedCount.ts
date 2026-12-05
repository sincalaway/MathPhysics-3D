export type HypergeometricUrnColor = 'red' | 'blue';
export type HypergeometricUrnRedCount = 0 | 1 | 2;

export type HypergeometricUrnBall = {
  id: string;
  label: string;
  color: HypergeometricUrnColor;
};

export type HypergeometricUrnSample = {
  id: string;
  balls: [HypergeometricUrnBall, HypergeometricUrnBall];
  redCount: HypergeometricUrnRedCount;
};

export type HypergeometricUrnRedCountDistribution = {
  sampleSpace: HypergeometricUrnSample[];
  outcomes: Array<{
    value: HypergeometricUrnRedCount;
    favorableCount: number;
    probability: number;
    probabilityLabel: string;
    combinatorialLabel: string;
  }>;
  totalOutcomeCount: number;
  totalProbabilityLabel: string;
};

const URN_BALLS: HypergeometricUrnBall[] = [
  { id: 'R1', label: '红1', color: 'red' },
  { id: 'R2', label: '红2', color: 'red' },
  { id: 'R3', label: '红3', color: 'red' },
  { id: 'B1', label: '蓝1', color: 'blue' },
  { id: 'B2', label: '蓝2', color: 'blue' },
];

function choose(n: number, k: number): number {
  if (k < 0 || k > n) return 0;
  let result = 1;
  for (let index = 1; index <= k; index += 1) result = (result * (n - index + 1)) / index;
  return result;
}

function enumerateUnorderedPairs(): HypergeometricUrnSample[] {
  const pairs: HypergeometricUrnSample[] = [];
  for (let first = 0; first < URN_BALLS.length; first += 1) {
    for (let second = first + 1; second < URN_BALLS.length; second += 1) {
      const firstBall = URN_BALLS[first]!;
      const secondBall = URN_BALLS[second]!;
      const balls: [HypergeometricUrnBall, HypergeometricUrnBall] = [firstBall, secondBall];
      const redCount = balls.filter((ball) => ball.color === 'red').length as HypergeometricUrnRedCount;
      pairs.push({ id: `${firstBall.id}-${secondBall.id}`, balls, redCount });
    }
  }
  return pairs;
}

const SAMPLE_SPACE = enumerateUnorderedPairs();

/** Fixed hypergeometric example: 3 distinct red balls and 2 distinct blue balls, drawing 2 without replacement. */
export function hypergeometricUrnRedCountDistribution(): HypergeometricUrnRedCountDistribution {
  const sampleSpace = SAMPLE_SPACE.map((sample) => ({ ...sample, balls: sample.balls.map((ball) => ({ ...ball })) as [HypergeometricUrnBall, HypergeometricUrnBall] }));
  const outcomes = ([0, 1, 2] as const).map((value) => {
    const favorableCount = sampleSpace.filter((sample) => sample.redCount === value).length;
    const combinatorialCount = choose(3, value) * choose(2, 2 - value);
    return {
      value,
      favorableCount,
      probability: favorableCount / sampleSpace.length,
      probabilityLabel: `${favorableCount}/${sampleSpace.length}`,
      combinatorialLabel: `C(3,${value}) × C(2,${2 - value}) / C(5,2) = ${combinatorialCount}/${sampleSpace.length}`,
    };
  });

  return {
    sampleSpace,
    outcomes,
    totalOutcomeCount: sampleSpace.length,
    totalProbabilityLabel: '1/10 + 6/10 + 3/10 = 10/10 = 1',
  };
}
