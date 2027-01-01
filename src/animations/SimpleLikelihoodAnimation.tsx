import { classifySimpleLikelihood } from '../lib/simpleLikelihood';
import type { AnimationProps } from './types';

function clamp01(value: number): number {
  return Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));
}

export default function SimpleLikelihoodAnimation({ params, progress }: AnimationProps) {
  const result = classifySimpleLikelihood(params.event);
  const currentProgress = clamp01(progress);
  const stage = currentProgress < 0.22
    ? '第 1 步：看清转盘上的四种颜色'
    : currentProgress < 0.55
      ? '第 2 步：把题目事件和转盘逐格对照'
      : currentProgress < 0.86
        ? '第 3 步：判断有没有可能发生'
        : '第 4 步：说清是可能、必然还是不可能';
  const colors = result.colors;
  const chartLabel = `四格颜色转盘，固定分为红色、蓝色、黄色、绿色四格。当前事件：${result.eventLabel}。判断：${result.classification}。${result.explanation}`;
  return (
    <div className="primary-animation-stage simple-likelihood-stage">
      <p className="simple-likelihood-step" data-testid="simple-likelihood-stage">{stage}</p>
      <svg className="primary-svg simple-likelihood-svg" viewBox="0 0 560 350" role="img" aria-label={chartLabel}>
        <text x="24" y="27" className="primary-svg-kicker">简单可能性 · 固定四格颜色转盘</text>
        <text x="24" y="51" className="primary-svg-small">红、蓝、黄、绿各一格；不模拟随机次数，也不计算数值概率</text>
        <g transform="translate(180 210)" aria-hidden="true">
          <circle r="108" fill="none" stroke="rgba(225,239,241,.55)" strokeWidth="3" />
          {colors.map((color, index) => {
            const start = -90 + index * 90;
            const end = start + 90;
            const toPoint = (angle: number, radius: number) => {
              const radians = (angle * Math.PI) / 180;
              return `${Math.cos(radians) * radius} ${Math.sin(radians) * radius}`;
            };
            const p1 = toPoint(start, 106);
            const p2 = toPoint(end, 106);
            const d = `M 0 0 L ${p1} A 106 106 0 0 1 ${p2} Z`;
            return <path key={color.key} d={d} fill={color.color} stroke="#182838" strokeWidth="2" data-testid="simple-likelihood-sector" data-color={color.label} />;
          })}
          <circle r="12" fill="#f2f6fa" stroke="#182838" strokeWidth="3" />
          <path d="M 0 -117 L -9 -99 L 9 -99 Z" fill="#f2f6fa" stroke="#182838" strokeWidth="2" />
        </g>
        <g transform="translate(354 126)">
          <text x="0" y="0" className="primary-svg-small">当前事件</text>
          <text x="0" y="31" className="primary-svg-label" data-testid="simple-likelihood-event">{result.eventLabel}</text>
          <text x="0" y="76" className="primary-svg-small">分类</text>
          <text x="0" y="108" className="simple-likelihood-class" data-testid="simple-likelihood-classification">{result.classification}</text>
        </g>
        <text x="280" y="332" textAnchor="middle" className="primary-svg-small">“可能”表示有机会发生，但不保证一定发生</text>
      </svg>
      <div className="primary-animation-readout simple-likelihood-readout" data-testid="simple-likelihood-readout" aria-live="polite">
        <span><small>事件</small><strong>{result.eventLabel}</strong></span>
        <span><small>判断</small><strong>{result.classification}</strong></span>
      </div>
      <p className="simple-likelihood-explanation" data-testid="simple-likelihood-explanation">{result.explanation}</p>
      <p className="primary-animation-note">本专题只使用固定等分四格转盘，专门练习“可能、必然、不可能”的语言判断；不做随机模拟、数值概率或分数百分数。</p>
      <span className="sr-only" data-testid="simple-likelihood-progress">当前步骤：{stage}；事件：{result.eventLabel}；判断：{result.classification}；{result.explanation}</span>
    </div>
  );
}
