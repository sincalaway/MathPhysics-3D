import { calculatePercent } from '../lib/percent';
import type { AnimationProps } from './types';

function integerParam(value: number | undefined, fallback: number, min: number, max: number): number {
  const candidate = Number.isFinite(value) ? Math.round(value as number) : fallback;
  return Math.max(min, Math.min(max, candidate));
}

function normalized(value: number): number {
  return Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));
}

export default function PercentMeaningAnimation({ params, progress }: AnimationProps) {
  const targetPercent = integerParam(params.targetPercent, 34, 0, 100);
  const currentCount = Math.floor(targetPercent * normalized(progress));
  const target = calculatePercent(targetPercent);
  const current = calculatePercent(currentCount);
  const currentProgress = normalized(progress);
  const stage = currentProgress < 0.25
    ? '第一步：一个整体平均分成 100 格'
    : currentProgress < 0.6
      ? `第二步：逐格填充 ${currentCount} 格`
      : currentProgress < 0.95
        ? '第三步：用分数和小数表示同一部分'
        : `完成：${current.percent} 表示整体 100 格中的 ${currentCount} 格`;
  const label = `百分数的意义：一个整体平均分成 100 格；目标 ${target.percent}，当前 ${current.percent}；当前 ${current.fraction}，即 ${current.decimal}；${stage}`;

  return (
    <div className="primary-animation-stage">
      <svg className="primary-svg percent-meaning-svg" viewBox="0 0 760 500" role="img" aria-label={label}>
        <text x="38" y="30" className="primary-svg-kicker">百分数的意义 · 10×10 百分格模型</text>
        <text x="38" y="57" className="primary-svg-small">把一个整体平均分成 100 格，填充其中几格，就表示这个整体的百分之几</text>
        <text x="38" y="91" className="primary-svg-label" data-testid="percent-stage">{stage}</text>
        <g transform="translate(38 112)" aria-label="100 个等大的百分格">
          {Array.from({ length: 100 }, (_, index) => {
            const row = Math.floor(index / 10);
            const column = index % 10;
            const filled = index < currentCount;
            return (
              <rect
                key={`percent-cell-${index}`}
                data-testid="percent-grid-cell"
                data-filled={filled}
                x={column * 42}
                y={row * 30}
                width="37"
                height="25"
                rx="3"
                fill={filled ? '#70d8c0' : 'rgba(255,255,255,.06)'}
                stroke={filled ? '#b9f2e5' : 'rgba(255,255,255,.28)'}
                strokeWidth="1.5"
              />
            );
          })}
        </g>
        <text x="38" y="433" className="primary-svg-small">当前：{currentCount}/100 = {current.decimal} = {current.percent}</text>
        <text x="38" y="460" className="primary-svg-small">目标：{target.count}/100 = {target.decimal} = {target.percent}</text>
        <text x="38" y="484" className="primary-svg-small">0 格是 0%，100 格是 100%；0.09 与 0.90 的数位位置不同</text>
      </svg>
      <div className="primary-animation-readout" data-testid="percent-readout" aria-live="polite">
        <span>当前数量<strong>{current.count} / 100 格</strong></span>
        <span>当前分数<strong>{current.fraction}</strong></span>
        <span>当前小数<strong>{current.decimal}</strong></span>
        <span>当前百分数<strong>{current.percent}</strong></span>
        <span>目标百分数<strong>{target.percent}</strong></span>
      </div>
      <p className="primary-animation-note">本模型只把一个整体固定画成 100 格，用来理解“每 100 份中的几份”；它是本动画的可视化范围，不是一般百分数定义的全部数学范围。进度条逐格填充，当前数量按目标的已完成进度取整。</p>
      <span className="sr-only" data-testid="percent-meaning-progress">当前步骤：{stage}；目标 {target.percent}；当前 {current.percent}；当前数量 {current.count}/100；当前分数 {current.fraction}；当前小数 {current.decimal}。</span>
    </div>
  );
}
