export const SCALED_PICTOGRAPH_KEY_UNIT_MIN = 1;
export const SCALED_PICTOGRAPH_KEY_UNIT_MAX = 5;
export const SCALED_PICTOGRAPH_DEFAULT_KEY_UNIT = 2;

const FIXED_CATEGORIES = [
  { key: 'apple', label: '苹果', symbolCount: 3, color: '#79bfe6' },
  { key: 'banana', label: '香蕉', symbolCount: 5, color: '#f0c66f' },
  { key: 'orange', label: '橙子', symbolCount: 2, color: '#ef9278' },
  { key: 'pear', label: '梨', symbolCount: 4, color: '#8fd1a2' },
] as const;

export type ScaledPictographCategory = {
  key: (typeof FIXED_CATEGORIES)[number]['key'];
  label: (typeof FIXED_CATEGORIES)[number]['label'];
  symbolCount: number;
  value: number;
  color: string;
};

export type ScaledPictographSummary = {
  keyUnit: number;
  categories: ScaledPictographCategory[];
  mostCategories: string[];
  leastCategories: string[];
  maxValue: number;
  minValue: number;
  difference: number;
};

function normalizeKeyUnit(input: number | undefined): number {
  if (!Number.isFinite(input)) return SCALED_PICTOGRAPH_DEFAULT_KEY_UNIT;
  const rounded = Math.round(input as number);
  return Math.max(SCALED_PICTOGRAPH_KEY_UNIT_MIN, Math.min(SCALED_PICTOGRAPH_KEY_UNIT_MAX, rounded));
}

export function calculateScaledPictograph(
  params: Readonly<Record<string, number | undefined>>,
): ScaledPictographSummary {
  const keyUnit = normalizeKeyUnit(params.keyUnit);
  const categories = FIXED_CATEGORIES.map((category) => ({
    key: category.key,
    label: category.label,
    symbolCount: category.symbolCount,
    value: category.symbolCount * keyUnit,
    color: category.color,
  }));
  const maxValue = Math.max(...categories.map((category) => category.value));
  const minValue = Math.min(...categories.map((category) => category.value));

  return {
    keyUnit,
    categories,
    mostCategories: categories.filter((category) => category.value === maxValue).map((category) => category.label),
    leastCategories: categories.filter((category) => category.value === minValue).map((category) => category.label),
    maxValue,
    minValue,
    difference: maxValue - minValue,
  };
}
