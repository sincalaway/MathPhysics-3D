import { calculateDecimalSubtraction, formatDecimalHundredths } from '../lib/decimalSubtraction';
import type { AnimationProps } from './types';

const DIGIT_COLUMNS = {
  ones: { x: 265, label: '个位', unit: '1' },
  tenths: { x: 405, label: '十分位', unit: '0.1' },
  hundredths: { x: 545, label: '百分位', unit: '0.01' },
} as const;

function digit(value: number | undefined, fallback: number, minimum = 0): number {
  const candidate = Number.isFinite(value) ? value as number : fallback;
  return Math.max(minimum, Math.min(9, Math.round(candidate)));
}

export default function DecimalSubtractionAnimation({ params, progress }: AnimationProps) {
  const mixedPrecisionA = params.precisionMode === 1 || params.precisionMode === 3;
  const mixedPrecisionB = params.precisionMode === 2 || params.precisionMode === 3;
  const wholeA = digit(params.wholeA, 5, 1);
  const tenthsA = digit(params.tenthsA, 1);
  const hundredthsA = mixedPrecisionA ? 0 : digit(params.hundredthsA, 3);
  const wholeB = digit(params.wholeB, 2, 1);
  const tenthsB = digit(params.tenthsB, 8);
  const hundredthsB = mixedPrecisionB ? 0 : digit(params.hundredthsB, 7);
  const minuend = mixedPrecisionA ? `${wholeA}.${tenthsA}` : `${wholeA}.${tenthsA}${hundredthsA}`;
  const subtrahend = mixedPrecisionB ? `${wholeB}.${tenthsB}` : `${wholeB}.${tenthsB}${hundredthsB}`;
  const minuendHundredths = wholeA * 100 + tenthsA * 10 + hundredthsA;
  const subtrahendHundredths = wholeB * 100 + tenthsB * 10 + hundredthsB;
  const valid = minuendHundredths >= subtrahendHundredths;
  const result = valid
    ? calculateDecimalSubtraction({ wholeA, tenthsA, hundredthsA, wholeB, tenthsB, hundredthsB })
    : undefined;
  const difference = result ? formatDecimalHundredths(result.differenceHundredths) : '—';
  const normalizedProgress = Math.max(0, Math.min(1, progress));
  const showBorrowHundredths = normalizedProgress >= 0.36 && Boolean(result?.borrowHundredths);
  const showHundredths = normalizedProgress >= 0.56;
  const showBorrowTenths = normalizedProgress >= 0.70 && Boolean(result?.borrowTenths);
  const showTenths = normalizedProgress >= 0.82;
  const showOnes = normalizedProgress >= 0.92;
  const complete = normalizedProgress >= 0.97;
  const activeColumn = !valid || normalizedProgress < 0.20
    ? ''
    : normalizedProgress < 0.56
      ? 'hundredths'
      : normalizedProgress < 0.82
        ? 'tenths'
        : normalizedProgress < 0.92
          ? 'ones'
          : '';
  const stage = !valid
    ? '参数提示：被减数 A 需要大于或等于减数 B'
    : normalizedProgress < 0.20
      ? mixedPrecisionA
        ? mixedPrecisionB
          ? '第一步：对齐小数点，给 A、B 的百分位都补 0'
          : '第一步：对齐小数点，给被减数 A 的百分位补 0'
        : mixedPrecisionB
          ? '第一步：对齐小数点，给减数 B 的百分位补 0'
          : '第一步：把小数点对齐，让相同数位相减'
      : normalizedProgress < 0.36
        ? `第二步：检查百分位 ${hundredthsA} ${hundredthsA < hundredthsB ? '<' : '≥'} ${hundredthsB}`
        : normalizedProgress < 0.56
          ? result?.borrowHundredths
            ? '第三步：从十分位借 1，换成 10 个百分之一'
            : '第三步：百分位够减，无需借位'
          : normalizedProgress < 0.70
            ? result?.borrowTenths
              ? `第四步：十分位先减去借出的 1 后不够，从个位借 1；${tenthsA}−${result?.borrowHundredths ? 1 : 0} < ${tenthsB}`
              : '第四步：检查十分位，判断是否需要向个位借位'
            : normalizedProgress < 0.82
              ? '第五步：必要时从 1 个个位借 1，换成 10 个十分之一，再减十分位'
              : normalizedProgress < 0.92
                ? `第六步：个位 ${wholeA}${result?.borrowTenths ? '−1' : ''} − ${wholeB} = ${result?.onesColumnDifference}`
                : normalizedProgress < 0.97
                  ? '第七步：按个位、十分位、百分位写出差，保留两位小数'
                  : `结果：${minuend} − ${subtrahend} = ${difference}`;
  const hundredthsExplanation = result
    ? result.borrowHundredths
      ? `${hundredthsA}+10−${hundredthsB}=${result.hundredthsColumnDifference} 个百分之一`
      : `${hundredthsA}−${hundredthsB}=${result.hundredthsColumnDifference} 个百分之一`
    : '请先调节参数，使 A ≥ B';
  const tenthsExplanation = result
    ? `${tenthsA}${result.borrowTenths ? '+10' : ''}${result.borrowHundredths ? '−1' : ''}−${tenthsB}=${result.tenthsColumnDifference} 个十分之一`
    : '本模型不显示负差';
  const onesExplanation = result
    ? `${wholeA}${result.borrowTenths ? '−1' : ''}−${wholeB}=${result.onesColumnDifference} 个个位`
    : '请先调节参数，使 A ≥ B';
  const visibleResult = `${showOnes && result ? result.onesColumnDifference : '□'}.${showTenths && result ? result.tenthsColumnDifference : '□'}${showHundredths && result ? result.hundredthsColumnDifference : '□'}`;
  const precisionDescription = mixedPrecisionA && mixedPrecisionB
    ? 'A 和 B 都只到十分位，两个百分位均补零'
    : mixedPrecisionA
      ? 'A 只到十分位，A 的百分位补零'
    : mixedPrecisionB
      ? 'B 只到十分位，B 的百分位按零计算并补零'
      : 'A 和 B 都到百分位';

  return (
    <div className="primary-animation-stage">
      <svg
        className="primary-svg decimal-subtraction-svg"
        viewBox="0 0 760 430"
        role="img"
        aria-label={valid
          ? `小数减法，按数位对齐：${minuend} − ${subtrahend} = ${difference}；${stage}；百分位${result?.borrowHundredths ? '向十分位借一换成十个百分之一' : '不借位'}；十分位${result?.borrowTenths ? '向个位借一换成十个十分之一' : '不借位'}；${precisionDescription}`
          : `${minuend} 小于 ${subtrahend}；本演示只计算被减数不小于减数的情形，请调整参数`}
      >
        <text x="38" y="30" className="primary-svg-kicker">小数减法 · 从低位检查借位</text>
        <text x="38" y="56" className="primary-svg-small">百分位不够减时向十分位借；十分位仍不够时，再向个位借</text>
        <text x="38" y="91" className={valid ? 'primary-svg-label' : 'primary-svg-label decimal-subtraction-warning'}>{stage}</text>
        {(Object.entries(DIGIT_COLUMNS) as [keyof typeof DIGIT_COLUMNS, (typeof DIGIT_COLUMNS)[keyof typeof DIGIT_COLUMNS]][]).map(([key, column]) => (
          <g key={key} data-testid={`decimal-subtraction-column-${key}`} data-active={activeColumn === key ? 'true' : 'false'}>
            <rect x={column.x - 44} y="108" width="88" height="224" rx="8" fill={activeColumn === key ? 'rgba(112,216,192,.11)' : 'rgba(255,255,255,.025)'} stroke={activeColumn === key ? '#70d8c0' : 'rgba(210,225,240,.12)'} />
            <text x={column.x} y="130" textAnchor="middle" className="primary-svg-label">{column.label}</text>
            <text x={column.x} y="148" textAnchor="middle" className="primary-svg-caption">每格 {column.unit}</text>
          </g>
        ))}
        <defs>
          <marker id="decimal-subtraction-arrow" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
            <path d="M 0 0 L 7 3.5 L 0 7 z" fill="#f0c66f" />
          </marker>
        </defs>
        {showBorrowHundredths && result?.borrowHundredths && (
          <g data-testid="decimal-borrow-hundredths" data-visible="true">
            <text x={DIGIT_COLUMNS.tenths.x} y="170" textAnchor="middle" className="decimal-subtraction-borrow">−1</text>
            <text x={DIGIT_COLUMNS.hundredths.x} y="170" textAnchor="middle" className="decimal-subtraction-borrow">+10</text>
            <path d={`M ${DIGIT_COLUMNS.tenths.x + 25} 174 Q 475 158 ${DIGIT_COLUMNS.hundredths.x - 25} 174`} fill="none" stroke="#f0c66f" strokeWidth="2" markerEnd="url(#decimal-subtraction-arrow)" />
          </g>
        )}
        {showBorrowTenths && result?.borrowTenths && (
          <g data-testid="decimal-borrow-tenths" data-visible="true">
            <text x={DIGIT_COLUMNS.ones.x} y="170" textAnchor="middle" className="decimal-subtraction-borrow">−1</text>
            <text x={DIGIT_COLUMNS.tenths.x} y="170" textAnchor="middle" className="decimal-subtraction-borrow">+10</text>
            <path d={`M ${DIGIT_COLUMNS.ones.x + 25} 174 Q 335 158 ${DIGIT_COLUMNS.tenths.x - 25} 174`} fill="none" stroke="#f0c66f" strokeWidth="2" markerEnd="url(#decimal-subtraction-arrow)" />
          </g>
        )}
        <text x="87" y="212" className="primary-svg-label">被减数 A</text>
        <text x="87" y="265" className="primary-svg-label">减数 B</text>
        <text x="162" y="265" textAnchor="middle" className="decimal-subtraction-operator">−</text>
        <text x={DIGIT_COLUMNS.ones.x} y="212" textAnchor="middle" className="decimal-subtraction-digit">{wholeA}</text>
        <text x="335" y="212" textAnchor="middle" className="decimal-subtraction-point">.</text>
        <text x={DIGIT_COLUMNS.tenths.x} y="212" textAnchor="middle" className="decimal-subtraction-digit">{tenthsA}</text>
        <text x={DIGIT_COLUMNS.hundredths.x} y="212" textAnchor="middle" className={mixedPrecisionA ? 'decimal-subtraction-digit decimal-subtraction-padded-zero' : 'decimal-subtraction-digit'} data-testid={mixedPrecisionA ? 'decimal-subtraction-padded-zero' : undefined}>{hundredthsA}</text>
        {mixedPrecisionA && <text x={DIGIT_COLUMNS.hundredths.x} y="237" textAnchor="middle" className="primary-svg-caption">补 0</text>}
        <text x={DIGIT_COLUMNS.ones.x} y="265" textAnchor="middle" className="decimal-subtraction-digit">{wholeB}</text>
        <text x="335" y="265" textAnchor="middle" className="decimal-subtraction-point">.</text>
        <text x={DIGIT_COLUMNS.tenths.x} y="265" textAnchor="middle" className="decimal-subtraction-digit">{tenthsB}</text>
        <text x={DIGIT_COLUMNS.hundredths.x} y="265" textAnchor="middle" className={mixedPrecisionB ? 'decimal-subtraction-digit decimal-subtraction-padded-zero' : 'decimal-subtraction-digit'} data-testid={mixedPrecisionB ? 'decimal-subtraction-padded-zero-b' : undefined}>{hundredthsB}</text>
        {mixedPrecisionB && <text x="615" y="265" className="primary-svg-caption" data-testid="decimal-subtraction-padding-caption-b">补 0</text>}
        <line x1="210" y1="280" x2="590" y2="280" className="decimal-subtraction-rule" />
        <text x="87" y="326" className="primary-svg-label">差</text>
        <text x={DIGIT_COLUMNS.ones.x} y="326" textAnchor="middle" className={complete ? 'decimal-subtraction-digit decimal-subtraction-result' : 'decimal-subtraction-digit decimal-subtraction-pending'}>{valid ? (showOnes && result ? result.onesColumnDifference : '□') : '—'}</text>
        <text x="335" y="326" textAnchor="middle" className="decimal-subtraction-point">.</text>
        <text x={DIGIT_COLUMNS.tenths.x} y="326" textAnchor="middle" className={showTenths ? 'decimal-subtraction-digit decimal-subtraction-result' : 'decimal-subtraction-digit decimal-subtraction-pending'}>{showTenths && result ? result.tenthsColumnDifference : '□'}</text>
        <text x={DIGIT_COLUMNS.hundredths.x} y="326" textAnchor="middle" className={showHundredths ? 'decimal-subtraction-digit decimal-subtraction-result' : 'decimal-subtraction-digit decimal-subtraction-pending'}>{showHundredths && result ? result.hundredthsColumnDifference : '□'}</text>
        <text x="380" y="369" textAnchor="middle" className="primary-svg-small" data-testid="decimal-subtraction-calculation">{showHundredths ? hundredthsExplanation : '先判断百分位是否需要借位'}；{showTenths ? tenthsExplanation : '再从十分位相减'}；{showOnes ? onesExplanation : '最后看个位'}</text>
        <text x="380" y="394" textAnchor="middle" className="primary-svg-caption">演示 1.00–9.99 且 A ≥ B；缺少的百分位补 0，结果保留百分位</text>
      </svg>
      <div className="primary-animation-readout">
        <span>按位值列式<strong>{minuend} − {subtrahend}</strong></span>
        <span>当前步骤<strong>{stage}</strong></span>
        <span>差（保留两位）<strong>{difference}</strong></span>
      </div>
      <p className="primary-animation-note">{mixedPrecisionA && mixedPrecisionB ? '双十分位模式：A 和 B 都只到十分位，百分位缺位时补 0（例如 5.1 = 5.10、2.8 = 2.80）；' : mixedPrecisionA ? '混合模式：被减数 A 只到十分位，百分位缺位时补 0（例如 5.1 = 5.10）；' : mixedPrecisionB ? '混合模式：减数 B 只到十分位，百分位缺位时按 0 计算并补 0（例如 2.8 = 2.80）；' : ''}计算以整数百分之一为单位；不足减时先从相邻高位借 1，按 10 个低位单位重组。参数若让 A 小于 B，动画会提示调整，不会把负差误作本批范围。</p>
      <span className="sr-only" data-testid="decimal-subtraction-pending-result">逐步结果：{visibleResult}</span>
    </div>
  );
}
