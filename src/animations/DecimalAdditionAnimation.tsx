import { calculateDecimalAddition, formatHundredths } from '../lib/decimalAddition';
import type { AnimationProps } from './types';

const DIGIT_COLUMNS = {
  tens: { x: 175, label: '十位', unit: '10' },
  ones: { x: 285, label: '个位', unit: '1' },
  tenths: { x: 445, label: '十分位', unit: '0.1' },
  hundredths: { x: 565, label: '百分位', unit: '0.01' },
} as const;

function digit(value: number | undefined, fallback: number, minimum = 0): number {
  const candidate = Number.isFinite(value) ? value as number : fallback;
  return Math.max(minimum, Math.min(9, Math.round(candidate)));
}

export default function DecimalAdditionAnimation({ params, progress }: AnimationProps) {
  const precisionMode = params.precisionMode === 1 || params.precisionMode === 2 || params.precisionMode === 3 ? params.precisionMode : 0;
  const mixedPrecision = precisionMode !== 0;
  const mixedPrecisionA = precisionMode === 1 || precisionMode === 3;
  const mixedPrecisionB = precisionMode === 2 || precisionMode === 3;
  const wholeA = digit(params.wholeA, 6, 1);
  const tenthsA = digit(params.tenthsA, 6);
  const hundredthsA = mixedPrecisionA ? 0 : digit(params.hundredthsA, 8);
  const wholeB = digit(params.wholeB, 5, 1);
  const tenthsB = digit(params.tenthsB, 5);
  const hundredthsB = mixedPrecisionB ? 0 : digit(params.hundredthsB, 7);
  const result = calculateDecimalAddition({ wholeA, tenthsA, hundredthsA, wholeB, tenthsB, hundredthsB });
  const normalizedProgress = Math.max(0, Math.min(1, progress));
  const showHundredths = normalizedProgress >= 0.5;
  const showTenths = normalizedProgress >= 0.65;
  const showOnes = normalizedProgress >= 0.78;
  const showTens = normalizedProgress >= 0.88;
  const complete = normalizedProgress >= 0.95;
  const addendA = mixedPrecisionA ? `${wholeA}.${tenthsA}` : `${wholeA}.${tenthsA}${hundredthsA}`;
  const addendB = mixedPrecisionB ? `${wholeB}.${tenthsB}` : `${wholeB}.${tenthsB}${hundredthsB}`;
  const precisionDescription = mixedPrecisionA && mixedPrecisionB
    ? '加数 A、B 的百分位缺位，补 0 后计算'
    : mixedPrecisionA
      ? '加数 A 的百分位缺位，补 0 后计算'
      : mixedPrecisionB
        ? '加数 B 的百分位缺位，补 0 后计算'
        : '';
  const sum = formatHundredths(result.totalHundredths);
  const stage = normalizedProgress < 0.25
    ? mixedPrecision ? `第一步：对齐小数点，${precisionDescription}` : '第一步：把小数点上下对齐'
    : normalizedProgress < 0.5
      ? `第二步：百分位 ${hundredthsA} + ${hundredthsB} = ${result.hundredthsColumnSum}`
      : normalizedProgress < 0.65
        ? `第三步：十分位 ${tenthsA} + ${tenthsB}${result.carryHundredths ? ' + 1 个进位' : ''} = ${result.tenthsColumnSum}`
        : normalizedProgress < 0.78
          ? `第四步：个位 ${wholeA} + ${wholeB}${result.carryTenths ? ' + 1 个进位' : ''} = ${result.onesColumnSum}`
          : normalizedProgress < 0.88
            ? result.carryOnes ? '第五步：个位满 10，向十位进 1' : '第五步：检查个位是否向十位进位'
            : normalizedProgress < 0.95
              ? '第六步：按位值写出和，并保留百分位'
              : `结果：${addendA} + ${addendB} = ${sum}`;
  const hundredthsExplanation = result.carryHundredths
    ? `写下 ${result.hundredths} 个百分之一，向十分位进 1`
    : `写下 ${result.hundredths} 个百分之一，不向十分位进位`;
  const tenthsExplanation = result.carryTenths
    ? `十分位合计 ${result.tenthsColumnSum}，写下 ${result.tenths}，向个位进 1`
    : `十分位合计 ${result.tenthsColumnSum}，写下 ${result.tenths} 个十分之一`;
  const onesExplanation = result.carryOnes
    ? `个位合计 ${result.onesColumnSum}，写下 ${result.ones}，向十位进 1`
    : `个位合计 ${result.onesColumnSum}，写下 ${result.ones}`;
  const tensDigit = showTens ? (result.tens === 0 ? '' : result.tens) : '□';
  const visibleResult = `${tensDigit}${showOnes ? result.ones : '□'}.${showTenths ? result.tenths : '□'}${showHundredths ? result.hundredths : '□'}`;
  const activeColumn = normalizedProgress < 0.5
    ? 'hundredths'
    : normalizedProgress < 0.65
      ? 'tenths'
      : normalizedProgress < 0.78
        ? 'ones'
        : normalizedProgress < 0.88
          ? 'tens'
          : '';

  return (
    <div className="primary-animation-stage">
      <svg
        className="primary-svg decimal-addition-svg"
        viewBox="0 0 760 430"
        role="img"
        aria-label={`小数加法，按数位对齐：${addendA} + ${addendB} = ${sum}${mixedPrecision ? `；${precisionDescription}` : ''}；${stage}；百分位${result.carryHundredths ? '向十分位进一' : '不进位'}，十分位${result.carryTenths ? '向个位进一' : '不进位'}，个位${result.carryOnes ? '向十位进一' : '不进位'}`}
      >
        <text x="38" y="30" className="primary-svg-kicker">小数加法 · 从百分位逐列进位</text>
        <text x="38" y="56" className="primary-svg-small">{mixedPrecision ? `对齐小数点；${precisionDescription}，再按同位值相加` : '对齐小数点，相同数位相加；每 10 个低一位单位合成 1 个高一位单位'}</text>
        <text x="38" y="91" className="primary-svg-label">{stage}</text>

        {(Object.entries(DIGIT_COLUMNS) as [keyof typeof DIGIT_COLUMNS, (typeof DIGIT_COLUMNS)[keyof typeof DIGIT_COLUMNS]][]).map(([key, column]) => (
          <g key={key} data-testid={`decimal-column-${key}`} data-active={activeColumn === key ? 'true' : 'false'}>
            <rect x={column.x - 43} y="108" width="86" height="224" rx="8" fill={activeColumn === key ? 'rgba(112,216,192,.11)' : 'rgba(255,255,255,.025)'} stroke={activeColumn === key ? '#70d8c0' : 'rgba(210,225,240,.12)'} />
            <text x={column.x} y="130" textAnchor="middle" className="primary-svg-label">{column.label}</text>
            <text x={column.x} y="148" textAnchor="middle" className="primary-svg-caption">每格 {column.unit}</text>
          </g>
        ))}

        <text x="52" y="193" className="primary-svg-label">加数 A</text>
        <text x="52" y="248" className="primary-svg-label">加数 B</text>
        <text x="130" y="248" textAnchor="middle" className="decimal-addition-operator">+</text>
        <text x={DIGIT_COLUMNS.ones.x} y="193" textAnchor="middle" className="decimal-addition-digit">{wholeA}</text>
        <text x={DIGIT_COLUMNS.tenths.x - 75} y="193" textAnchor="middle" className="decimal-addition-point">.</text>
        <text x={DIGIT_COLUMNS.tenths.x} y="193" textAnchor="middle" className="decimal-addition-digit">{tenthsA}</text>
        <text
          x={DIGIT_COLUMNS.hundredths.x}
          y="193"
          textAnchor="middle"
          className={mixedPrecisionA ? 'decimal-addition-digit decimal-addition-padded-zero' : 'decimal-addition-digit'}
          data-testid={mixedPrecisionA ? 'decimal-addition-padded-zero' : undefined}
        >{hundredthsA}</text>
        {mixedPrecisionA && <text x={DIGIT_COLUMNS.hundredths.x} y="218" textAnchor="middle" className="primary-svg-caption">补 0</text>}
        <text x={DIGIT_COLUMNS.ones.x} y="248" textAnchor="middle" className="decimal-addition-digit">{wholeB}</text>
        <text x={DIGIT_COLUMNS.tenths.x - 75} y="248" textAnchor="middle" className="decimal-addition-point">.</text>
        <text x={DIGIT_COLUMNS.tenths.x} y="248" textAnchor="middle" className="decimal-addition-digit">{tenthsB}</text>
        <text x={DIGIT_COLUMNS.hundredths.x} y="248" textAnchor="middle" className={mixedPrecisionB ? 'decimal-addition-digit decimal-addition-padded-zero' : 'decimal-addition-digit'} data-testid={mixedPrecisionB ? (precisionMode === 3 ? 'decimal-addition-padded-zero-b' : 'decimal-addition-padded-zero') : undefined}>{hundredthsB}</text>
        {mixedPrecisionB && <text x={DIGIT_COLUMNS.hundredths.x} y="273" textAnchor="middle" className="primary-svg-caption">补 0</text>}
        <line x1="133" y1="265" x2="610" y2="265" className="decimal-addition-rule" />

        {showHundredths && result.carryHundredths === 1 && (
          <g data-testid="decimal-carry-hundredths" data-visible="true">
            <text x={DIGIT_COLUMNS.tenths.x} y="289" textAnchor="middle" className="decimal-addition-carry">进 1</text>
            <path d={`M ${DIGIT_COLUMNS.hundredths.x - 18} 286 Q ${DIGIT_COLUMNS.hundredths.x - 4} 270 ${DIGIT_COLUMNS.tenths.x + 16} 281`} fill="none" stroke="#f0c66f" strokeWidth="2" markerEnd="url(#decimal-addition-arrow)" />
          </g>
        )}
        {showTenths && result.carryTenths === 1 && (
          <g data-testid="decimal-carry-tenths" data-visible="true">
            <text x={DIGIT_COLUMNS.ones.x} y="289" textAnchor="middle" className="decimal-addition-carry">进 1</text>
            <path d={`M ${DIGIT_COLUMNS.tenths.x - 18} 286 Q ${DIGIT_COLUMNS.tenths.x - 4} 270 ${DIGIT_COLUMNS.ones.x + 16} 281`} fill="none" stroke="#f0c66f" strokeWidth="2" markerEnd="url(#decimal-addition-arrow)" />
          </g>
        )}
        {showOnes && result.carryOnes === 1 && (
          <g data-testid="decimal-carry-ones" data-visible="true">
            <text x={DIGIT_COLUMNS.tens.x} y="289" textAnchor="middle" className="decimal-addition-carry">进 1</text>
            <path d={`M ${DIGIT_COLUMNS.ones.x - 18} 286 Q ${DIGIT_COLUMNS.ones.x - 4} 270 ${DIGIT_COLUMNS.tens.x + 16} 281`} fill="none" stroke="#f0c66f" strokeWidth="2" markerEnd="url(#decimal-addition-arrow)" />
          </g>
        )}

        <defs>
          <marker id="decimal-addition-arrow" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
            <path d="M 0 0 L 7 3.5 L 0 7 z" fill="#f0c66f" />
          </marker>
        </defs>
        <text x="52" y="319" className="primary-svg-label">和</text>
        <text x={DIGIT_COLUMNS.tens.x} y="319" textAnchor="middle" className={complete ? 'decimal-addition-digit decimal-addition-result' : 'decimal-addition-digit decimal-addition-pending'}>{complete ? (result.tens || '') : tensDigit}</text>
        <text x={DIGIT_COLUMNS.ones.x} y="319" textAnchor="middle" className={complete ? 'decimal-addition-digit decimal-addition-result' : 'decimal-addition-digit decimal-addition-pending'}>{showOnes ? result.ones : '□'}</text>
        <text x={DIGIT_COLUMNS.tenths.x - 75} y="319" textAnchor="middle" className="decimal-addition-point">.</text>
        <text x={DIGIT_COLUMNS.tenths.x} y="319" textAnchor="middle" className={complete ? 'decimal-addition-digit decimal-addition-result' : 'decimal-addition-digit decimal-addition-pending'}>{showTenths ? result.tenths : '□'}</text>
        <text x={DIGIT_COLUMNS.hundredths.x} y="319" textAnchor="middle" className={complete ? 'decimal-addition-digit decimal-addition-result' : 'decimal-addition-digit decimal-addition-pending'}>{showHundredths ? result.hundredths : '□'}</text>
        <text x="380" y="368" textAnchor="middle" className="primary-svg-small">{showHundredths ? hundredthsExplanation : '先计算百分位'}；{showTenths ? tenthsExplanation : '再计算十分位'}；{showOnes ? onesExplanation : '然后计算个位'}</text>
        <text x="380" y="398" textAnchor="middle" className="primary-svg-caption">{precisionMode === 1 ? '演示范围：A 为 1.0–9.9，B 为 1.00–9.99，和为 2.00–19.89' : precisionMode === 2 ? '演示范围：A 为 1.00–9.99，B 为 1.0–9.9，和为 2.00–19.89' : precisionMode === 3 ? '演示范围：A、B 均为 1.0–9.9，百分位补 0，和为 2.00–19.80' : '演示范围：两个加数均为 1.00–9.99（精确到百分位），和为 2.00–19.98'}</text>
      </svg>
      <div className="primary-animation-readout">
        <span>按位值列式<strong>{addendA} + {addendB}</strong></span>
        <span>当前步骤<strong>{stage}</strong></span>
        <span>完整的和<strong>{sum}</strong></span>
      </div>
      <p className="primary-animation-note">{precisionMode === 1 ? '混合模式：加数 A 只到十分位，百分位缺位时补 0（例如 6.6 = 6.60）；加数 B 到百分位，按列相加，和保留两位小数。' : precisionMode === 2 ? '混合模式：加数 A 到百分位；加数 B 只到十分位，百分位缺位时补 0（例如 5.5 = 5.50）；按列相加，和保留两位小数。' : precisionMode === 3 ? '双十分位模式：加数 A、B 都只到十分位，百分位缺位时分别补 0（例如 6.6 = 6.60、5.5 = 5.50）；按列相加，和保留两位小数。' : '把两个加数写成整数个百分之一并逐列相加，可避免十进制浮点误差；两位小数结果保留末尾零。'} 不演示减法、负数或千分位及更高精度。</p>
      <span className="sr-only" data-testid="decimal-addition-pending-result">逐步结果：{visibleResult}</span>
    </div>
  );
}
