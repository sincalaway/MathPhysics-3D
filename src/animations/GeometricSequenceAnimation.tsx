import type { AnimationProps } from './types';
import { boundedGeometricSequence } from '../lib/geometricSequence';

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
  return Number.isInteger(value) ? String(value) : value.toFixed(3).replace(/0+$/, '').replace(/\.$/, '');
}
function boundedValue(value: number | undefined, fallback: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return fallback;
  return Math.min(max, Math.max(min, value as number));
}

export default function GeometricSequenceAnimation({ params, progress }: AnimationProps) {
  const firstTerm = boundedValue(params.firstTerm, 3, 1, 8);
  const ratio = boundedValue(params.ratio, 2, 0.5, 3);
  const count = Math.round(boundedValue(params.termCount, 6, 1, 8));
  const terms = boundedGeometricSequence(firstTerm, ratio, count);
  const activeIndex = Math.min(count - 1, Math.floor(Math.max(0, Math.min(1, progress)) * count));
  const slotWidth = (RIGHT - LEFT) / count;
  const barWidth = Math.min(38, slotWidth * 0.58);
  const largestTerm = Math.max(...terms, 1);
  const trend = ratio > 1 ? '增长' : ratio < 1 ? '衰减' : '恒定';
  return (
    <div className="senior-animation-stage" role="region" aria-label="等比数列柱状图，可横向滚动查看；聚焦后使用左右方向键" tabIndex={0}>
      <svg className="senior-svg" viewBox={`0 0 ${WIDTH} ${HEIGHT}`} role="img" aria-label={`${count} 项等比数列，首项 ${formatNumber(firstTerm)}，公比 ${formatNumber(ratio)}，${trend}，第 ${activeIndex + 1} 项为 ${formatNumber(terms[activeIndex])}`}>
        <text x="28" y="27" className="senior-svg-kicker">每前进一步，都乘以同一个公比 r</text>
        {terms.map((term, index) => {
          const height = MAX_BAR_HEIGHT * term / largestTerm;
          const x = LEFT + slotWidth * index + (slotWidth - barWidth) / 2;
          const y = BASELINE - height;
          return (
            <g key={index}>
              <text x={x + barWidth / 2} y={y - 8} textAnchor="middle" className="senior-sequence-value">{formatNumber(term)}</text>
              <rect x={x} y={y} width={barWidth} height={height} rx="4" className={`senior-sequence-bar senior-sequence-bar--pair-${index % 2 === 0 ? 'a' : 'b'}${index === activeIndex ? ' is-current' : ''}`} />
              <text x={x + barWidth / 2} y={BASELINE + 19} textAnchor="middle" className="senior-svg-tick">a{subscript(index + 1)}</text>
              <text x={x + barWidth / 2} y={BASELINE + 35} textAnchor="middle" className="senior-svg-small">第 {index + 1} 项</text>
            </g>
          );
        })}
        <line x1={LEFT - 6} y1={BASELINE} x2={RIGHT + 4} y2={BASELINE} className="senior-axis" />
        <text x="28" y="307" className="senior-svg-caption">图中显示第 1 至第 {count} 项，不代表数列在此处结束</text>
      </svg>
      <div className="senior-animation-readout senior-sequence-readout" aria-live="polite">
        <span>当前项<strong>a{subscript(activeIndex + 1)} = {formatNumber(firstTerm)} × {formatNumber(ratio)}^{activeIndex} = {formatNumber(terms[activeIndex])}</strong></span>
        <span>变化类型<strong>r = {formatNumber(ratio)}（{trend}）</strong></span>
        <span>窗口范围<strong>n = 1…{count}（正整数项号）</strong></span>
      </div>
      <p className="senior-animation-note">公比 r&gt;1 时逐项增长，0&lt;r&lt;1 时逐项衰减，r=1 时保持恒定。这里只展示有限项，不计算级数或无穷和。</p>
    </div>
  );
}
