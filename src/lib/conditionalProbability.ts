export type BallColor = 'red' | 'blue';

export type UrnOutcome = {
  firstBall: string;
  secondBall: string;
  firstColor: BallColor;
  secondColor: BallColor;
  key: string;
};

const urnBalls: ReadonlyArray<{ id: string; color: BallColor }> = [
  { id: 'R1', color: 'red' },
  { id: 'R2', color: 'red' },
  { id: 'R3', color: 'red' },
  { id: 'B1', color: 'blue' },
  { id: 'B2', color: 'blue' },
];

export function enumerateUrnOutcomes(): UrnOutcome[] {
  return urnBalls.flatMap((first) => urnBalls
    .filter((second) => second.id !== first.id)
    .map((second) => ({
      firstBall: first.id,
      secondBall: second.id,
      firstColor: first.color,
      secondColor: second.color,
      key: `${first.id}-${second.id}`,
    })));
}

function greatestCommonDivisor(a: number, b: number): number {
  let left = Math.abs(a);
  let right = Math.abs(b);
  while (right !== 0) [left, right] = [right, left % right];
  return left;
}

function reducedFraction(numerator: number, denominator: number): string {
  const divisor = greatestCommonDivisor(numerator, denominator);
  return `${numerator / divisor}/${denominator / divisor}`;
}

export function conditionalUrnProbability(givenFirstColor: BallColor = 'red') {
  const outcomes = enumerateUrnOutcomes();
  const conditionedOutcomes = outcomes.filter((outcome) => outcome.firstColor === givenFirstColor);
  const successfulOutcomes = conditionedOutcomes.filter((outcome) => outcome.secondColor === 'blue');
  const conditionOutcomeCount = conditionedOutcomes.length;
  const successCount = successfulOutcomes.length;
  const totalOutcomeCount = outcomes.length;

  return {
    givenFirstColor,
    outcomes,
    conditionedOutcomes,
    successfulOutcomes,
    totalOutcomeCount,
    conditionOutcomeCount,
    successCount,
    conditionProbability: `${conditionOutcomeCount}/${totalOutcomeCount} = ${reducedFraction(conditionOutcomeCount, totalOutcomeCount)}`,
    intersectionProbability: `${successCount}/${totalOutcomeCount} = ${reducedFraction(successCount, totalOutcomeCount)}`,
    conditionalProbability: `${successCount}/${conditionOutcomeCount} = ${reducedFraction(successCount, conditionOutcomeCount)}`,
    conditionalValue: successCount / conditionOutcomeCount,
  };
}
