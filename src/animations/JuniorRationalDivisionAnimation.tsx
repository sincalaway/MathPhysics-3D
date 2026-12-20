import type { AnimationProps } from './types';

const VIEW_WIDTH = 760;
const VIEW_HEIGHT = 430;
const MIN_VALUE = -5;
const MAX_VALUE = 5;
const STEP = 0.5;

function normalizeParameter(value: number | undefined, fallback: number): number {
  if (!Number.isFinite(value)) return fallback;
  const bounded = Math.max(MIN_VALUE, Math.min(MAX_VALUE, value as number));
  const stepped = Math.round(bounded / STEP) * STEP;
  return Object.is(stepped, -0) ? 0 : stepped;
}

function clampProgress(value: number): number {
  return Number.isFinite(value) ? Math.max(0, Math.min(1, value)) : 0;
}

function formatNumber(value: number): string {
  const normalized = Math.abs(value) < 0.0000001 ? 0 : value;
  const magnitude = Number.isInteger(normalized) ? String(Math.abs(normalized)) : Math.abs(normalized).toFixed(2).replace(/0+$/, '').replace(/\.$/, '');
  return normalized < 0 ? `−${magnitude}` : magnitude;
}

function formatReciprocal(value: number): string {
  if (value === 0) return '未定义';
  const scaledMagnitude = Math.round(Math.abs(value) * 2);
  const gcd = (left: number, right: number): number => right === 0 ? left : gcd(right, left % right);
  const numerator = 2;
  const divisor = scaledMagnitude;
  const common = gcd(numerator, divisor);
  const reducedNumerator = numerator / common;
  const reducedDenominator = divisor / common;
  const sign = value < 0 ? '−' : '';
  return reducedDenominator === 1
    ? `${sign}${reducedNumerator}`
    : `${sign}${reducedNumerator}/${reducedDenominator}`;
}

function formatDivision(a: number, b: number): string {
  return `${formatNumber(a)} ÷ (${formatNumber(b)})`;
}

function signRule(a: number, b: number): string {
  if (a === 0) return '被除数为 0，商为 0';
  return Math.sign(a) === Math.sign(b) ? '同号 → 商为正' : '异号 → 商为负';
}

