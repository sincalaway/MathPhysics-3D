export const SIMPLE_LINE_CHART_MAX_VALUE = 30;
export const SIMPLE_LINE_CHART_TICK_STEP = 5;

const DAY_CONFIG = [
  { key: 'mondayValue', label: '周一', initial: 12 },
  { key: 'tuesdayValue', label: '周二', initial: 16 },
  { key: 'wednesdayValue', label: '周三', initial: 14 },
  { key: 'thursdayValue', label: '周四', initial: 22 },
  { key: 'fridayValue', label: '周五', initial: 20 },
] as const;

export type SimpleLineChartPoint = {
  key: (typeof DAY_CONFIG)[number]['key'];
  label: (typeof DAY_CONFIG)[number]['label'];
  value: number;
};

export function calculateSimpleLineChart(
  params: Readonly<Record<string, number | undefined>>,
): SimpleLineChartPoint[] {
  return DAY_CONFIG.map((day) => {
    const input = params[day.key];
    const rounded = Number.isFinite(input) ? Math.round(input as number) : day.initial;
    const value = Math.max(0, Math.min(SIMPLE_LINE_CHART_MAX_VALUE, rounded));
    return { key: day.key, label: day.label, value };
  });
}

export function summarizeSimpleLineChart(points: readonly SimpleLineChartPoint[]) {
  if (points.length === 0) {
    return { highestDays: [] as string[], highestValue: 0, lowestDays: [] as string[], lowestValue: 0, firstToLastChange: 0 };
  }

  const highestValue = Math.max(...points.map((point) => point.value));
  const lowestValue = Math.min(...points.map((point) => point.value));
  const first = points[0];
  const last = points.at(-1);

  return {
    highestDays: points.filter((point) => point.value === highestValue).map((point) => point.label),
    highestValue,
    lowestDays: points.filter((point) => point.value === lowestValue).map((point) => point.label),
    lowestValue,
    firstToLastChange: last && first ? last.value - first.value : 0,
  };
}
