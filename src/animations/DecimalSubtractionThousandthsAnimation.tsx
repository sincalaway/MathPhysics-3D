import { calculateDecimalSubtractionThousandths, formatDecimalThousandths } from '../lib/decimalSubtractionThousandths';
import type { AnimationProps } from './types';

const DIGIT_COLUMNS = {
  ones: { x: 315, label: '个位', unit: '1' },
  tenths: { x: 430, label: '十分位', unit: '0.1' },
  hundredths: { x: 545, label: '百分位', unit: '0.01' },
  thousandths: { x: 660, label: '千分位', unit: '0.001' },
} as const;

function digit(value: number | undefined, fallback: number, minimum = 0): number {
  const candidate = Number.isFinite(value) ? value as number : fallback;
  return Math.max(minimum, Math.min(9, Math.round(candidate)));
}

export default function DecimalSubtractionThousandthsAnimation({ params, progress }: AnimationProps) {
  const wholeA = digit(params.wholeA, 5, 1);
  const tenthsA = digit(params.tenthsA, 0);
  const hundredthsA = digit(params.hundredthsA, 0);
  const thousandthsA = digit(params.thousandthsA, 3);
  const wholeB = digit(params.wholeB, 2, 1);
  const tenthsB = digit(params.tenthsB, 6);
  const hundredthsB = digit(params.hundredthsB, 7);
  const thousandthsB = digit(params.thousandthsB, 8);
  const minuend = `${wholeA}.${tenthsA}${hundredthsA}${thousandthsA}`;
  const subtrahend = `${wholeB}.${tenthsB}${hundredthsB}${thousandthsB}`;
  const result = calculateDecimalSubtractionThousandths({
    wholeA, tenthsA, hundredthsA, thousandthsA,
    wholeB, tenthsB, hundredthsB, thousandthsB,
  });
  const normalizedProgress = Number.isFinite(progress) ? Math.max(0, Math.min(1, progress)) : 0;

  if (!result.valid) {
    return (
      <div className="primary-animation-stage">
        <svg className="primary-svg decimal-subtraction-thousandths-svg" viewBox="0 0 780 290" role="img" aria-label={`千分位减法范围提示：A=${minuend} 小于 B=${subtrahend}；本演示只计算非负差，请调整参数使 A≥B。`}>
          <text x="38" y="34" className="primary-svg-kicker">千分位小数减法 · 输入范围检查</text>
          <text x="390" y="104" textAnchor="middle" className="primary-svg-label decimal-subtraction-thousandths-warning">A &lt; B，当前输入不在本专题范围内</text>
          <text x="390" y="150" textAnchor="middle" className="primary-svg-small">A={minuend}，B={subtrahend}</text>
          <text x="390" y="188" textAnchor="middle" className="primary-svg-small">请调整数字，使 A≥B；本动画只演示非负差</text>
        </svg>
        <div className="primary-animation-readout">
          <span>原式 A−B<strong>{minuend} − {subtrahend}</strong></span>
          <span>适用范围<strong data-testid="decimal-thousandths-input-warning">需要 A≥B；本专题不演示负差</strong></span>
          <span>差（固定三位）<strong>—</strong></span>
        </div>
        <p className="primary-animation-note">本专题只接受 1.000–9.999 范围内的正数输入；调整参数后再逐位演示退位。</p>
      </div>
    );
  }

  const difference = formatDecimalThousandths(result.differenceThousandths);
  const showBorrowThousandths = normalizedProgress >= 0.36 && result.borrowThousandths;
  const showThousandths = normalizedProgress >= 0.48;
  const showBorrowHundredths = normalizedProgress >= 0.52 && result.borrowHundredths;
  const showHundredths = normalizedProgress >= 0.66;
  const showBorrowTenths = normalizedProgress >= 0.68 && result.borrowTenths;
  const showTenths = normalizedProgress >= 0.82;
  const showOnes = normalizedProgress >= 0.94;
  const complete = normalizedProgress >= 0.98;
  const activeColumn = normalizedProgress < 0.20
    ? ''
    : normalizedProgress < 0.52
      ? 'thousandths'
      : normalizedProgress < 0.68
        ? 'hundredths'
        : normalizedProgress < 0.94
          ? 'tenths'
          : '';
  const stage = normalizedProgress < 0.18
    ? '第一步：对齐小数点，按位写出 A、B'
    : normalizedProgress < 0.36
      ? `第二步：检查千分位 ${thousandthsA} ${thousandthsA < thousandthsB ? '<' : '≥'} ${thousandthsB}`
      : normalizedProgress < 0.52
        ? result.borrowThousandths
          ? '第三步：从百分位借 1，换成 10 个千分之一'
          : '第三步：千分位够减，无需借位'
        : normalizedProgress < 0.68
          ? result.borrowHundredths
            ? `第四步：百分位扣除已借出的 1 后不够；${result.hundredthsBeforeBorrow} < ${hundredthsB}`
            : '第四步：检查百分位，判断是否需要借位'
          : normalizedProgress < 0.82
            ? result.borrowTenths
              ? `第五步：十分位扣除借位后不够；${result.tenthsBeforeBorrow} < ${tenthsB}`
              : '第五步：检查十分位，判断是否需要借位'
            : normalizedProgress < 0.94
              ? `第六步：个位 ${result.wholeAAfterBorrow} − ${wholeB} = ${result.onesColumnDifference}`
              : normalizedProgress < 0.98
                ? '第七步：按位写出差，固定保留三位小数'
                : `结果：${minuend} − ${subtrahend} = ${difference}`;
  const thousandthsExplanation = result.borrowThousandths
    ? `${thousandthsA}+10−${thousandthsB}=${result.thousandthsColumnDifference} 个千分之一`
    : `${thousandthsA}−${thousandthsB}=${result.thousandthsColumnDifference} 个千分之一`;
  const hundredthsExplanation = `${hundredthsA}${result.borrowThousandths ? '−1' : ''}${result.borrowHundredths ? '+10' : ''}−${hundredthsB}=${result.hundredthsColumnDifference} 个百分之一`;
  const tenthsExplanation = `${tenthsA}${result.borrowHundredths ? '−1' : ''}${result.borrowTenths ? '+10' : ''}−${tenthsB}=${result.tenthsColumnDifference} 个十分之一`;
  const onesExplanation = `${wholeA}${result.borrowTenths ? '−1' : ''}−${wholeB}=${result.onesColumnDifference} 个个位`;
  const visibleResult = `${showOnes ? result.onesColumnDifference : '□'}.${showTenths ? result.tenthsColumnDifference : '□'}${showHundredths ? result.hundredthsColumnDifference : '□'}${showThousandths ? result.thousandthsColumnDifference : '□'}`;
  const borrowDescription = [
    result.borrowTenths ? '个位向十分位借 1' : '个位不向十分位借位',
    result.borrowHundredths ? '十分位向百分位借 1' : '十分位不向百分位借位',
    result.borrowThousandths ? '百分位向千分位借 1' : '百分位不向千分位借位',
  ].join('；');

  return (
    <div className="primary-animation-stage">
      <svg
        className="primary-svg decimal-subtraction-thousandths-svg"
        viewBox="0 0 780 430"
        role="img"
        aria-label={`千分位小数减法：${minuend} − ${subtrahend} = ${complete ? difference : visibleResult}；${stage}；${borrowDescription}。`}
      >
        <text x="38" y="30" className="primary-svg-kicker">千分位小数减法 · 对齐数位逐列退位</text>
        <text x="38" y="56" className="primary-svg-small">1 个高位单位可换成 10 个相邻低位单位；所有计算按整数千分之一进行</text>
        <text x="38" y="91" className="primary-svg-label">{stage}</text>
        {(Object.entries(DIGIT_COLUMNS) as [keyof typeof DIGIT_COLUMNS, (typeof DIGIT_COLUMNS)[keyof typeof DIGIT_COLUMNS]][]).map(([key, column]) => (
          <g key={key} data-testid={`decimal-thousandths-column-${key}`} data-active={activeColumn === key ? 'true' : 'false'}>
            <rect x={column.x - 44} y="108" width="88" height="224" rx="8" fill={activeColumn === key ? 'rgba(112,216,192,.11)' : 'rgba(255,255,255,.025)'} stroke={activeColumn === key ? '#70d8c0' : 'rgba(210,225,240,.12)'} />
            <text x={column.x} y="130" textAnchor="middle" className="primary-svg-label">{column.label}</text>
            <text x={column.x} y="148" textAnchor="middle" className="primary-svg-caption">每格 {column.unit}</text>
          </g>
        ))}
        <defs>
          <marker id="decimal-thousandths-borrow-arrow" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
            <path d="M 0 0 L 7 3.5 L 0 7 z" fill="#f0c66f" />
          </marker>
        </defs>
        {showBorrowTenths && (
          <g data-testid="decimal-thousandths-borrow-tenths" data-visible="true">
            <text x={DIGIT_COLUMNS.ones.x} y="170" textAnchor="middle" className="decimal-subtraction-borrow">−1</text>
            <text x={DIGIT_COLUMNS.tenths.x} y="170" textAnchor="middle" className="decimal-subtraction-borrow">+10</text>
            <path d={`M ${DIGIT_COLUMNS.ones.x + 25} 174 Q 370 158 ${DIGIT_COLUMNS.tenths.x - 25} 174`} fill="none" stroke="#f0c66f" strokeWidth="2" markerEnd="url(#decimal-thousandths-borrow-arrow)" />
          </g>
        )}
        {showBorrowHundredths && (
          <g data-testid="decimal-thousandths-borrow-hundredths" data-visible="true">
            <text x={DIGIT_COLUMNS.tenths.x} y="170" textAnchor="middle" className="decimal-subtraction-borrow">−1</text>
            <text x={DIGIT_COLUMNS.hundredths.x} y="170" textAnchor="middle" className="decimal-subtraction-borrow">+10</text>
            <path d={`M ${DIGIT_COLUMNS.tenths.x + 25} 174 Q 488 158 ${DIGIT_COLUMNS.hundredths.x - 25} 174`} fill="none" stroke="#f0c66f" strokeWidth="2" markerEnd="url(#decimal-thousandths-borrow-arrow)" />
          </g>
        )}
        {showBorrowThousandths && (
          <g data-testid="decimal-thousandths-borrow-thousandths" data-visible="true">
            <text x={DIGIT_COLUMNS.hundredths.x} y="170" textAnchor="middle" className="decimal-subtraction-borrow">−1</text>
            <text x={DIGIT_COLUMNS.thousandths.x} y="170" textAnchor="middle" className="decimal-subtraction-borrow">+10</text>
            <path d={`M ${DIGIT_COLUMNS.hundredths.x + 25} 174 Q 605 158 ${DIGIT_COLUMNS.thousandths.x - 25} 174`} fill="none" stroke="#f0c66f" strokeWidth="2" markerEnd="url(#decimal-thousandths-borrow-arrow)" />
          </g>
        )}
        <text x="87" y="212" className="primary-svg-label">被减数 A</text>
        <text x="87" y="265" className="primary-svg-label">减数 B</text>
        <text x="190" y="265" textAnchor="middle" className="decimal-subtraction-operator">−</text>
        <text x={DIGIT_COLUMNS.ones.x} y="212" textAnchor="middle" className="decimal-subtraction-digit">{wholeA}</text>
        <text x="372" y="212" textAnchor="middle" className="decimal-subtraction-point">.</text>
        <text x={DIGIT_COLUMNS.tenths.x} y="212" textAnchor="middle" className="decimal-subtraction-digit">{tenthsA}</text>
        <text x={DIGIT_COLUMNS.hundredths.x} y="212" textAnchor="middle" className="decimal-subtraction-digit">{hundredthsA}</text>
        <text x={DIGIT_COLUMNS.thousandths.x} y="212" textAnchor="middle" className="decimal-subtraction-digit">{thousandthsA}</text>
        <text x={DIGIT_COLUMNS.ones.x} y="265" textAnchor="middle" className="decimal-subtraction-digit">{wholeB}</text>
        <text x="372" y="265" textAnchor="middle" className="decimal-subtraction-point">.</text>
        <text x={DIGIT_COLUMNS.tenths.x} y="265" textAnchor="middle" className="decimal-subtraction-digit">{tenthsB}</text>
        <text x={DIGIT_COLUMNS.hundredths.x} y="265" textAnchor="middle" className="decimal-subtraction-digit">{hundredthsB}</text>
        <text x={DIGIT_COLUMNS.thousandths.x} y="265" textAnchor="middle" className="decimal-subtraction-digit">{thousandthsB}</text>
        <line x1="240" y1="280" x2="704" y2="280" className="decimal-subtraction-rule" />
        <text x="87" y="326" className="primary-svg-label">差</text>
        <text x={DIGIT_COLUMNS.ones.x} y="326" textAnchor="middle" className={complete ? 'decimal-subtraction-digit decimal-subtraction-result' : 'decimal-subtraction-digit decimal-subtraction-pending'} data-testid="decimal-thousandths-column-ones-result">{showOnes ? result.onesColumnDifference : '□'}</text>
        <text x="372" y="326" textAnchor="middle" className="decimal-subtraction-point">.</text>
        <text x={DIGIT_COLUMNS.tenths.x} y="326" textAnchor="middle" className={showTenths ? 'decimal-subtraction-digit decimal-subtraction-result' : 'decimal-subtraction-digit decimal-subtraction-pending'} data-testid="decimal-thousandths-column-tenths-result">{showTenths ? result.tenthsColumnDifference : '□'}</text>
        <text x={DIGIT_COLUMNS.hundredths.x} y="326" textAnchor="middle" className={showHundredths ? 'decimal-subtraction-digit decimal-subtraction-result' : 'decimal-subtraction-digit decimal-subtraction-pending'} data-testid="decimal-thousandths-column-hundredths-result">{showHundredths ? result.hundredthsColumnDifference : '□'}</text>
        <text x={DIGIT_COLUMNS.thousandths.x} y="326" textAnchor="middle" className={showThousandths ? 'decimal-subtraction-digit decimal-subtraction-result' : 'decimal-subtraction-digit decimal-subtraction-pending'} data-testid="decimal-thousandths-column-thousandths-result">{showThousandths ? result.thousandthsColumnDifference : '□'}</text>
        <text x="390" y="365" textAnchor="middle" className="primary-svg-small" data-testid="decimal-thousandths-calculation">
          {showOnes ? onesExplanation : '最后看个位'}；{showTenths ? tenthsExplanation : '再检查十分位'}；{showHundredths ? hundredthsExplanation : '检查百分位'}；{showThousandths ? thousandthsExplanation : '先计算千分位'}
        </text>
        <text x="390" y="394" textAnchor="middle" className="primary-svg-caption">输入 1.000–9.999，且 A≥B；固定三位小数；不演示混合精度或负差</text>
      </svg>
      <div className="primary-animation-readout">
        <span>原式 A−B<strong>{minuend} − {subtrahend}</strong></span>
        <span>当前步骤<strong data-testid="decimal-thousandths-stage">{stage}</strong></span>
        <span>差（固定三位）<strong data-testid="decimal-thousandths-readout-result">{complete ? difference : visibleResult}</strong></span>
      </div>
      <p className="primary-animation-note">以整数千分之一计算，逐列借位：百分位可换成 10 个千分之一，十分位可换成 10 个百分之一，个位可换成 10 个十分之一；差固定写三位小数。</p>
      <span className="sr-only" data-testid="decimal-thousandths-pending-result">逐步结果：{visibleResult}</span>
    </div>
  );
}
