export type RelativeFrequencyEstimate =
  | {
      valid: true;
      m: number;
      n: number;
      value: number;
      rawFractionLabel: string;
      simplifiedFractionLabel: string;
      decimalLabel: string;
      percentLabel: string;
    }
  | {
      valid: false;
      m: number;
      n: number;
      error: string;
    };

function gcd(a: number, b: number): number {
  let left = Math.abs(a);
  let right = Math.abs(b);
  while (right !== 0) {
    [left, right] = [right, left % right];
  }
  return left || 1;
}

function trimmedFixed(value: number, digits: number): string {
  return value.toFixed(digits).replace(/0+$/, '').replace(/\.$/, '');
}

function roundedLabel(value: number, digits: number): string {
  const rounded = Number(value.toFixed(digits));
  const text = trimmedFixed(rounded, digits);
  return Math.abs(value - rounded) < 1e-12 ? text : `≈${text}`;
}

/** Treats m/n only as a relative-frequency estimate from one finite record. */
export function estimateProbabilityFromRelativeFrequency(m: number, n: number): RelativeFrequencyEstimate {
  if (!Number.isInteger(n) || n <= 0) {
    return { valid: false, m, n, error: '试验总次数 n 必须是正整数。' };
  }
  if (!Number.isInteger(m) || m < 0 || m > n) {
    return { valid: false, m, n, error: `事件发生次数 m 必须是 0 到 n（当前 n=${n}）之间的整数。` };
  }

  const divisor = gcd(m, n);
  const numerator = m / divisor;
  const denominator = n / divisor;
  const simplifiedFractionLabel = denominator === 1 ? String(numerator) : `${numerator}/${denominator}`;
  const value = m / n;
  return {
    valid: true,
    m,
    n,
    value,
    rawFractionLabel: `${m}/${n}`,
    simplifiedFractionLabel,
    decimalLabel: roundedLabel(value, 4),
    percentLabel: `${roundedLabel(value * 100, 2)}%`,
  };
}
