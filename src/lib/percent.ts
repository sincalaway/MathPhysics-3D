export type PercentRepresentation = {
  count: number;
  fraction: string;
  decimal: string;
  percent: string;
};

/** Convert a whole-number count of hundredths into equivalent representations. */
export function calculatePercent(count: number): PercentRepresentation {
  if (!Number.isInteger(count) || count < 0 || count > 100) {
    throw new RangeError('百分格数量必须是 0 到 100 的整数');
  }

  return {
    count,
    fraction: `${count}/100`,
    decimal: (count / 100).toFixed(2),
    percent: `${count}%`,
  };
}
