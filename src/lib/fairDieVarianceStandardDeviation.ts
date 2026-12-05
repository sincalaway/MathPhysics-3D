const fairDieOutcomes = [1, 2, 3, 4, 5, 6] as const;

export function fairSixSidedDieVarianceStandardDeviationModel() {
  const totalOutcomeCount = fairDieOutcomes.length;
  const meanNumerator = 7;
  const meanDenominator = 2;
  const outcomes = fairDieOutcomes.map((value) => {
    const deviationNumerator = value * meanDenominator - meanNumerator;
    const squaredDeviationNumerator = deviationNumerator ** 2;
    const contributionNumerator = squaredDeviationNumerator;
    const contributionDenominator = meanDenominator ** 2 * totalOutcomeCount;
    return {
      value,
      probabilityNumerator: 1,
      probabilityDenominator: totalOutcomeCount,
      probabilityLabel: `1/${totalOutcomeCount}`,
      deviationNumerator,
      deviationDenominator: meanDenominator,
      deviationLabel: `${deviationNumerator < 0 ? '−' : ''}${Math.abs(deviationNumerator)}/2`,
      squaredDeviationNumerator,
      squaredDeviationDenominator: meanDenominator ** 2,
      squaredDeviationLabel: `${squaredDeviationNumerator}/4`,
      contributionNumerator,
      contributionDenominator,
      contributionLabel: `${contributionNumerator}/24`,
    };
  });
  const varianceNumerator = outcomes.reduce((sum, outcome) => sum + outcome.contributionNumerator, 0) / 2;
  const varianceDenominator = outcomes[0].contributionDenominator / 2;
  const variance = varianceNumerator / varianceDenominator;
  const standardDeviation = Math.sqrt(variance);
  return {
    outcomes,
    totalOutcomeCount,
    meanNumerator,
    meanDenominator,
    mean: meanNumerator / meanDenominator,
    meanLabel: '7/2 = 3.5',
    varianceNumerator,
    varianceDenominator,
    variance,
    varianceLabel: `35/12 ≈ ${variance.toFixed(4)}`,
    standardDeviation,
    standardDeviationLabel: `√(35/12) ≈ ${standardDeviation.toFixed(4)}`,
    varianceUnit: '点数²',
    standardDeviationUnit: '点数',
  };
}
