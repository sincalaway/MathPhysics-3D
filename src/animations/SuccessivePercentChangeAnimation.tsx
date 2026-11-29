import {
  calculateSuccessivePercentChange,
  formatSuccessiveQuantity,
  formatSuccessiveRate,
  formatSuccessiveSignedQuantity,
} from '../lib/successivePercentChange';
import type { AnimationProps } from './types';

const steppedParam = (value: number | undefined, fallback: number, min: number, max: number) => {
  const candidate = Number.isFinite(value) ? Math.round((value as number) / 10) * 10 : fallback;
  return Math.max(min, Math.min(max, candidate));
};
const clamp = (value: number) => Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));

const describeRate = (rate: number) =>
  rate === 0 ? '不变 0%' : `${rate > 0 ? '增加' : '减少'} ${Math.abs(rate)}%`;

const describeOverall = (direction: '增加' | '减少' | '不变', rate: number) =>
  direction === '不变' ? '总体不变 0%' : `总体${direction} ${formatSuccessiveRate(Math.abs(rate))}`;

export default function SuccessivePercentChangeAnimation({ params, progress }: AnimationProps) {
  const original = steppedParam(params.original, 100, 20, 100);
  const firstRate = steppedParam(params.firstRate, 20, -90, 100);
  const secondRate = steppedParam(params.secondRate, -20, -100, 100);
  const result = calculateSuccessivePercentChange(original, firstRate, secondRate);
  const p = clamp(progress);
  const firstVisible = p >= 0.25;
  const secondVisible = p >= 0.75;
  const finalVisible = p >= 1;
  const firstReveal = clamp((p - 0.15) / 0.35);
  const secondReveal = clamp((p - 0.55) / 0.35);
  const maxValue = Math.max(result.original, result.afterFirst, result.final, 1);
  const scale = 284 / maxValue;
  const firstBarWidth = result.afterFirst * scale * (firstVisible ? firstReveal : 0);
  const finalBarWidth = result.final * scale * (secondVisible ? secondReveal : 0);
  const stage = p < 0.25
    ? `第一步：原量 ${formatSuccessiveQuantity(result.original)} 元`
    : p < 0.5
      ? `第二步：第一次 ${describeRate(firstRate)}`
      : p < 0.75
        ? `中间值：第一次后为 ${formatSuccessiveQuantity(result.afterFirst)} 元`
        : p < 1
          ? `第四步：第二次 ${describeRate(secondRate)}`
          : `完成：${describeOverall(result.totalDirection, result.totalRate)}`;
  const accessible = `连续两次百分比变化，单位元；原量 ${formatSuccessiveQuantity(result.original)}；${firstVisible ? `第一次${describeRate(firstRate)}，第一次后 ${formatSuccessiveQuantity(result.afterFirst)}；` : ''}${secondVisible ? `第二次${describeRate(secondRate)}，最终 ${formatSuccessiveQuantity(result.final)}；` : ''}${finalVisible ? `${describeOverall(result.totalDirection, result.totalRate)}；` : ''}当前步骤：${stage}`;
  const rateText = (rate: number) => `${rate >= 0 ? '+' : ''}${rate}%`;

  return <div className="primary-animation-stage">
    <svg className="primary-svg successive-percent-change-svg" viewBox="0 0 360 350" role="img" aria-label={accessible}>
      <text x="15" y="25" className="percent-change-heading" data-testid="successive-percent-change-stage">{stage}</text>
      <text x="15" y="55" className="percent-change-label">原量（同一数量刻度）</text>
      <text x="345" y="55" textAnchor="end" className="percent-change-value">{formatSuccessiveQuantity(result.original)} 元</text>
      <rect x="15" y="65" width="284" height="28" rx="5" fill="rgba(255,255,255,.06)" stroke="rgba(255,255,255,.24)" />
      <rect data-testid="successive-original-fill" x="15" y="65" width={result.original * scale} height="28" rx="5" fill="#70d8c0" />
      <text x="15" y="124" className="percent-change-label">第一次后（基准变为此值）</text>
      {firstVisible && <text x="345" y="124" textAnchor="end" className="percent-change-value">{formatSuccessiveQuantity(result.afterFirst)} 元</text>}
      <rect x="15" y="134" width="284" height="28" rx="5" fill="rgba(255,255,255,.06)" stroke="rgba(255,255,255,.24)" />
      <rect data-testid="successive-after-first-fill" x="15" y="134" width={firstBarWidth} height="28" rx="5" fill="#8ec5ff" />
      <text x="15" y="193" className="percent-change-label">第二次后最终值</text>
      {secondVisible && <text x="345" y="193" textAnchor="end" className="percent-change-value">{formatSuccessiveQuantity(result.final)} 元</text>}
      <rect x="15" y="203" width="284" height="28" rx="5" fill="rgba(255,255,255,.06)" stroke="rgba(255,255,255,.24)" />
      <rect data-testid="successive-final-fill" x="15" y="203" width={finalBarWidth} height="28" rx="5" fill="#c99cf4" />
      <text x="15" y="266" className="percent-change-value" data-testid="successive-percent-change-formula">{p < 0.25 ? '等待第一次变化' : p < 0.75 ? `${formatSuccessiveQuantity(result.original)} × (1 ${firstRate >= 0 ? '+' : '−'} ${Math.abs(firstRate)}%)` : `${formatSuccessiveQuantity(result.afterFirst)} × (1 ${secondRate >= 0 ? '+' : '−'} ${Math.abs(secondRate)}%)`}</text>
      <text x="15" y="298" className="percent-change-value">{finalVisible ? `总体变化：${formatSuccessiveQuantity(result.final)} − ${formatSuccessiveQuantity(result.original)} = ${formatSuccessiveSignedQuantity(result.totalChange)} 元，${formatSuccessiveRate(result.totalRate)}` : `第一次 ${rateText(firstRate)}；第二次 ${rateText(secondRate)}`}</text>
      <text x="15" y="330" className="percent-change-caption">两次各自以当时的基准计算；三条柱使用同一数量刻度。</text>
    </svg>
    <div className="primary-animation-readout" data-testid="successive-percent-change-readout">
      <span>原量<strong>{formatSuccessiveQuantity(result.original)} 元</strong></span>
      <span>第一次后<strong>{firstVisible ? `${formatSuccessiveQuantity(result.afterFirst)} 元` : '待计算'}</strong></span>
      <span>最终<strong>{secondVisible ? `${formatSuccessiveQuantity(result.final)} 元` : '待计算'}</strong></span>
      <span>总体变化<strong>{finalVisible ? formatSuccessiveRate(result.totalRate) : '待计算'}</strong></span>
    </div>
    <p className="primary-animation-note">正数表示增加，负数表示减少；第二次百分比始终以第一次后的数额为基准。舍入至多保留两位小数，必要时标“≈”。</p>
    <span className="sr-only" data-testid="successive-percent-change-progress">当前步骤：{stage}</span>
  </div>;
}
