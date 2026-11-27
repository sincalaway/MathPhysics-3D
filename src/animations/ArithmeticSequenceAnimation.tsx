import type { AnimationProps } from './types';
import { arithmeticSequence, arithmeticSequenceSum, arithmeticTerm } from '../lib/seniorMath';

const WIDTH = 720;
const HEIGHT = 320;
const LEFT = 42;
const RIGHT = 678;
const BASELINE = 245;
const MAX_BAR_HEIGHT = 154;
const SUBSCRIPTS = '₀₁₂₃₄₅₆₇₈₉';

function subscript(value: number): string {
  return String(value).split('').map((digit) => SUBSCRIPTS[Number(digit)]).join('');
}

function formatNumber(value: number): string {
  return Number.isInteger(value) ? String(value) : value.toFixed(2).replace(/0+$/, '').replace(/\.$/, '');
}

export default function ArithmeticSequenceAnimation({ params, progress }: AnimationProps) {
  const firstTerm = Math.round(params.firstTerm ?? 3);
  const difference = Math.round(params.difference ?? 2);
  const count = Math.max(1, Math.round(params.termCount ?? 6));
  const terms = arithmeticSequence(firstTerm, difference, count);
  const lastTerm = arithmeticTerm(firstTerm, difference, count);
  const sum = arithmeticSequenceSum(firstTerm, lastTerm, count);
  const activeIndex = Math.min(count - 1, Math.floor(Math.max(0, Math.min(1, progress)) * count));
  const slotWidth = (RIGHT - LEFT) / count;
  const barWidth = Math.min(38, slotWidth * 0.58);
  const largestTerm = Math.max(...terms, 1);

  return (
    <div className="senior-animation-stage" role="region" aria-label="等差数列柱状图，可横向滚动查看；聚焦后使用左右方向键" tabIndex={0}>
      <svg className="senior-svg" viewBox={`0 0 ${WIDTH} ${HEIGHT}`} role="img" aria-label={`${count} 项等差数列，首项 ${firstTerm}，公差 ${difference}，第 ${activeIndex + 1} 项为 ${terms[activeIndex]}，前 ${count} 项和为 ${sum}`}>
        <text x="28" y="27" className="senior-svg-kicker">每前进一步，数值增加同一个公差 d</text>
        {terms.map((term, index) => {
          const height = MAX_BAR_HEIGHT * term / largestTerm;
          const x = LEFT + slotWidth * index + (slotWidth - barWidth) / 2;
          const y = BASELINE - height;
          const pairIndex = Math.min(index, count - index - 1);
          const isMiddle = count % 2 === 1 && index === Math.floor(count / 2);
          const pairClass = isMiddle ? 'senior-sequence-bar--middle' : pairIndex % 2 === 0 ? 'senior-sequence-bar--pair-a' : 'senior-sequence-bar--pair-b';
          return (
            <g key={index}>
              <text x={x + barWidth / 2} y={y - 8} textAnchor="middle" className="senior-sequence-value">{formatNumber(term)}</text>
              <rect x={x} y={y} width={barWidth} height={height} rx="4" className={`senior-sequence-bar ${pairClass}${index === activeIndex ? ' is-current' : ''}`} />
              <text x={x + barWidth / 2} y={BASELINE + 19} textAnchor="middle" className="senior-svg-tick">a{subscript(index + 1)}</text>
              <text x={x + barWidth / 2} y={BASELINE + 35} textAnchor="middle" className="senior-svg-small">第 {index + 1} 项</text>
            </g>
          );
        })}
        <line x1={LEFT - 6} y1={BASELINE} x2={RIGHT + 4} y2={BASELINE} className="senior-axis" />
        <text x="28" y="307" className="senior-svg-caption">同色柱表示首末对称项；项数为奇数时，中间项单独配对</text>
      </svg>
      <div className="senior-animation-readout senior-sequence-readout" aria-live="polite">
        <span>当前项<strong>a{subscript(activeIndex + 1)} = {firstTerm} + ({activeIndex + 1} − 1) × {difference} = {terms[activeIndex]}</strong></span>
        <span>首末项<strong>a₁ + a{subscript(count)} = {firstTerm} + {lastTerm} = {firstTerm + lastTerm}</strong></span>
        <span>前 n 项和<strong>S{subscript(count)} = {count} × ({firstTerm} + {lastTerm}) ÷ 2 = {formatNumber(sum)}</strong></span>
      </div>
      <p className="senior-animation-note">进度逐项定位当前项；参数同时更新全部数列项、通项和总和。正序与倒序相加后，每对对应项的和都相同。</p>
    </div>
  );
}
