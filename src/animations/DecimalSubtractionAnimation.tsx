import { calculateDecimalSubtraction, formatDecimalHundredths } from '../lib/decimalSubtraction';
import type { AnimationProps } from './types';

const DIGIT_COLUMNS = {
  ones: { x: 265, label: '个位', unit: '1' },
  tenths: { x: 405, label: '十分位', unit: '0.1' },
  hundredths: { x: 545, label: '百分位', unit: '0.01' },
} as const;

function digit(value: number | undefined, fallback: number): number {
  const candidate = Number.isFinite(value) ? value as number : fallback;
  return Math.max(0, Math.min(9, Math.round(candidate)));
}

export default function DecimalSubtractionAnimation({ params, progress }: AnimationProps) {
  const tenthsA = digit(params.tenthsA, 4);
  const hundredthsA = digit(params.hundredthsA, 2);
  const tenthsB = digit(params.tenthsB, 1);
  const hundredthsB = digit(params.hundredthsB, 8);
  const addendA = `0.${tenthsA}${hundredthsA}`;
  const addendB = `0.${tenthsB}${hundredthsB}`;
  const minuendHundredths = tenthsA * 10 + hundredthsA;
  const subtrahendHundredths = tenthsB * 10 + hundredthsB;
  const valid = minuendHundredths >= subtrahendHundredths;
  const result = valid
    ? calculateDecimalSubtraction({ tenthsA, hundredthsA, tenthsB, hundredthsB })
    : undefined;
  const difference = result ? formatDecimalHundredths(result.differenceHundredths) : '—';
  const normalizedProgress = Math.max(0, Math.min(1, progress));
  const showBorrow = normalizedProgress >= 0.45 && Boolean(result?.borrowHundredths);
  const showHundredths = normalizedProgress >= 0.72;
  const showTenths = normalizedProgress >= 0.87;
  const complete = normalizedProgress >= 0.94;
  const activeColumn = !valid
    ? ''
    : normalizedProgress < 0.45
      ? ''
      : normalizedProgress < 0.72
      ? 'hundredths'
      : normalizedProgress < 0.94
        ? 'tenths'
        : '';
  const stage = !valid
    ? '参数提示：被减数 A 需要大于或等于减数 B'
    : normalizedProgress < 0.22
      ? '第一步：把小数点对齐，让相同数位相减'
      : normalizedProgress < 0.45
        ? `第二步：看百分位；${hundredthsA} ${hundredthsA < hundredthsB ? '<' : '≥'} ${hundredthsB}${result?.borrowHundredths ? '，需要向十分位借 1' : '，无需退位'}`
        : normalizedProgress < 0.72
          ? result?.borrowHundredths
            ? '第三步：1 个十分之一换成 10 个百分之一，再减百分位'
            : '第三步：百分位直接相减，不需要借位'
          : normalizedProgress < 0.87
            ? `第四步：十分位 ${result?.tenthsAfterBorrow} − ${tenthsB} = ${result?.tenthsColumnDifference}`
            : normalizedProgress < 0.94
              ? '第五步：按个位、十分位、百分位写出差，保留两位小数'
              : `结果：${addendA} − ${addendB} = ${difference}`;
  const hundredthsExplanation = result
    ? result.borrowHundredths
      ? `${hundredthsA}+10−${hundredthsB}=${result.hundredthsColumnDifference} 个百分之一`
      : `${hundredthsA}−${hundredthsB}=${result.hundredthsColumnDifference} 个百分之一`
    : '请先调节参数，使 A ≥ B';
  const tenthsExplanation = result
    ? result.borrowHundredths
      ? `${tenthsA}−${tenthsB}−1=${result.tenthsColumnDifference} 个十分之一`
      : `${tenthsA}−${tenthsB}=${result.tenthsColumnDifference} 个十分之一`
    : '本模型不显示负差';
  const visibleResult = `0.${showTenths && result ? result.tenthsColumnDifference : '□'}${showHundredths && result ? result.hundredthsColumnDifference : '□'}`;

  return (
    <div className="primary-animation-stage">
      <svg
        className="primary-svg decimal-subtraction-svg"
        viewBox="0 0 760 410"
        role="img"
        aria-label={valid
          ? `小数减法，按数位对齐：${addendA} − ${addendB} = ${difference}；${stage}${result?.borrowHundredths ? '；百分位不够减，向十分位借一换成十个百分之一' : '；百分位无需退位'}`
          : `${addendA} 小于 ${addendB}；本演示只计算被减数不小于减数的情形，请调整参数`}
      >
        <text x="38" y="30" className="primary-svg-kicker">小数减法 · 对齐数位并按位值退位</text>
        <text x="38" y="56" className="primary-svg-small">1 个十分之一 = 10 个百分之一；先看低位够不够减，再按列计算</text>
        <text x="38" y="91" className={valid ? 'primary-svg-label' : 'primary-svg-label decimal-subtraction-warning'}>{stage}</text>
        {(Object.entries(DIGIT_COLUMNS) as [keyof typeof DIGIT_COLUMNS, (typeof DIGIT_COLUMNS)[keyof typeof DIGIT_COLUMNS]][]).map(([key, column]) => (
          <g key={key} data-testid={`decimal-subtraction-column-${key}`} data-active={activeColumn === key ? 'true' : 'false'}>
            <rect x={column.x - 44} y="108" width="88" height="224" rx="8" fill={activeColumn === key ? 'rgba(112,216,192,.11)' : 'rgba(255,255,255,.025)'} stroke={activeColumn === key ? '#70d8c0' : 'rgba(210,225,240,.12)'} />
            <text x={column.x} y="130" textAnchor="middle" className="primary-svg-label">{column.label}</text>
            <text x={column.x} y="148" textAnchor="middle" className="primary-svg-caption">每格 {column.unit}</text>
          </g>
        ))}
        {showBorrow && result?.borrowHundredths && (
          <g data-testid="decimal-borrow-hundredths" data-visible="true">
            <text x={DIGIT_COLUMNS.tenths.x} y="170" textAnchor="middle" className="decimal-subtraction-borrow">−1</text>
            <text x={DIGIT_COLUMNS.hundredths.x} y="170" textAnchor="middle" className="decimal-subtraction-borrow">+10</text>
            <path d={`M ${DIGIT_COLUMNS.tenths.x + 25} 174 Q 475 158 ${DIGIT_COLUMNS.hundredths.x - 25} 174`} fill="none" stroke="#f0c66f" strokeWidth="2" markerEnd="url(#decimal-subtraction-arrow)" />
          </g>
        )}
        <text x="87" y="212" className="primary-svg-label">被减数 A</text>
        <text x="87" y="265" className="primary-svg-label">减数 B</text>
        <text x="162" y="265" textAnchor="middle" className="decimal-subtraction-operator">−</text>
        <text x={DIGIT_COLUMNS.ones.x} y="212" textAnchor="middle" className="decimal-subtraction-digit">0</text>
        <text x={DIGIT_COLUMNS.tenths.x} y="212" textAnchor="middle" className="decimal-subtraction-digit">{tenthsA}</text>
        <text x="335" y="212" textAnchor="middle" className="decimal-subtraction-point">.</text>
        <text x={DIGIT_COLUMNS.hundredths.x} y="212" textAnchor="middle" className="decimal-subtraction-digit">{hundredthsA}</text>
        <text x={DIGIT_COLUMNS.ones.x} y="265" textAnchor="middle" className="decimal-subtraction-digit">0</text>
        <text x={DIGIT_COLUMNS.tenths.x} y="265" textAnchor="middle" className="decimal-subtraction-digit">{tenthsB}</text>
        <text x="335" y="265" textAnchor="middle" className="decimal-subtraction-point">.</text>
        <text x={DIGIT_COLUMNS.hundredths.x} y="265" textAnchor="middle" className="decimal-subtraction-digit">{hundredthsB}</text>
        <line x1="210" y1="280" x2="590" y2="280" className="decimal-subtraction-rule" />
        <defs>
          <marker id="decimal-subtraction-arrow" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
            <path d="M 0 0 L 7 3.5 L 0 7 z" fill="#f0c66f" />
          </marker>
        </defs>
        <text x="87" y="326" className="primary-svg-label">差</text>
        <text x={DIGIT_COLUMNS.ones.x} y="326" textAnchor="middle" className={complete ? 'decimal-subtraction-digit decimal-subtraction-result' : 'decimal-subtraction-digit decimal-subtraction-pending'}>{valid ? '0' : '—'}</text>
        <text x="335" y="326" textAnchor="middle" className="decimal-subtraction-point">.</text>
        <text x={DIGIT_COLUMNS.tenths.x} y="326" textAnchor="middle" className={showTenths ? 'decimal-subtraction-digit decimal-subtraction-result' : 'decimal-subtraction-digit decimal-subtraction-pending'}>{showTenths && result ? result.tenthsColumnDifference : '□'}</text>
        <text x={DIGIT_COLUMNS.hundredths.x} y="326" textAnchor="middle" className={showHundredths ? 'decimal-subtraction-digit decimal-subtraction-result' : 'decimal-subtraction-digit decimal-subtraction-pending'}>{showHundredths && result ? result.hundredthsColumnDifference : '□'}</text>
        <text x="380" y="369" textAnchor="middle" className="primary-svg-small" data-testid="decimal-subtraction-calculation">{showHundredths ? hundredthsExplanation : '先判断百分位是否需要退位'}；{showTenths ? tenthsExplanation : '再从十分位相减'}</text>
        <text x="380" y="394" textAnchor="middle" className="primary-svg-caption">只演示 0.00–0.99 且 A ≥ B 的两个两位小数；不含整数部分和负差</text>
      </svg>
      <div className="primary-animation-readout">
        <span>按位值列式<strong>{addendA} − {addendB}</strong></span>
        <span>当前步骤<strong>{stage}</strong></span>
        <span>差（保留两位）<strong>{difference}</strong></span>
      </div>
      <p className="primary-animation-note">计算以整数百分之一为单位；若百分位不够减，就把 1 个十分之一拆成 10 个百分之一。参数若让 A 小于 B，动画会提示调整，不会把负差误作本条练习范围。</p>
      <span className="sr-only" data-testid="decimal-subtraction-pending-result">逐步结果：{visibleResult}</span>
    </div>
  );
}
