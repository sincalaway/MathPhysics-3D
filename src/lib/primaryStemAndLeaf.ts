export const PRIMARY_STEM_AND_LEAF_OBSERVATIONS: readonly number[] = Object.freeze([
  27, 12, 35, 18, 42, 23, 49, 15, 31, 18,
  24, 38, 21, 44, 35, 29, 13, 47, 22, 25,
]);

export type PrimaryStemAndLeafRow = {
  stem: number;
  leavesInRecordOrder: readonly number[];
  sortedLeaves: readonly number[];
};

export type PrimaryStemAndLeafModel = {
  observations: readonly number[];
  sortedObservations: readonly number[];
  rows: readonly PrimaryStemAndLeafRow[];
  recordCount: number;
};

/** Build a two-digit integer stem-and-leaf display, retaining repeated records. */
export function buildPrimaryStemAndLeafModel(
  observations: readonly number[],
): PrimaryStemAndLeafModel | null {
  if (observations.length === 0 || observations.some((value) => (
    !Number.isInteger(value) || value < 10 || value > 99
  ))) return null;

  const leavesByStem = new Map<number, number[]>();
  for (const value of observations) {
    const stem = Math.floor(value / 10);
    const leaf = value % 10;
    const leaves = leavesByStem.get(stem) ?? [];
    leaves.push(leaf);
    leavesByStem.set(stem, leaves);
  }

  const rows = [...leavesByStem.entries()]
    .sort(([leftStem], [rightStem]) => leftStem - rightStem)
    .map(([stem, leavesInRecordOrder]) => ({
      stem,
      leavesInRecordOrder: [...leavesInRecordOrder],
      sortedLeaves: [...leavesInRecordOrder].sort((left, right) => left - right),
    }));

  return {
    observations: [...observations],
    sortedObservations: [...observations].sort((left, right) => left - right),
    rows,
    recordCount: observations.length,
  };
}

export const PRIMARY_STEM_AND_LEAF_MODEL = buildPrimaryStemAndLeafModel(
  PRIMARY_STEM_AND_LEAF_OBSERVATIONS,
)!;
