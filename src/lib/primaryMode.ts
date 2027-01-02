export type PrimaryModeFrequency = Readonly<{
  value: number;
  frequency: number;
}>;

export type PrimaryModeModel = Readonly<{
  observations: readonly number[];
  sortedObservations: readonly number[];
  frequencies: readonly PrimaryModeFrequency[];
  maximumFrequency: number;
  modes: readonly number[];
  hasMode: boolean;
}>;

export function calculatePrimaryMode(
  observations: readonly number[],
): PrimaryModeModel | null {
  if (!Array.isArray(observations) || observations.length === 0
    || observations.some((value) => !Number.isSafeInteger(value))) return null;

  const sortedObservations = [...observations].sort((left, right) => left - right);
  const frequencies: PrimaryModeFrequency[] = [];
  for (const value of sortedObservations) {
    const last = frequencies.at(-1);
    if (last && last.value === value) {
      frequencies[frequencies.length - 1] = { value, frequency: last.frequency + 1 };
    } else {
      frequencies.push({ value, frequency: 1 });
    }
  }

  const maximumFrequency = Math.max(...frequencies.map((item) => item.frequency));
  const allDistinctValuesShareFrequency = frequencies.length > 1
    && frequencies.every((item) => item.frequency === frequencies[0].frequency);
  const modes = allDistinctValuesShareFrequency
    ? []
    : frequencies.filter((item) => item.frequency === maximumFrequency).map((item) => item.value);

  return {
    observations: [...observations],
    sortedObservations,
    frequencies,
    maximumFrequency,
    modes,
    hasMode: modes.length > 0,
  };
}

export const PRIMARY_MODE_CASES = Object.freeze({
  unique: Object.freeze([4, 6, 3, 6, 5, 6, 3]),
  multiple: Object.freeze([1, 1, 2, 2, 3, 4]),
  none: Object.freeze([2, 5, 7, 9]),
});

export const PRIMARY_MODE_MODELS = Object.freeze({
  unique: calculatePrimaryMode(PRIMARY_MODE_CASES.unique)!,
  multiple: calculatePrimaryMode(PRIMARY_MODE_CASES.multiple)!,
  none: calculatePrimaryMode(PRIMARY_MODE_CASES.none)!,
});
