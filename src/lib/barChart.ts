export const SIMPLE_BAR_CHART_MAX_COUNT = 20;
export const SIMPLE_BAR_CHART_TICK_STEP = 4;

const CATEGORY_CONFIG = [
  { key: 'appleCount', label: '苹果', initial: 6 },
  { key: 'bananaCount', label: '香蕉', initial: 4 },
  { key: 'orangeCount', label: '橙子', initial: 8 },
  { key: 'pearCount', label: '梨', initial: 2 },
] as const;

export type SimpleBarChartCategory = {
  key: (typeof CATEGORY_CONFIG)[number]['key'];
  label: (typeof CATEGORY_CONFIG)[number]['label'];
  value: number;
};

export function calculateSimpleBarChart(
  params: Readonly<Record<string, number | undefined>>,
): SimpleBarChartCategory[] {
  return CATEGORY_CONFIG.map((category) => {
    const input = params[category.key];
    const rounded = Number.isFinite(input) ? Math.round(input as number) : category.initial;
    const value = Math.max(0, Math.min(SIMPLE_BAR_CHART_MAX_COUNT, rounded));
    return { key: category.key, label: category.label, value };
  });
}

export function findLargestBarChartCategories(
  categories: readonly SimpleBarChartCategory[],
): string[] {
  if (categories.length === 0) return [];
  const largestValue = Math.max(...categories.map((category) => category.value));
  return categories.filter((category) => category.value === largestValue).map((category) => category.label);
}
