import { calculateDecimalAdditionThousandths, formatDecimalAdditionThousandths } from '../lib/decimalAdditionThousandths';
import type { AnimationProps } from './types';

const DIGIT_COLUMNS = {
  tens: { x: 240, label: '十位', unit: '10' },
  ones: { x: 345, label: '个位', unit: '1' },
  tenths: { x: 465, label: '十分位', unit: '0.1' },
  hundredths: { x: 575, label: '百分位', unit: '0.01' },
  thousandths: { x: 685, label: '千分位', unit: '0.001' },
} as const;

function digit(value: number | undefined, fallback: number, minimum = 0): number {
  const candidate = Number.isFinite(value) ? value as number : fallback;
  return Math.max(minimum, Math.min(9, Math.round(candidate)));
}

export default function DecimalAdditionThousandthsAnimation({ params, progress }: AnimationProps) {
  const wholeA = digit(params.wholeA, 5, 1);
  const tenthsA = digit(params.tenthsA, 9);
  const hundredthsA = digit(params.hundredthsA, 9);
  const thousandthsA = digit(params.thousandthsA, 7);
  const wholeB = digit(params.wholeB, 2, 1);
  const tenthsB = digit(params.tenthsB, 0);
  const hundredthsB = digit(params.hundredthsB, 0);
  const thousandthsB = digit(params.thousandthsB, 6);
  const addendA = `${wholeA}.${tenthsA}${hundredthsA}${thousandthsA}`;
  const addendB = `${wholeB}.${tenthsB}${hundredthsB}${thousandthsB}`;
  const result = calculateDecimalAdditionThousandths({
    wholeA, tenthsA, hundredthsA, thousandthsA,
    wholeB, tenthsB, hundredthsB, thousandthsB,
  });
  const sum = formatDecimalAdditionThousandths(result.sumThousandths);
  const normalizedProgress = Number.isFinite(progress) ? Math.max(0, Math.min(1, progress)) : 0;
  const showThousandths = normalizedProgress >= 0.32;
  const showHundredths = normalizedProgress >= 0.48;
  const showTenths = normalizedProgress >= 0.64;
  const showOnes = normalizedProgress >= 0.80;
  const showTens = normalizedProgress >= 0.94;
  const complete = normalizedProgress >= 0.98;
  const activeColumn = normalizedProgress < 0.16
    ? ''
    : normalizedProgress < 0.48
      ? 'thousandths'
      : normalizedProgress < 0.64
        ? 'hundredths'
        : normalizedProgress < 0.80
          ? 'tenths'
          : normalizedProgress < 0.94
            ? 'ones'
            : 'tens';
  const stage = normalizedProgress < 0.16
    ? '第一步：小数点上下对齐，相同数位放在同一列'
    : normalizedProgress < 0.32
      ? '第二步：从千分位开始，像整数一样相加'
      : normalizedProgress < 0.48
        ? `第三步：千分位 ${thousandthsA}+${thousandthsB}=${result.thousandthsColumnSum}，写 ${result.thousandthsDigit}${result.carryToHundredths ? '，向百分位进 1' : '，不进位'}`
        : normalizedProgress < 0.64
          ? `第四步：百分位 ${hundredthsA}+${hundredthsB}+${result.carryToHundredths}=${result.hundredthsColumnSum}，写 ${result.hundredthsDigit}${result.carryToTenths ? '，向十分位进 1' : '，不进位'}`
          : normalizedProgress < 0.80
            ? `第五步：十分位 ${tenthsA}+${tenthsB}+${result.carryToTenths}=${result.tenthsColumnSum}，写 ${result.tenthsDigit}${result.carryToOnes ? '，向个位进 1' : '，不进位'}`
            : normalizedProgress < 0.94
              ? `第六步：个位 ${wholeA}+${wholeB}+${result.carryToOnes}=${result.onesColumnSum}，写 ${result.onesDigit}${result.carryToTens ? '，向十位进 1' : '，不进位'}`
              : complete
                ? `结果：${addendA} + ${addendB} = ${sum}`
                : result.carryToTens
                  ? '第七步：个位满十，向十位进 1，按位写出结果'
                  : '第七步：按位写出结果，并固定保留三位小数';
  const visibleResult = `${showTens ? result.tensDigit : '□'}${showOnes ? result.onesDigit : '□'}.${showTenths ? result.tenthsDigit : '□'}${showHundredths ? result.hundredthsDigit : '□'}${showThousandths ? result.thousandthsDigit : '□'}`;
  const carryDescription = [
    result.carryToHundredths ? '千分位向百分位进 1' : '千分位不进位',
    result.carryToTenths ? '百分位向十分位进 1' : '百分位不进位',
    result.carryToOnes ? '十分位向个位进 1' : '十分位不进位',
    result.carryToTens ? '个位向十位进 1' : '个位不进位',
  ].join('；');

  return (
    <div className="primary-animation-stage">
      <svg
        className="primary-svg decimal-addition-thousandths-svg"
        viewBox="0 0 780 430"
        role="img"
        aria-label={`千分位小数加法：${addendA} + ${addendB} = ${complete ? sum : visibleResult}；${stage}；${carryDescription}。`}
      >
        <text x="38" y="30" className="primary-svg-kicker">千分位小数加法 · 对齐数位逐列进位</text>
        <text x="38" y="56" className="primary-svg-small">把加数转成整数千分之一份数，从右向左按列相加</text>
        <text x="38" y="91" className="primary-svg-label">{stage}</text>
        {(Object.entries(DIGIT_COLUMNS) as [keyof typeof DIGIT_COLUMNS, (typeof DIGIT_COLUMNS)[keyof typeof DIGIT_COLUMNS]][]).map(([key, column]) => (
          <g key={key} data-testid={`decimal-addition-thousandths-column-${key}`} data-active={activeColumn === key ? 'true' : 'false'}>
            <rect x={column.x - 43} y="108" width="86" height="224" rx="8" fill={activeColumn === key ? 'rgba(112,216,192,.11)' : 'rgba(255,255,255,.025)'} stroke={activeColumn === key ? '#70d8c0' : 'rgba(210,225,240,.12)'} />
            <text x={column.x} y="130" textAnchor="middle" className="primary-svg-label">{column.label}</text>
            <text x={column.x} y="148" textAnchor="middle" className="primary-svg-caption">每格 {column.unit}</text>
          </g>
        ))}
        <defs>
          <marker id="decimal-thousandths-carry-arrow" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
            <path d="M 0 0 L 7 3.5 L 0 7 z" fill="#70d8c0" />
          </marker>
        </defs>
        {showThousandths && result.carryToHundredths > 0 && (
          <g data-testid="decimal-addition-thousandths-carry-hundredths" data-visible="true">
            <text x={DIGIT_COLUMNS.hundredths.x} y="170" textAnchor="middle" className="decimal-addition-thousandths-carry">+1</text>
            <path d={`M ${DIGIT_COLUMNS.thousandths.x - 18} 174 Q 630 158 ${DIGIT_COLUMNS.hundredths.x + 18} 174`} fill="none" stroke="#70d8c0" strokeWidth="2" markerEnd="url(#decimal-thousandths-carry-arrow)" />
          </g>
        )}
        {showHundredths && result.carryToTenths > 0 && (
          <g data-testid="decimal-addition-thousandths-carry-tenths" data-visible="true">
            <text x={DIGIT_COLUMNS.tenths.x} y="170" textAnchor="middle" className="decimal-addition-thousandths-carry">+1</text>
            <path d={`M ${DIGIT_COLUMNS.hundredths.x - 18} 174 Q 520 158 ${DIGIT_COLUMNS.tenths.x + 18} 174`} fill="none" stroke="#70d8c0" strokeWidth="2" markerEnd="url(#decimal-thousandths-carry-arrow)" />
          </g>
        )}
        {showTenths && result.carryToOnes > 0 && (
          <g data-testid="decimal-addition-thousandths-carry-ones" data-visible="true">
            <text x={DIGIT_COLUMNS.ones.x} y="170" textAnchor="middle" className="decimal-addition-thousandths-carry">+1</text>
            <path d={`M ${DIGIT_COLUMNS.tenths.x - 18} 174 Q 405 158 ${DIGIT_COLUMNS.ones.x + 18} 174`} fill="none" stroke="#70d8c0" strokeWidth="2" markerEnd="url(#decimal-thousandths-carry-arrow)" />
          </g>
        )}
        {showOnes && result.carryToTens > 0 && (
          <g data-testid="decimal-addition-thousandths-carry-tens" data-visible="true">
            <text x={DIGIT_COLUMNS.tens.x} y="170" textAnchor="middle" className="decimal-addition-thousandths-carry">+1</text>
            <path d={`M ${DIGIT_COLUMNS.ones.x - 18} 174 Q 290 158 ${DIGIT_COLUMNS.tens.x + 18} 174`} fill="none" stroke="#70d8c0" strokeWidth="2" markerEnd="url(#decimal-thousandths-carry-arrow)" />
          </g>
        )}
        <text x="82" y="212" className="primary-svg-label">加数 A</text>
        <text x="82" y="265" className="primary-svg-label">加数 B</text>
        <text x="178" y="265" textAnchor="middle" className="decimal-subtraction-operator">+</text>
        <text x={DIGIT_COLUMNS.tens.x} y="212" textAnchor="middle" className="decimal-subtraction-digit">{showTens && result.tensDigit ? result.tensDigit : ''}</text>
        <text x={DIGIT_COLUMNS.ones.x} y="212" textAnchor="middle" className="decimal-subtraction-digit">{wholeA}</text>
        <text x="405" y="212" textAnchor="middle" className="decimal-subtraction-point">.</text>
        <text x={DIGIT_COLUMNS.tenths.x} y="212" textAnchor="middle" className="decimal-subtraction-digit">{tenthsA}</text>
        <text x={DIGIT_COLUMNS.hundredths.x} y="212" textAnchor="middle" className="decimal-subtraction-digit">{hundredthsA}</text>
        <text x={DIGIT_COLUMNS.thousandths.x} y="212" textAnchor="middle" className="decimal-subtraction-digit">{thousandthsA}</text>
        <text x={DIGIT_COLUMNS.tens.x} y="265" textAnchor="middle" className="decimal-subtraction-digit">{showTens && result.tensDigit ? result.tensDigit : ''}</text>
        <text x={DIGIT_COLUMNS.ones.x} y="265" textAnchor="middle" className="decimal-subtraction-digit">{wholeB}</text>
        <text x="405" y="265" textAnchor="middle" className="decimal-subtraction-point">.</text>
        <text x={DIGIT_COLUMNS.tenths.x} y="265" textAnchor="middle" className="decimal-subtraction-digit">{tenthsB}</text>
        <text x={DIGIT_COLUMNS.hundredths.x} y="265" textAnchor="middle" className="decimal-subtraction-digit">{hundredthsB}</text>
        <text x={DIGIT_COLUMNS.thousandths.x} y="265" textAnchor="middle" className="decimal-subtraction-digit">{thousandthsB}</text>
        <line x1="205" y1="280" x2="727" y2="280" className="decimal-subtraction-rule" />
        <text x="82" y="326" className="primary-svg-label">和</text>
        <text x={DIGIT_COLUMNS.tens.x} y="326" textAnchor="middle" className={complete ? 'decimal-subtraction-digit decimal-subtraction-result' : 'decimal-subtraction-digit decimal-subtraction-pending'} data-testid="decimal-addition-thousandths-column-tens-result">{showTens ? result.tensDigit : '□'}</text>
        <text x={DIGIT_COLUMNS.ones.x} y="326" textAnchor="middle" className={showOnes ? 'decimal-subtraction-digit decimal-subtraction-result' : 'decimal-subtraction-digit decimal-subtraction-pending'} data-testid="decimal-addition-thousandths-column-ones-result">{showOnes ? result.onesDigit : '□'}</text>
        <text x="405" y="326" textAnchor="middle" className="decimal-subtraction-point">.</text>
        <text x={DIGIT_COLUMNS.tenths.x} y="326" textAnchor="middle" className={showTenths ? 'decimal-subtraction-digit decimal-subtraction-result' : 'decimal-subtraction-digit decimal-subtraction-pending'} data-testid="decimal-addition-thousandths-column-tenths-result">{showTenths ? result.tenthsDigit : '□'}</text>
        <text x={DIGIT_COLUMNS.hundredths.x} y="326" textAnchor="middle" className={showHundredths ? 'decimal-subtraction-digit decimal-subtraction-result' : 'decimal-subtraction-digit decimal-subtraction-pending'} data-testid="decimal-addition-thousandths-column-hundredths-result">{showHundredths ? result.hundredthsDigit : '□'}</text>
        <text x={DIGIT_COLUMNS.thousandths.x} y="326" textAnchor="middle" className={showThousandths ? 'decimal-subtraction-digit decimal-subtraction-result' : 'decimal-subtraction-digit decimal-subtraction-pending'} data-testid="decimal-addition-thousandths-column-thousandths-result">{showThousandths ? result.thousandthsDigit : '□'}</text>
        <text x="390" y="365" textAnchor="middle" className="primary-svg-small" data-testid="decimal-addition-thousandths-calculation">
          {showOnes ? `${wholeA}+${wholeB}+${result.carryToOnes}=${result.onesColumnSum}` : '整数列待计算'}；{showTenths ? `${tenthsA}+${tenthsB}+${result.carryToTenths}=${result.tenthsColumnSum}` : '十分位待计算'}；{showHundredths ? `${hundredthsA}+${hundredthsB}+${result.carryToHundredths}=${result.hundredthsColumnSum}` : '百分位待计算'}；{showThousandths ? `${thousandthsA}+${thousandthsB}=${result.thousandthsColumnSum}` : '先计算千分位'}
        </text>
        <text x="390" y="394" textAnchor="middle" className="primary-svg-caption">输入均为 1.000–9.999 固定三位小数；结果范围 2.000–19.998</text>
      </svg>
      <div className="primary-animation-readout">
        <span>原式 A+B<strong>{addendA} + {addendB}</strong></span>
        <span>当前步骤<strong data-testid="decimal-addition-thousandths-stage">{stage}</strong></span>
        <span>和（固定三位）<strong data-testid="decimal-addition-thousandths-readout-result">{complete ? sum : visibleResult}</strong></span>
      </div>
      <p className="primary-animation-note">按整数千分之一逐列相加：每列满 10 个当前单位，就向左侧高一位进 1；答案固定保留三位小数。</p>
      <span className="sr-only" data-testid="decimal-addition-thousandths-pending-result">逐步结果：{visibleResult}</span>
    </div>
  );
}
