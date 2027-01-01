import { calculateDecimalIntegerMultiplicationThousandths } from '../lib/decimalIntegerMultiplicationThousandths';
import type { AnimationProps } from './types';

const COLUMNS = {
  tens: { x: 265, label: '十位', unit: '10' },
  ones: { x: 355, label: '个位', unit: '1' },
  tenths: { x: 460, label: '十分位', unit: '0.1' },
  hundredths: { x: 565, label: '百分位', unit: '0.01' },
  thousandths: { x: 670, label: '千分位', unit: '0.001' },
} as const;

function clamp01(value: number): number {
  return Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));
}

export default function DecimalIntegerMultiplicationThousandthsAnimation({ params, progress }: AnimationProps) {
  const result = calculateDecimalIntegerMultiplicationThousandths(params);
  const currentProgress = clamp01(progress);
  const showThousandths = currentProgress >= 0.32;
  const showHundredths = currentProgress >= 0.48;
  const showTenths = currentProgress >= 0.64;
  const showOnes = currentProgress >= 0.80;
  const showTens = currentProgress >= 0.92;
  const complete = currentProgress >= 0.98;
  const activeColumn = currentProgress < 0.32
    ? ''
    : currentProgress < 0.48
      ? 'thousandths'
      : currentProgress < 0.64
        ? 'hundredths'
        : currentProgress < 0.80
          ? 'tenths'
          : currentProgress < 0.92
            ? 'ones'
            : 'tens';
  const stage = currentProgress < 0.16
    ? '第一步：把 x 写成整数个千分之一，M=1000x'
    : currentProgress < 0.32
      ? `第二步：按整数乘法从千分位开始，计算 ${result.multiplicandThousandths}×${result.multiplier}`
      : currentProgress < 0.48
        ? `第三步：千分位 ${result.thousandths}×${result.multiplier}=${result.thousandthsColumnProduct}，写 ${result.thousandthsDigit}${result.carryToHundredths ? `，向左进 ${result.carryToHundredths}` : '，不进位'}`
        : currentProgress < 0.64
          ? `第四步：百分位 ${result.hundredths}×${result.multiplier}+${result.carryToHundredths}=${result.hundredthsColumnProduct}，写 ${result.hundredthsDigit}${result.carryToTenths ? `，向左进 ${result.carryToTenths}` : '，不进位'}`
        : currentProgress < 0.80
            ? `第五步：十分位 ${result.tenths}×${result.multiplier}+${result.carryToTenths}=${result.tenthsColumnProduct}，写 ${result.tenthsDigit}${result.carryToOnes ? `，向左进 ${result.carryToOnes}` : '，不进位'}`
            : currentProgress < 0.92
              ? `第六步：个位 ${result.wholePart}×${result.multiplier}+${result.carryToOnes}=${result.onesColumnProduct}，写 ${result.onesDigit}${result.carryToTens ? `，向十位进 ${result.carryToTens}` : '，不进位'}`
              : complete
                ? `结果：${result.multiplicandText}×${result.multiplier}=${result.productText}`
                : `第七步：${result.productThousandths} 个千分之一按位值放回小数点`;
  const visibleTens = showTens ? (result.tensDigit || '') : (result.tensDigit > 0 ? '□' : '');
  const visibleResult = `${visibleTens}${showOnes ? result.onesDigit : '□'}.${showTenths ? result.tenthsDigit : '□'}${showHundredths ? result.hundredthsDigit : '□'}${showThousandths ? result.thousandthsDigit : '□'}`;
  const shownCarry = {
    tens: showOnes && result.carryToTens > 0,
    ones: showTenths && result.carryToOnes > 0,
    tenths: showHundredths && result.carryToTenths > 0,
    hundredths: showThousandths && result.carryToHundredths > 0,
  };
  const carries = [
    result.carryToHundredths ? `千分位向百分位进 ${result.carryToHundredths}` : '千分位不进位',
    result.carryToTenths ? `百分位向十分位进 ${result.carryToTenths}` : '百分位不进位',
    result.carryToOnes ? `十分位向个位进 ${result.carryToOnes}` : '十分位不进位',
    result.carryToTens ? `个位向十位进 ${result.carryToTens}` : '个位不进位',
  ].join('；');
  const calculation = currentProgress < 0.16
    ? `${result.multiplicandText} = ${result.multiplicandThousandths}/1000`
    : currentProgress < 0.32
      ? `整数乘法：${result.multiplicandThousandths} × ${result.multiplier}`
      : currentProgress < 0.48
        ? `${result.thousandths}×${result.multiplier}=${result.thousandthsColumnProduct}；千分位写 ${result.thousandthsDigit}`
        : currentProgress < 0.64
          ? `${result.hundredths}×${result.multiplier}+${result.carryToHundredths}=${result.hundredthsColumnProduct}；百分位写 ${result.hundredthsDigit}`
        : currentProgress < 0.80
            ? `${result.tenths}×${result.multiplier}+${result.carryToTenths}=${result.tenthsColumnProduct}；十分位写 ${result.tenthsDigit}`
            : currentProgress < 0.92
              ? `${result.wholePart}×${result.multiplier}+${result.carryToOnes}=${result.onesColumnProduct}；个位写 ${result.onesDigit}`
              : `${result.productThousandths}/1000 = ${result.productText}`;

  return (
    <div className="primary-animation-stage decimal-integer-multiplication-thousandths-stage">
      <svg
        className="primary-svg decimal-integer-multiplication-thousandths-svg"
        viewBox="0 0 760 420"
        role="img"
        aria-label={`千分位小数乘整数：${result.multiplicandText}×${result.multiplier}=${complete ? result.productText : visibleResult}；${stage}；${carries}。`}
      >
        <defs>
          <marker id="decimal-multiplication-thousandths-carry-arrow" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
            <path d="M 0 0 L 7 3.5 L 0 7 z" fill="#70d8c0" />
          </marker>
        </defs>
        <text x="32" y="30" className="primary-svg-kicker">千分位小数乘整数 · 按位乘后放回小数点</text>
        <text x="32" y="56" className="primary-svg-small">x=M/1000；M 按整数乘法逐列计算，答案固定保留三位小数</text>
        <text x="32" y="88" className="primary-svg-label" data-testid="decimal-integer-multiplication-thousandths-stage">{stage}</text>
        {(Object.entries(COLUMNS) as [keyof typeof COLUMNS, (typeof COLUMNS)[keyof typeof COLUMNS]][]).map(([key, column]) => (
          <g key={key} data-testid={`decimal-integer-multiplication-thousandths-column-${key}`} data-active={activeColumn === key ? 'true' : 'false'}>
            <rect x={column.x - 41} y="107" width="82" height="224" rx="8" fill={activeColumn === key ? 'rgba(112,216,192,.11)' : 'rgba(255,255,255,.025)'} stroke={activeColumn === key ? '#70d8c0' : 'rgba(210,225,240,.12)'} />
            <text x={column.x} y="130" textAnchor="middle" className="primary-svg-label">{column.label}</text>
            <text x={column.x} y="148" textAnchor="middle" className="primary-svg-caption">每格 {column.unit}</text>
          </g>
        ))}
        {shownCarry.hundredths && (
          <g data-testid="decimal-integer-multiplication-thousandths-carry-hundredths">
            <text x={COLUMNS.hundredths.x} y="176" textAnchor="middle" className="decimal-integer-multiplication-thousandths-carry">进 {result.carryToHundredths}</text>
            <path d={`M ${COLUMNS.thousandths.x - 22} 180 Q 615 162 ${COLUMNS.hundredths.x + 20} 180`} fill="none" stroke="#70d8c0" strokeWidth="2" markerEnd="url(#decimal-multiplication-thousandths-carry-arrow)" />
          </g>
        )}
        {shownCarry.tenths && (
          <g data-testid="decimal-integer-multiplication-thousandths-carry-tenths">
            <text x={COLUMNS.tenths.x} y="176" textAnchor="middle" className="decimal-integer-multiplication-thousandths-carry">进 {result.carryToTenths}</text>
            <path d={`M ${COLUMNS.hundredths.x - 22} 180 Q 510 162 ${COLUMNS.tenths.x + 20} 180`} fill="none" stroke="#70d8c0" strokeWidth="2" markerEnd="url(#decimal-multiplication-thousandths-carry-arrow)" />
          </g>
        )}
        {shownCarry.ones && (
          <g data-testid="decimal-integer-multiplication-thousandths-carry-ones">
            <text x={COLUMNS.ones.x} y="176" textAnchor="middle" className="decimal-integer-multiplication-thousandths-carry">进 {result.carryToOnes}</text>
            <path d={`M ${COLUMNS.tenths.x - 22} 180 Q 405 162 ${COLUMNS.ones.x + 20} 180`} fill="none" stroke="#70d8c0" strokeWidth="2" markerEnd="url(#decimal-multiplication-thousandths-carry-arrow)" />
          </g>
        )}
        {shownCarry.tens && (
          <g data-testid="decimal-integer-multiplication-thousandths-carry-tens">
            <text x={COLUMNS.tens.x} y="176" textAnchor="middle" className="decimal-integer-multiplication-thousandths-carry">进 {result.carryToTens}</text>
            <path d={`M ${COLUMNS.ones.x - 22} 180 Q 300 162 ${COLUMNS.tens.x + 20} 180`} fill="none" stroke="#70d8c0" strokeWidth="2" markerEnd="url(#decimal-multiplication-thousandths-carry-arrow)" />
          </g>
        )}
        <text x="66" y="218" className="primary-svg-label">因数 x</text>
        <text x={COLUMNS.ones.x} y="218" textAnchor="middle" className="decimal-subtraction-digit">{result.wholePart}</text>
        <text x="408" y="218" textAnchor="middle" className="decimal-subtraction-point">.</text>
        <text x={COLUMNS.tenths.x} y="218" textAnchor="middle" className="decimal-subtraction-digit">{result.tenths}</text>
        <text x={COLUMNS.hundredths.x} y="218" textAnchor="middle" className="decimal-subtraction-digit">{result.hundredths}</text>
        <text x={COLUMNS.thousandths.x} y="218" textAnchor="middle" className="decimal-subtraction-digit">{result.thousandths}</text>
        <text x="66" y="259" className="primary-svg-label">乘数 n</text>
        <text x="156" y="259" className="primary-svg-label">× {result.multiplier}</text>
        <line x1="225" y1="275" x2="713" y2="275" className="decimal-subtraction-rule" />
        <text x="66" y="316" className="primary-svg-label">积 P</text>
        <text x={COLUMNS.tens.x} y="316" textAnchor="middle" className={complete || showTens ? 'decimal-subtraction-digit decimal-subtraction-result' : 'decimal-subtraction-digit decimal-subtraction-pending'} data-testid="decimal-integer-multiplication-thousandths-tens-result">{visibleTens}</text>
        <text x={COLUMNS.ones.x} y="316" textAnchor="middle" className={showOnes ? 'decimal-subtraction-digit decimal-subtraction-result' : 'decimal-subtraction-digit decimal-subtraction-pending'} data-testid="decimal-integer-multiplication-thousandths-ones-result">{showOnes ? result.onesDigit : '□'}</text>
        <text x="408" y="316" textAnchor="middle" className="decimal-subtraction-point">.</text>
        <text x={COLUMNS.tenths.x} y="316" textAnchor="middle" className={showTenths ? 'decimal-subtraction-digit decimal-subtraction-result' : 'decimal-subtraction-digit decimal-subtraction-pending'} data-testid="decimal-integer-multiplication-thousandths-tenths-result">{showTenths ? result.tenthsDigit : '□'}</text>
        <text x={COLUMNS.hundredths.x} y="316" textAnchor="middle" className={showHundredths ? 'decimal-subtraction-digit decimal-subtraction-result' : 'decimal-subtraction-digit decimal-subtraction-pending'} data-testid="decimal-integer-multiplication-thousandths-hundredths-result">{showHundredths ? result.hundredthsDigit : '□'}</text>
        <text x={COLUMNS.thousandths.x} y="316" textAnchor="middle" className={showThousandths ? 'decimal-subtraction-digit decimal-subtraction-result' : 'decimal-subtraction-digit decimal-subtraction-pending'} data-testid="decimal-integer-multiplication-thousandths-thousandths-result">{showThousandths ? result.thousandthsDigit : '□'}</text>
        <text x="380" y="353" textAnchor="middle" className="primary-svg-small" data-testid="decimal-integer-multiplication-thousandths-calculation">{calculation}</text>
        <text x="380" y="381" textAnchor="middle" className="primary-svg-caption">输入 1.000–9.999，乘数 0–9；最大积 89.991</text>
      </svg>
      <div className="primary-animation-readout decimal-integer-multiplication-thousandths-readout" data-testid="decimal-integer-multiplication-thousandths-readout" aria-live="polite">
        <span>小数因数<strong>{result.multiplicandText}</strong></span>
        <span>整数乘数<strong>{result.multiplier}</strong></span>
        <span>千分之一总数<strong>{result.productThousandths}</strong></span>
        <span>积（固定三位）<strong data-testid="decimal-integer-multiplication-thousandths-result">{complete ? result.productText : visibleResult}</strong></span>
      </div>
      <p className="primary-animation-note">把 x 看成 M 个千分之一，先计算整数乘法 nM，再用 1000 个千分之一组成 1 个整体；小数点固定放在末三位之前。负数输入和非整数乘数不在本演示范围。</p>
      <span className="sr-only" data-testid="decimal-integer-multiplication-thousandths-progress">当前步骤：{stage}；{result.multiplicandText}×{result.multiplier}={result.productText}；共 {result.productThousandths} 个千分之一。</span>
    </div>
  );
}
