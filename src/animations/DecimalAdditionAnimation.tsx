import { calculateDecimalAddition, formatHundredths } from '../lib/decimalAddition';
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

export default function DecimalAdditionAnimation({ params, progress }: AnimationProps) {
  const tenthsA = digit(params.tenthsA, 6);
  const hundredthsA = digit(params.hundredthsA, 8);
  const tenthsB = digit(params.tenthsB, 5);
  const hundredthsB = digit(params.hundredthsB, 7);
  const result = calculateDecimalAddition({ tenthsA, hundredthsA, tenthsB, hundredthsB });
  const normalizedProgress = Math.max(0, Math.min(1, progress));
  const showHundredths = normalizedProgress >= 0.5;
  const showTenths = normalizedProgress >= 0.7;
  const showOnes = normalizedProgress >= 0.82;
  const complete = normalizedProgress >= 0.9;
  const addendA = `0.${tenthsA}${hundredthsA}`;
  const addendB = `0.${tenthsB}${hundredthsB}`;
  const sum = formatHundredths(result.totalHundredths);
  const stage = normalizedProgress < 0.25
    ? '第一步：把小数点上下对齐'
    : normalizedProgress < 0.5
      ? `第二步：百分位 ${hundredthsA} + ${hundredthsB} = ${result.hundredthsColumnSum}`
      : normalizedProgress < 0.7
        ? `第三步：十分位 ${tenthsA} + ${tenthsB}${result.carryHundredths ? ' + 1 个进位' : ''} = ${result.tenthsColumnSum}`
        : normalizedProgress < 0.82
          ? result.ones ? '第四步：10 个十分之一合成 1 个整体' : '第四步：检查十分位是否需要向个位进位'
          : normalizedProgress < 0.9
            ? '第五步：按位值写出和'
            : `结果：${addendA} + ${addendB} = ${sum}`;
  const hundredthsExplanation = result.carryHundredths
    ? `写下 ${result.hundredths} 个百分之一，向十分位进 1`
    : `写下 ${result.hundredths} 个百分之一，不向十分位进位`;
  const tenthsExplanation = result.ones
    ? `十分位合计 ${result.tenthsColumnSum}，写下 ${result.tenths}，向个位进 1`
    : `十分位合计 ${result.tenthsColumnSum}，写下 ${result.tenths} 个十分之一`;
  const visibleResult = `${showOnes ? result.ones : '□'}.${showTenths ? result.tenths : '□'}${showHundredths ? result.hundredths : '□'}`;
  const activeColumn = normalizedProgress < 0.5 ? 'hundredths' : normalizedProgress < 0.7 ? 'tenths' : normalizedProgress < 0.9 ? 'ones' : '';

  return (
    <div className="primary-animation-stage">
      <svg
        className="primary-svg decimal-addition-svg"
        viewBox="0 0 760 410"
        role="img"
        aria-label={`小数加法，按数位对齐：${addendA} + ${addendB} = ${sum}；${stage}；百分位${result.carryHundredths ? '向十分位进一' : '不进位'}，十分位${result.ones ? '向个位进一' : '不进位'}`}
      >
        <text x="38" y="30" className="primary-svg-kicker">小数加法 · 按数位逐列相加</text>
        <text x="38" y="56" className="primary-svg-small">对齐小数点，让相同数位相加；每 10 个低一位单位可合成 1 个高一位单位</text>
        <text x="38" y="91" className="primary-svg-label">{stage}</text>

        {(Object.entries(DIGIT_COLUMNS) as [keyof typeof DIGIT_COLUMNS, (typeof DIGIT_COLUMNS)[keyof typeof DIGIT_COLUMNS]][]).map(([key, column]) => (
          <g key={key} data-testid={`decimal-column-${key}`} data-active={activeColumn === key ? 'true' : 'false'}>
            <rect x={column.x - 44} y="108" width="88" height="224" rx="8" fill={activeColumn === key ? 'rgba(112,216,192,.11)' : 'rgba(255,255,255,.025)'} stroke={activeColumn === key ? '#70d8c0' : 'rgba(210,225,240,.12)'} />
            <text x={column.x} y="130" textAnchor="middle" className="primary-svg-label">{column.label}</text>
            <text x={column.x} y="148" textAnchor="middle" className="primary-svg-caption">每格 {column.unit}</text>
          </g>
        ))}

        <text x="87" y="193" className="primary-svg-label">加数 A</text>
        <text x="87" y="248" className="primary-svg-label">加数 B</text>
        <text x="162" y="248" textAnchor="middle" className="decimal-addition-operator">+</text>
        <text x={DIGIT_COLUMNS.ones.x} y="193" textAnchor="middle" className="decimal-addition-digit">0</text>
        <text x={DIGIT_COLUMNS.tenths.x} y="193" textAnchor="middle" className="decimal-addition-digit">{tenthsA}</text>
        <text x="335" y="193" textAnchor="middle" className="decimal-addition-point">.</text>
        <text x={DIGIT_COLUMNS.hundredths.x} y="193" textAnchor="middle" className="decimal-addition-digit">{hundredthsA}</text>
        <text x={DIGIT_COLUMNS.ones.x} y="248" textAnchor="middle" className="decimal-addition-digit">0</text>
        <text x={DIGIT_COLUMNS.tenths.x} y="248" textAnchor="middle" className="decimal-addition-digit">{tenthsB}</text>
        <text x="335" y="248" textAnchor="middle" className="decimal-addition-point">.</text>
        <text x={DIGIT_COLUMNS.hundredths.x} y="248" textAnchor="middle" className="decimal-addition-digit">{hundredthsB}</text>
        <line x1="210" y1="265" x2="590" y2="265" className="decimal-addition-rule" />

        {showHundredths && result.carryHundredths === 1 && (
          <g data-testid="decimal-carry-hundredths" data-visible="true">
            <text x={DIGIT_COLUMNS.tenths.x} y="289" textAnchor="middle" className="decimal-addition-carry">进 1</text>
            <path d={`M ${DIGIT_COLUMNS.hundredths.x - 18} 286 Q ${DIGIT_COLUMNS.hundredths.x - 4} 270 ${DIGIT_COLUMNS.tenths.x + 16} 281`} fill="none" stroke="#f0c66f" strokeWidth="2" markerEnd="url(#decimal-addition-arrow)" />
          </g>
        )}
        {showOnes && result.ones === 1 && (
          <g data-testid="decimal-carry-tenths" data-visible="true">
            <text x={DIGIT_COLUMNS.ones.x} y="289" textAnchor="middle" className="decimal-addition-carry">进 1</text>
            <path d={`M ${DIGIT_COLUMNS.tenths.x - 18} 286 Q ${DIGIT_COLUMNS.tenths.x - 2} 270 ${DIGIT_COLUMNS.ones.x + 17} 281`} fill="none" stroke="#f0c66f" strokeWidth="2" markerEnd="url(#decimal-addition-arrow)" />
          </g>
        )}

        <defs>
          <marker id="decimal-addition-arrow" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
            <path d="M 0 0 L 7 3.5 L 0 7 z" fill="#f0c66f" />
          </marker>
        </defs>
        <text x="87" y="319" className="primary-svg-label">和</text>
        <text x={DIGIT_COLUMNS.ones.x} y="319" textAnchor="middle" className={complete ? 'decimal-addition-digit decimal-addition-result' : 'decimal-addition-digit decimal-addition-pending'}>{complete ? result.ones : showOnes ? result.ones : '□'}</text>
        <text x="335" y="319" textAnchor="middle" className="decimal-addition-point">.</text>
        <text x={DIGIT_COLUMNS.tenths.x} y="319" textAnchor="middle" className={complete ? 'decimal-addition-digit decimal-addition-result' : 'decimal-addition-digit decimal-addition-pending'}>{showTenths ? result.tenths : '□'}</text>
        <text x={DIGIT_COLUMNS.hundredths.x} y="319" textAnchor="middle" className={complete ? 'decimal-addition-digit decimal-addition-result' : 'decimal-addition-digit decimal-addition-pending'}>{showHundredths ? result.hundredths : '□'}</text>
        <text x="380" y="368" textAnchor="middle" className="primary-svg-small">{showHundredths ? hundredthsExplanation : '先计算百分位'}；{showTenths ? tenthsExplanation : '再从十分位继续计算'}</text>
        <text x="380" y="394" textAnchor="middle" className="primary-svg-caption">本模型只演示两个 0.00–0.99 加数的加法，和的范围为 0.00–1.98</text>
      </svg>
      <div className="primary-animation-readout">
        <span>按位值列式<strong>{addendA} + {addendB}</strong></span>
        <span>当前步骤<strong>{stage}</strong></span>
        <span>完整的和<strong>{sum}</strong></span>
      </div>
      <p className="primary-animation-note">结果始终由整数百分之一相加得到；框中的逐位过程用于说明进位，不代表小数只能取这组位数。小数减法、不同位数的通用计算和更多小数位不在本动画范围内。</p>
      <span className="sr-only" data-testid="decimal-addition-pending-result">逐步结果：{visibleResult}</span>
    </div>
  );
}