export default function JuniorRationalDivisionAnimation({ params, progress, quality: _quality }: AnimationProps) {
  const a = normalizeParameter(params.a, -2);
  const b = normalizeParameter(params.b, 2);
  const normalizedProgress = clampProgress(progress);
  const percent = Math.round(normalizedProgress * 100);
  const invalidDivisor = b === 0;
  const quotient = invalidDivisor ? undefined : a / b;
  const reciprocalText = invalidDivisor ? '未定义' : formatReciprocal(b);
  const quotientText = quotient === undefined ? '未定义' : formatNumber(quotient);
  const rule = invalidDivisor ? '除数不能为 0，商未定义' : signRule(a, b);
  const accessibleLabel = invalidDivisor
    ? `有理数除法图解：${formatDivision(a, b)}。除数不能为 0，商未定义。除法不能作为除以零的运算；进度 ${percent}% 只控制分步显示，不表示真实时间。`
    : `有理数除法图解：${formatDivision(a, b)}。除以非零数转化为乘以这个数的倒数：${formatDivision(a, b)} = ${formatNumber(a)} × (${reciprocalText}) = ${quotientText}；${rule}。进度 ${percent}% 只控制分步显示，不表示真实时间。`;
  const phaseLabel = invalidDivisor
    ? '除数不能为 0，商未定义。'
    : normalizedProgress < 1 / 3
      ? `先判断除数：${formatNumber(b)} ≠ 0，可以进行除法。`
      : normalizedProgress < 2 / 3
        ? `把除法转成乘法：除以 ${formatNumber(b)} 就是乘以它的倒数 ${reciprocalText}。`
        : `计算完成：${formatDivision(a, b)} = ${formatNumber(a)} × (${reciprocalText}) = ${quotientText}。`;
  const showReciprocal = !invalidDivisor && normalizedProgress >= 1 / 3;
  const showResult = !invalidDivisor && normalizedProgress >= 2 / 3;
  const signColor = invalidDivisor ? '#f0c66f' : quotient === 0 ? '#70d8c0' : quotient! > 0 ? '#70d8c0' : '#f09c88';

  return (
    <div className="primary-animation-stage junior-rational-division-stage" data-testid="junior-rational-division-stage">
      <svg className="primary-svg junior-rational-division-svg" viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`} role="img" aria-label={accessibleLabel}>
        <title>{accessibleLabel}</title>
        <text x="26" y="29" className="primary-svg-kicker">有理数除法：除以非零数，转化为乘以倒数</text>
        <text x="26" y="53" className="primary-svg-small">a、b 取 −5 到 5 的半整数；分步进度只显示讲解步骤</text>
        <text x="734" y="31" textAnchor="end" className="primary-svg-label">{formatDivision(a, b)}</text>

        <rect x="26" y="78" width="218" height="220" rx="14" fill="#162435" stroke="#a299ff" strokeOpacity="0.8" strokeWidth="1.5" />
        <text x="135" y="109" textAnchor="middle" className="primary-svg-label" fill="#a299ff">第 1 步：判断除数</text>
        <text x="135" y="153" textAnchor="middle" className="primary-svg-fraction">{formatDivision(a, b)}</text>
        <line x1="54" y1="173" x2="216" y2="173" stroke="#40536a" />
        <text x="135" y="202" textAnchor="middle" className="primary-svg-small">除数 b = {formatNumber(b)}</text>
        <text x="135" y="240" textAnchor="middle" className="primary-svg-label" fill={invalidDivisor ? '#f0c66f' : '#70d8c0'}>{invalidDivisor ? 'b = 0：不能除以 0' : 'b ≠ 0：可以继续'}</text>
        <text x="135" y="273" textAnchor="middle" className="primary-svg-caption">{invalidDivisor ? '商未定义' : '先确认除数非零'}</text>

        <path d="M 259 188 C 272 188, 277 188, 289 188" fill="none" stroke="#71869a" strokeWidth="2" />
        <path d="M 289 188 l -9 -6 v 12 z" fill="#71869a" />

        <rect x="300" y="78" width="218" height="220" rx="14" fill="#162435" stroke="#70d8c0" strokeOpacity="0.8" strokeWidth="1.5" />
        <text x="409" y="109" textAnchor="middle" className="primary-svg-label" fill="#70d8c0">第 2 步：乘以倒数</text>
        <text x="409" y="154" textAnchor="middle" className="primary-svg-fraction">{formatNumber(a)} ×</text>
        <text x="409" y="192" textAnchor="middle" className="primary-svg-fraction" data-testid="reciprocal-expression">{showReciprocal ? reciprocalText : '倒数待求'}</text>
        <line x1="328" y1="207" x2="490" y2="207" stroke="#40536a" />
        <text x="409" y="239" textAnchor="middle" className="primary-svg-small">{invalidDivisor ? '0 没有倒数' : `倒数：1 ÷ (${formatNumber(b)}) = ${reciprocalText}`}</text>
        <text x="409" y="273" textAnchor="middle" className="primary-svg-caption">{invalidDivisor ? '不可转换' : '除法转为乘法，数值不变'}</text>

        <path d="M 533 188 C 546 188, 551 188, 563 188" fill="none" stroke="#71869a" strokeWidth="2" />
        <path d="M 563 188 l -9 -6 v 12 z" fill="#71869a" />

        <rect x="574" y="78" width="160" height="220" rx="14" fill={invalidDivisor ? '#3a2d20' : '#162435'} stroke={signColor} strokeOpacity="0.9" strokeWidth="1.5" />
        <text x="654" y="109" textAnchor="middle" className="primary-svg-label" fill={signColor}>第 3 步：得到商</text>
        <text x="654" y="162" textAnchor="middle" className="primary-svg-fraction" data-testid="quotient-expression">{showResult ? quotientText : invalidDivisor ? '未定义' : '待计算'}</text>
        <text x="654" y="205" textAnchor="middle" className="primary-svg-small">{invalidDivisor ? '除数为 0' : rule}</text>
        <text x="654" y="245" textAnchor="middle" className="primary-svg-caption">{invalidDivisor ? '商不存在' : a === 0 ? '0 ÷ b = 0' : '符号由两数决定'}</text>
        <text x="654" y="273" textAnchor="middle" className="primary-svg-caption">{invalidDivisor ? '不能计算' : '结果已定义'}</text>

        <text x="380" y="340" textAnchor="middle" className="primary-svg-small" data-testid="division-equation">{invalidDivisor ? `${formatDivision(a, b)}：除数不能为 0，商未定义` : `${formatDivision(a, b)} = ${formatNumber(a)} × (${reciprocalText}) = ${showResult ? quotientText : '？'}`}</text>
        <text x="380" y="373" textAnchor="middle" className="primary-svg-caption">{rule}；负号属于数值，分数倒数保持分子分母位置准确</text>
      </svg>
      <div className="primary-animation-readout" data-testid="junior-rational-division-readout">
        <span>原式<strong>{formatDivision(a, b)}</strong></span>
        <span>倒数<strong>{reciprocalText}</strong></span>
        <span>符号判断<strong>{rule}</strong></span>
        <span>商<strong>{quotientText}</strong></span>
      </div>
      <p className="primary-animation-note" data-testid="junior-rational-division-status">{phaseLabel} 进度 {percent}% 只控制分步显示，不表示真实时间或运算完成率。</p>
    </div>
  );
}
