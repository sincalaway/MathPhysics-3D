export const SAMPLE_VARIANCE_FIXED_VALUES = [2, 4, 6] as const;

export interface SampleVarianceStandardDeviationModel {
  values: number[];
  sampleSize: number;
  sampleMean: number;
  rows: Array<{
    index: number;
    value: number;
    deviation: number;
    squaredDeviation: number;
    cumulativeSquaredDeviation: number;
  }>;
  squaredDeviationSum: number;
  degreesOfFreedom: number;
  sampleVariance: number;
  sampleStandardDeviation: number;
  sampleVarianceLabel: string;
  sampleStandardDeviationLabel: string;
}

function formatNumber(value: number): string {
  if (Number.isInteger(value)) return String(value);
  return Number(value.toFixed(6)).toString();
}

export function seniorSampleVarianceStandardDeviationModel(
  values: readonly number[] = SAMPLE_VARIANCE_FIXED_VALUES,
): SampleVarianceStandardDeviationModel {
  if (values.length < 2) {
    throw new RangeError('样本方差至少需要两条样本记录');
  }
  if (!values.every(Number.isSafeInteger)) {
    throw new TypeError('本专题只接受安全范围内的固定整数样本记录');
  }

  const sampleSize = values.length;
  const sampleMean = values.reduce((sum, value) => sum + value, 0) / sampleSize;
  let cumulativeSquaredDeviation = 0;
  const rows = values.map((value, index) => {
    const deviation = value - sampleMean;
    const squaredDeviation = deviation ** 2;
    cumulativeSquaredDeviation += squaredDeviation;
    return {
      index,
      value,
      deviation,
      squaredDeviation,
      cumulativeSquaredDeviation,
    };
  });
  const degreesOfFreedom = sampleSize - 1;
  const sampleVariance = cumulativeSquaredDeviation / degreesOfFreedom;
  const sampleStandardDeviation = Math.sqrt(sampleVariance);
  const sampleVarianceLabel = `${formatNumber(cumulativeSquaredDeviation)}/${degreesOfFreedom} = ${formatNumber(sampleVariance)}`;
  const sampleStandardDeviationLabel = `√${formatNumber(sampleVariance)} = ${formatNumber(sampleStandardDeviation)}`;

  return {
    values: [...values],
    sampleSize,
    sampleMean,
    rows,
    squaredDeviationSum: cumulativeSquaredDeviation,
    degreesOfFreedom,
    sampleVariance,
    sampleStandardDeviation,
    sampleVarianceLabel,
    sampleStandardDeviationLabel,
  };
}
