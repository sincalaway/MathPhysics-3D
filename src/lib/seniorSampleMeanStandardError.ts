import { seniorSampleVarianceStandardDeviationModel } from './seniorSampleVarianceStandardDeviation';

export const SAMPLE_MEAN_STANDARD_ERROR_FIXED_VALUES = [2, 4, 6] as const;

export interface SampleMeanStandardErrorModel {
  values: number[];
  sampleSize: number;
  sampleMean: number;
  sampleStandardDeviation: number;
  estimatedStandardError: number;
  estimatedStandardErrorLabel: string;
}

function formatNumber(value: number): string {
  if (Number.isInteger(value)) return String(value);
  return Number(value.toFixed(4)).toString();
}

export function estimateSampleMeanStandardError(sampleStandardDeviation: number, sampleSize: number): number {
  if (!Number.isFinite(sampleStandardDeviation) || sampleStandardDeviation < 0) {
    throw new RangeError('样本标准差必须是非负有限数');
  }
  if (!Number.isSafeInteger(sampleSize) || sampleSize < 2) {
    throw new RangeError('样本均值标准误估计至少需要两条样本记录');
  }
  return sampleStandardDeviation / Math.sqrt(sampleSize);
}

export function seniorSampleMeanStandardErrorModel(
  values: readonly number[] = SAMPLE_MEAN_STANDARD_ERROR_FIXED_VALUES,
): SampleMeanStandardErrorModel {
  const sample = seniorSampleVarianceStandardDeviationModel(values);
  const estimatedStandardError = estimateSampleMeanStandardError(sample.sampleStandardDeviation, sample.sampleSize);
  return {
    values: [...sample.values],
    sampleSize: sample.sampleSize,
    sampleMean: sample.sampleMean,
    sampleStandardDeviation: sample.sampleStandardDeviation,
    estimatedStandardError,
    estimatedStandardErrorLabel: `${formatNumber(sample.sampleStandardDeviation)}/√${sample.sampleSize} ≈ ${formatNumber(estimatedStandardError)}`,
  };
}
