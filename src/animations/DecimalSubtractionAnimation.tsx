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
  const negative = minuendHundredths < subtrahendHundredths;

  // A negative difference is taught by reversing the order only to find its magnitude.
  // The original expression remains A−B, and the final result receives a leading minus sign.
  const calculationWholeA = negative ? wholeB : wholeA;
  const calculationTenthsA = negative ? tenthsB : tenthsA;
  const calculationHundredthsA = negative ? hundredthsB : hundredthsA;
  const calculationWholeB = negative ? wholeA : wholeB;
  const calculationTenthsB = negative ? tenthsA : tenthsB;
  const calculationHundredthsB = negative ? hundredthsA : hundredthsB;
  const topIsPadded = negative ? mixedPrecisionB : mixedPrecisionA;
  const bottomIsPadded = negative ? mixedPrecisionA : mixedPrecisionB;
  const topPaddingTestId = negative
    ? (mixedPrecisionB ? 'decimal-subtraction-padded-zero-b' : undefined)
    : (mixedPrecisionA ? 'decimal-subtraction-padded-zero' : undefined);
  const bottomPaddingTestId = negative
    ? (mixedPrecisionA ? 'decimal-subtraction-padded-zero' : undefined)
    : (mixedPrecisionB ? 'decimal-subtraction-padded-zero-b' : undefined);
  const topPaddingCaptionTestId = negative
    ? (mixedPrecisionB ? 'decimal-subtraction-padding-caption-b' : undefined)
    : (mixedPrecisionA ? 'decimal-subtraction-padding-caption-a' : undefined);
  const bottomPaddingCaptionTestId = negative
    ? (mixedPrecisionA ? 'decimal-subtraction-padding-caption-a' : undefined)
    : (mixedPrecisionB ? 'decimal-subtraction-padding-caption-b' : undefined);
  const result = calculateDecimalSubtraction({
    wholeA: calculationWholeA,
    tenthsA: calculationTenthsA,
    hundredthsA: calculationHundredthsA,
    wholeB: calculationWholeB,
    tenthsB: calculationTenthsB,
    hundredthsB: calculationHundredthsB,
  });
  const magnitude = formatDecimalHundredths(result.differenceHundredths);
  const difference = negative ? `−${magnitude}` : magnitude;
  const normalizedProgress = Math.max(0, Math.min(1, progress));
  const showBorrowHundredths = normalizedProgress >= 0.36 && result.borrowHundredths;
  const showHundredths = normalizedProgress >= 0.56;
  const showBorrowTenths = normalizedProgress >= 0.70 && result.borrowTenths;
  const showTenths = normalizedProgress >= 0.82;
  const showOnes = normalizedProgress >= 0.92;
  const complete = normalizedProgress >= 0.97;
  const activeColumn = normalizedProgress < 0.20
    ? ''
    : normalizedProgress < 0.56
      ? 'hundredths'
      : normalizedProgress < 0.82
        ? 'tenths'
        : normalizedProgress < 0.92
          ? 'ones'
          : '';
  const stage = negative
    ? normalizedProgress < 0.20
      ? '第一步：比较 A 与 B；A < B，所以结果带负号'
      : normalizedProgress < 0.36
        ? '第二步：先用较大的 B 减较小的 A，求差的大小'
        : normalizedProgress < 0.56
          ? `第三步：检查百分位 ${calculationHundredthsA} ${calculationHundredthsA < calculationHundredthsB ? '<' : '≥'} ${calculationHundredthsB}`
          : normalizedProgress < 0.70
            ? result.borrowTenths
              ? `第四步：十分位扣除百分位借位后不够减；${calculationTenthsA}−${result.borrowHundredths ? 1 : 0} < ${calculationTenthsB}`
              : '第四步：检查十分位，判断是否需要向个位借位'
            : normalizedProgress < 0.82
              ? '第五步：必要时从 1 个个位借 1，换成 10 个十分之一，再减十分位'
              : normalizedProgress < 0.92
                ? `第六步：个位 ${calculationWholeA}${result.borrowTenths ? '−1' : ''} − ${calculationWholeB} = ${result.onesColumnDifference}`
                : normalizedProgress < 0.97
                  ? '第七步：写出 B−A 的绝对差，再在结果前添负号'
                  : `结果：${minuend} − ${subtrahend} = ${difference}`
    : normalizedProgress < 0.20
      ? mixedPrecisionA
        ? mixedPrecisionB
          ? '第一步：对齐小数点，给 A、B 的百分位都补 0'
          : '第一步：对齐小数点，给被减数 A 的百分位补 0'
        : mixedPrecisionB
          ? '第一步：对齐小数点，给减数 B 的百分位补 0'
          : '第一步：把小数点对齐，让相同数位相减'
      : normalizedProgress < 0.36
        ? `第二步：检查百分位 ${calculationHundredthsA} ${calculationHundredthsA < calculationHundredthsB ? '<' : '≥'} ${calculationHundredthsB}`
        : normalizedProgress < 0.56
          ? result.borrowHundredths
            ? '第三步：从十分位借 1，换成 10 个百分之一'
            : '第三步：百分位够减，无需借位'
          : normalizedProgress < 0.70
            ? result.borrowTenths
              ? `第四步：十分位先减去借出的 1 后不够，从个位借 1；${calculationTenthsA}−${result.borrowHundredths ? 1 : 0} < ${calculationTenthsB}`
              : '第四步：检查十分位，判断是否需要向个位借位'
            : normalizedProgress < 0.82
              ? '第五步：必要时从 1 个个位借 1，换成 10 个十分之一，再减十分位'
              : normalizedProgress < 0.92
                ? `第六步：个位 ${calculationWholeA}${result.borrowTenths ? '−1' : ''} − ${calculationWholeB} = ${result.onesColumnDifference}`
                : normalizedProgress < 0.97
                  ? '第七步：按个位、十分位、百分位写出差，保留两位小数'
                  : `结果：${minuend} − ${subtrahend} = ${difference}`;
  const hundredthsExplanation = result.borrowHundredths
    ? `${calculationHundredthsA}+10−${calculationHundredthsB}=${result.hundredthsColumnDifference} 个百分之一`
    : `${calculationHundredthsA}−${calculationHundredthsB}=${result.hundredthsColumnDifference} 个百分之一`;
  const tenthsExplanation = `${calculationTenthsA}${result.borrowTenths ? '+10' : ''}${result.borrowHundredths ? '−1' : ''}−${calculationTenthsB}=${result.tenthsColumnDifference} 个十分之一`;
  const onesExplanation = `${calculationWholeA}${result.borrowTenths ? '−1' : ''}−${calculationWholeB}=${result.onesColumnDifference} 个个位`;
  const visibleResult = `${negative && normalizedProgress >= 0.20 ? '−' : ''}${showOnes ? result.onesColumnDifference : '□'}.${showTenths ? result.tenthsColumnDifference : '□'}${showHundredths ? result.hundredthsColumnDifference : '□'}`;
  const precisionDescription = mixedPrecisionA && mixedPrecisionB
    ? 'A 和 B 都只到十分位，两个百分位均补零'
    : mixedPrecisionA
      ? 'A 只到十分位，A 的百分位补零'
      : mixedPrecisionB
        ? 'B 只到十分位，B 的百分位按零计算并补零'
        : 'A 和 B 都到百分位';
  const precisionNote = mixedPrecisionA && mixedPrecisionB
    ? '双十分位模式：A 和 B 都只到十分位，百分位缺位时补 0（例如 5.1 = 5.10、2.8 = 2.80）；'
    : mixedPrecisionA
      ? '混合模式：被减数 A 只到十分位，百分位缺位时补 0（例如 5.1 = 5.10）；'
      : mixedPrecisionB
        ? '混合模式：减数 B 只到十分位，百分位缺位时按 0 计算并补 0（例如 2.8 = 2.80）；'
        : '';

  return (
    <div className="primary-animation-stage">
      <svg
        className="primary-svg decimal-subtraction-svg"
        viewBox="0 0 760 430"
        role="img"
        aria-label={`小数减法，按数位对齐：${minuend} − ${subtrahend} = ${difference}；${negative ? 'A 小于 B，先按 B 减 A 求绝对差，再加负号；' : ''}${stage}；百分位${result.borrowHundredths ? '向十分位借一换成十个百分之一' : '不借位'}；十分位${result.borrowTenths ? '向个位借一换成十个十分之一' : '不借位'}；${precisionDescription}`}
      >
        <text x="38" y="30" className="primary-svg-kicker">小数减法 · 从低位检查借位</text>
        <text x="38" y="56" className="primary-svg-small">百分位不够减时向十分位借；十分位仍不够时，再向个位借</text>
        <text x="38" y="91" className={negative ? 'primary-svg-label decimal-subtraction-warning' : 'primary-svg-label'}>{stage}</text>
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
        {showBorrowHundredths && (
          <g data-testid="decimal-borrow-hundredths" data-visible="true">
            <text x={DIGIT_COLUMNS.tenths.x} y="170" textAnchor="middle" className="decimal-subtraction-borrow">−1</text>
            <text x={DIGIT_COLUMNS.hundredths.x} y="170" textAnchor="middle" className="decimal-subtraction-borrow">+10</text>
            <path d={`M ${DIGIT_COLUMNS.tenths.x + 25} 174 Q 475 158 ${DIGIT_COLUMNS.hundredths.x - 25} 174`} fill="none" stroke="#f0c66f" strokeWidth="2" markerEnd="url(#decimal-subtraction-arrow)" />
          </g>
        )}
        {showBorrowTenths && (
          <g data-testid="decimal-borrow-tenths" data-visible="true">
            <text x={DIGIT_COLUMNS.ones.x} y="170" textAnchor="middle" className="decimal-subtraction-borrow">−1</text>
            <text x={DIGIT_COLUMNS.tenths.x} y="170" textAnchor="middle" className="decimal-subtraction-borrow">+10</text>
            <path d={`M ${DIGIT_COLUMNS.ones.x + 25} 174 Q 335 158 ${DIGIT_COLUMNS.tenths.x - 25} 174`} fill="none" stroke="#f0c66f" strokeWidth="2" markerEnd="url(#decimal-subtraction-arrow)" />
          </g>
        )}
        <text x="87" y="212" className="primary-svg-label">{negative ? '较大数 B' : '被减数 A'}</text>
        <text x="87" y="265" className="primary-svg-label">{negative ? '较小数 A' : '减数 B'}</text>
        <text x="162" y="265" textAnchor="middle" className="decimal-subtraction-operator">−</text>
        <text x={DIGIT_COLUMNS.ones.x} y="212" textAnchor="middle" className="decimal-subtraction-digit">{calculationWholeA}</text>
        <text x="335" y="212" textAnchor="middle" className="decimal-subtraction-point">.</text>
        <text x={DIGIT_COLUMNS.tenths.x} y="212" textAnchor="middle" className="decimal-subtraction-digit">{calculationTenthsA}</text>
        <text x={DIGIT_COLUMNS.hundredths.x} y="212" textAnchor="middle" className={topIsPadded ? 'decimal-subtraction-digit decimal-subtraction-padded-zero' : 'decimal-subtraction-digit'} data-testid={topPaddingTestId}>{calculationHundredthsA}</text>
        {topIsPadded && <text x={DIGIT_COLUMNS.hundredths.x} y="237" textAnchor="middle" className="primary-svg-caption" data-testid={topPaddingCaptionTestId}>补 0</text>}
        <text x={DIGIT_COLUMNS.ones.x} y="265" textAnchor="middle" className="decimal-subtraction-digit">{calculationWholeB}</text>
        <text x="335" y="265" textAnchor="middle" className="decimal-subtraction-point">.</text>
        <text x={DIGIT_COLUMNS.tenths.x} y="265" textAnchor="middle" className="decimal-subtraction-digit">{calculationTenthsB}</text>
        <text x={DIGIT_COLUMNS.hundredths.x} y="265" textAnchor="middle" className={bottomIsPadded ? 'decimal-subtraction-digit decimal-subtraction-padded-zero' : 'decimal-subtraction-digit'} data-testid={bottomPaddingTestId}>{calculationHundredthsB}</text>
        {bottomIsPadded && <text x="615" y="265" className="primary-svg-caption" data-testid={bottomPaddingCaptionTestId}>补 0</text>}
        <line x1="210" y1="280" x2="590" y2="280" className="decimal-subtraction-rule" />
        <text x="87" y="326" className="primary-svg-label">差</text>
        {negative && <text x="205" y="326" textAnchor="middle" className={`decimal-subtraction-digit ${complete ? 'decimal-subtraction-result' : 'decimal-subtraction-pending'}`} data-testid="decimal-subtraction-result-sign">−</text>}
        <text x={DIGIT_COLUMNS.ones.x} y="326" textAnchor="middle" className={complete ? 'decimal-subtraction-digit decimal-subtraction-result' : 'decimal-subtraction-digit decimal-subtraction-pending'}>{showOnes ? result.onesColumnDifference : '□'}</text>
        <text x="335" y="326" textAnchor="middle" className="decimal-subtraction-point">.</text>
        <text x={DIGIT_COLUMNS.tenths.x} y="326" textAnchor="middle" className={showTenths ? 'decimal-subtraction-digit decimal-subtraction-result' : 'decimal-subtraction-digit decimal-subtraction-pending'}>{showTenths ? result.tenthsColumnDifference : '□'}</text>
        <text x={DIGIT_COLUMNS.hundredths.x} y="326" textAnchor="middle" className={showHundredths ? 'decimal-subtraction-digit decimal-subtraction-result' : 'decimal-subtraction-digit decimal-subtraction-pending'}>{showHundredths ? result.hundredthsColumnDifference : '□'}</text>
        <text x="380" y="369" textAnchor="middle" className="primary-svg-small" data-testid="decimal-subtraction-calculation">{showHundredths ? hundredthsExplanation : '先判断百分位是否需要借位'}；{showTenths ? tenthsExplanation : '再从十分位相减'}；{showOnes ? onesExplanation : '最后看个位'}</text>
        <text x="380" y="394" textAnchor="middle" className="primary-svg-caption">演示 1.00–9.99；A&lt;B 时先算 B−A 再添负号；缺位补 0，结果保留百分位</text>
      </svg>
      <div className="primary-animation-readout">
        <span>原式 A−B<strong>{minuend} − {subtrahend}</strong></span>
        <span>当前步骤<strong>{stage}</strong></span>
        <span>差（保留两位）<strong>{difference}</strong></span>
      </div>
      <p className="primary-animation-note">{negative ? `A 小于 B：竖式先把较大的 B 放在上方，计算绝对差 B−A，再在结果前加负号；${precisionNote}计算以整数百分之一为单位，结果保留两位小数。` : `${precisionNote}计算以整数百分之一为单位；不足减时先从相邻高位借 1，按 10 个低位单位重组。`}</p>
      <span className="sr-only" data-testid="decimal-subtraction-pending-result">逐步结果：{visibleResult}</span>
    </div>
  );
}
