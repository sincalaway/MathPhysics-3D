export type PercentRateResult = {
  compared: number;
  reference: number;
  ratio: number;
  percent: number;
};

/** Calculate the rate of a compared quantity relative to a positive reference quantity. */
export function calculatePercentRate(compared: number, reference: number): PercentRateResult {
  if (!Number.isFinite(compared) || compared < 0) {
    throw new RangeError('比较量必须是非负有限数');
  }
  if (!Number.isFinite(reference) || reference <= 0) {
    throw new RangeError('基准量必须是正的有限数');
  }

  const ratio = compared / reference;
  const percent = ratio * 100;
  if (!Number.isFinite(ratio) || !Number.isFinite(percent)) {
    throw new RangeError('计算结果超出可表示范围');
  }
  return { compared, reference, ratio, percent };
}

/** Format a percentage to at most two decimal places and mark rounded results with ≈. */
export function formatPercentRate(value: number): string {
  if (!Number.isFinite(value) || value < 0) {
    throw new RangeError('百分率必须是非负有限数');
  }
  if (value >= 1e21) return `${value}%`;

  const rounded = Math.round((value + Number.EPSILON) * 100) / 100;
  const numberText = rounded.toFixed(2).replace(/(\.\d*?)0+$/, '$1').replace(/\.$/, '');
  return `${rounded === value ? '' : '≈'}${numberText}%`;
}

/** Reduce a non-negative integer comparison/reference pair for an exact visual readout. */
export function formatRateFraction(compared: number, reference: number): string {
  if (!Number.isFinite(compared) || compared < 0 || !Number.isFinite(reference) || reference <= 0) {
    throw new RangeError('比值要求比较量非负且基准量为正');
  }
  if (!Number.isSafeInteger(compared) || !Number.isSafeInteger(reference)) {
    return `${compared}/${reference}`;
  }

  let left = compared;
  let right = reference;
  while (right !== 0) {
    [left, right] = [right, left % right];
  }
  const divisor = left || reference;
  return `${compared / divisor}/${reference / divisor}`;
}
