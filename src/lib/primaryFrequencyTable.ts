export type PrimaryFrequencyTableRow = Readonly<{
  value: number;
  frequency: number;
}>;

export type PrimaryFrequencyTableModel = Readonly<{
  observations: readonly number[];
  rows: readonly PrimaryFrequencyTableRow[];
  recordCount: number;
  frequencyTotal: number;
}>;

export function calculatePrimaryFrequencyTable(
  observations: readonly number[],
): PrimaryFrequencyTableModel | null {
  if (!Array.isArray(observations) || observations.length === 0
    || observations.some((value) => !Number.isSafeInteger(value))) return null;

  const counts = new Map<number, number>();
  for (const value of observations) counts.set(value, (counts.get(value) ?? 0) + 1);
  const rows = [...counts.entries()]
    .sort(([left], [right]) => left - right)
    .map(([value, frequency]) => ({ value, frequency }));

  return {
    observations: [...observations],
    rows,
    recordCount: observations.length,
    frequencyTotal: rows.reduce((sum, row) => sum + row.frequency, 0),
  };
}

export const PRIMARY_FREQUENCY_TABLE_RECORDS = Object.freeze([
  2, 1, 3, 2, 4, 1, 5, 3, 2, 4, 1, 2, 5, 3, 4,
]);

export const PRIMARY_FREQUENCY_TABLE_MODEL = calculatePrimaryFrequencyTable(
  PRIMARY_FREQUENCY_TABLE_RECORDS,
)!;
