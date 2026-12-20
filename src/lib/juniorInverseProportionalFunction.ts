export interface JuniorInverseProportionalFunctionState {
  k: number;
  x: number;
  y: number;
  yNumerator: number;
  yDenominator: number;
  pointLabel: string;
  quadrant: string;
  branch: 'I、III' | 'II、IV';
  signText: string;
  checksPass: boolean;
}

function gcd(a: number, b: number): number {
  let left = Math.abs(a);
  let right = Math.abs(b);
  while (right !== 0) {
    [left, right] = [right, left % right];
  }
  return left || 1;
}

function rationalProduct(k: number, x: number): { numerator: number; denominator: number } {
  const denominatorSign = x < 0 ? -1 : 1;
  const numerator = k * denominatorSign;
  const denominator = Math.abs(x);
  const divisor = gcd(numerator, denominator);
  return { numerator: numerator / divisor, denominator: denominator / divisor };
}

function formatRational(numerator: number, denominator: number): string {
  if (denominator === 1) return String(numerator);
  return `${numerator}/${denominator}`;
}

export function computeJuniorInverseProportionalFunction(k: number, x: number): JuniorInverseProportionalFunctionState {
  if (!Number.isSafeInteger(k) || !Number.isSafeInteger(x)) {
    throw new RangeError('反比例函数演示仅接受安全范围内的整数示例参数。');
  }
  if (k < -6 || k > 6 || k === 0) throw new RangeError('k 必须是 −6 至 6 中的非零整数示例。');
  if (x < -6 || x > 6 || x === 0) throw new RangeError('x 必须是 −6 至 6 中的非零整数示例。');
  const { numerator: yNumerator, denominator: yDenominator } = rationalProduct(k, x);
  const y = k / x;
  const exactPoint = `(${x}, ${formatRational(yNumerator, yDenominator)})`;
  const decimalPoint = Number.isInteger(y) ? '' : ` ≈ ${y.toFixed(6)}`;
  const quadrant = k > 0 ? (x > 0 ? '第一象限' : '第三象限') : (x > 0 ? '第四象限' : '第二象限');
  return {
    k, x, y, yNumerator, yDenominator,
    pointLabel: Number.isInteger(y) ? exactPoint : `${exactPoint.slice(0, -1)}${decimalPoint})`,
    quadrant,
    branch: k > 0 ? 'I、III' : 'II、IV',
    signText: k > 0 ? 'k>0，x 与 y 同号' : 'k<0，x 与 y 异号',
    checksPass: Number.isFinite(y) && x !== 0 && yNumerator * x === k * yDenominator,
  };
}
