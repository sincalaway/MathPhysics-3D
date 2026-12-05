const fairDieOutcomes = [1, 2, 3, 4, 5, 6] as const;

export function fairSixSidedDieExpectedValueModel() {
  const totalOutcomeCount = fairDieOutcomes.length;
  const outcomes = fairDieOutcomes.map((value) => ({
    value,
    probabilityNumerator: 1,
    probabilityDenominator: totalOutcomeCount,
    probabilityLabel: `1/${totalOutcomeCount}`,
    contributionNumerator: value,
    contributionDenominator: totalOutcomeCount,
    contributionLabel: `${value}/${totalOutcomeCount}`,
  }));
  const expectedValueNumerator = outcomes.reduce((sum, outcome) => sum + outcome.contributionNumerator, 0);
  const expectedValueDenominator = totalOutcomeCount;

  return {
    outcomes,
    totalOutcomeCount,
    expectedValueNumerator,
    expectedValueDenominator,
    expectedValue: expectedValueNumerator / expectedValueDenominator,
    probabilityLabel: '1/6',
    expectedValueLabel: `${expectedValueNumerator}/${expectedValueDenominator} = ${expectedValueNumerator / expectedValueDenominator}`,
    isExpectedValueSingleOutcome: outcomes.some(({ value }) => value === expectedValueNumerator / expectedValueDenominator),
  };
}
