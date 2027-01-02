export const PRIMARY_RANGE_CASES = {
  sameEndpointsA: [9, 4, 16, 7, 12],
  sameEndpointsB: [4, 4, 5, 15, 16, 16],
  narrower: [6, 11, 8, 9],
} as const;

export interface PrimaryRangeModel {
  count: number;
  minimum: number;
  maximum: number;
  range: number;
}

export function calculatePrimaryRange(observations: readonly number[]): PrimaryRangeModel | null {
  if (observations.length === 0 || !observations.every(Number.isSafeInteger)) return null;

  let minimum = observations[0];
  let maximum = observations[0];
  for (const value of observations.slice(1)) {
    if (value < minimum) minimum = value;
    if (value > maximum) maximum = value;
  }

  const range = maximum - minimum;
  if (!Number.isSafeInteger(range)) return null;
  return { count: observations.length, minimum, maximum, range };
}

function modelFor(observations: readonly number[]): PrimaryRangeModel {
  const model = calculatePrimaryRange(observations);
  if (!model) throw new Error('固定极差样例必须是非空安全整数记录');
  return model;
}

export const PRIMARY_RANGE_MODELS = {
  sameEndpointsA: modelFor(PRIMARY_RANGE_CASES.sameEndpointsA),
  sameEndpointsB: modelFor(PRIMARY_RANGE_CASES.sameEndpointsB),
  narrower: modelFor(PRIMARY_RANGE_CASES.narrower),
} as const;
