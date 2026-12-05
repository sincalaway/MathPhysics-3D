import { geometricFirstHeadDistribution } from '../lib/geometricFirstHead';
import type { AnimationProps } from './types';

const clamp = (value: number) => Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));

export default function GeometricFirstHeadAnimation({ progress }: AnimationProps) {
  const model = geometricFirstHeadDistribution();
  const currentIndex = Math.min(model.outcomes.length - 1, Math.floor(clamp(progress) * model.outcomes.length));
  const current = model.outcomes[currentIndex];
  const accessibleLabel = `独立公平硬币首次正面等待时间 T 的几何分布，支持集为 1、2、3 至无穷。P(T=k)=2 的负 k 次方。当前 k=${current.trials}，首次正面路径 ${current.eventPath}，P(T=${current.trials})=${current.probabilityLabel}，P(T≤${current.trials})=${current.cumulativeProbabilityLabel}，P(T>${current.trials})=${current.tailProbabilityLabel}。前六项共 63/64，T>6 的尾概率 1/64，总和为 1。`;

  return (
    <div
      className="senior-animation-stage geometric-first-head-stage"
      role="region"
      aria-label="首次正面等待时间几何分布动画，可横向滚动查看；聚焦后使用左右方向键"
      tabIndex={0}
      data-testid="geometric-first-head-stage"
      data-current-k={current.trials}
      data-current-probability={current.probabilityLabel}
      data-current-cumulative={current.cumulativeProbabilityLabel}
      data-current-tail={current.tailProbabilityLabel}
    >
      <svg className="senior-svg geometric-first-head-svg" viewBox="0 0 1100 510" role="img" aria-label={accessibleLabel}>
        <text x="30" y="32" className="senior-svg-kicker">几何分布 · 首次正面所在的抛掷编号 T</text>
        <text x="30" y="58" className="senior-svg-small">独立、公平抛掷；出现第一个 H 时停止　·　P(T=k)=2⁻ᵏ，k=1,2,3,…</text>
        <text x="42" y="92" className="senior-svg-label">当前事件路径：前 {current.trials - 1} 次反面，随后第 {current.trials} 次为正面</text>
        <g data-testid="geometric-current-path" data-event-path={current.eventPath} transform="translate(550 82)">
          {current.eventPath.split('').map((face, index) => {
            const x = index * 54;
            const isSuccess = face === 'H';
            return <g key={`${index}-${face}`} data-toss-index={index + 1} data-face={face}>
              <circle cx={x} cy="0" r="18" fill={isSuccess ? '#765626' : '#243a51'} stroke={isSuccess ? '#f0c66f' : '#70d8c0'} strokeWidth="2.5" />
              <text x={x} y="5" textAnchor="middle" className="senior-svg-label">{face}</text>
            </g>;
          })}
          <text x={current.eventPath.length * 54 + 14} y="5" className="senior-svg-small">停止</text>
        </g>

        <text x="38" y="144" className="senior-svg-label">首次正面恰在第 k 次：概率柱按比例递减</text>
        <line x1="50" y1="375" x2="838" y2="375" className="senior-axis" />
        <line x1="50" y1="225" x2="838" y2="225" className="senior-guide" />
        <text x="20" y="229" className="senior-svg-tick">1/2</text>
        {model.outcomes.map((outcome, index) => {
          const x = 72 + index * 126;
          const barHeight = 150 * outcome.probability / 0.5;
          const y = 375 - barHeight;
          const isCurrent = index === currentIndex;
          const probabilityY = Math.max(205, y - 10);
          return <g
            key={outcome.trials}
            data-geometric-k={outcome.trials}
            data-probability={outcome.probabilityLabel}
            data-cumulative={outcome.cumulativeProbabilityLabel}
            data-tail={outcome.tailProbabilityLabel}
            data-event-path={outcome.eventPath}
          >
            <rect x={x} y={y} width="72" height={barHeight} rx="6" fill={isCurrent ? '#765626' : '#243a51'} stroke={isCurrent ? '#ffffff' : '#70d8c0'} strokeWidth={isCurrent ? 3.5 : 1.5} />
            {isCurrent && <rect x={x - 5} y="168" width="82" height="214" rx="9" fill="none" stroke="#f0c66f" strokeWidth="1.5" strokeDasharray="5 5" />}
            <text x={x + 36} y={probabilityY} textAnchor="middle" className="senior-svg-label">{outcome.probabilityLabel}</text>
            <text x={x + 36} y="401" textAnchor="middle" className="senior-svg-label">k={outcome.trials}</text>
            <text x={x + 36} y="423" textAnchor="middle" className="senior-svg-small">{outcome.eventPath}</text>
          </g>;
        })}

        <g data-testid="geometric-tail-bucket" data-tail-probability={model.remainingTail.probabilityLabel} data-after-trials={model.remainingTail.afterTrials}>
          <rect x="878" y="168" width="190" height="214" rx="10" fill="rgba(112,216,192,.04)" stroke="#70d8c0" strokeWidth="1.5" strokeDasharray="6 5" />
          <text x="973" y="196" textAnchor="middle" className="senior-svg-label">剩余无限尾部</text>
          <rect x="932" y={375 - 150 * model.remainingTail.probability / 0.5} width="82" height={150 * model.remainingTail.probability / 0.5} rx="5" fill="#243a51" stroke="#70d8c0" strokeWidth="1.5" />
          <text x="973" y="345" textAnchor="middle" className="senior-svg-label">{model.remainingTail.probabilityLabel}</text>
          <text x="973" y="401" textAnchor="middle" className="senior-svg-label">T&gt;6</text>
          <text x="973" y="423" textAnchor="middle" className="senior-svg-small">前 6 次均为 T</text>
          <text x="973" y="444" textAnchor="middle" className="senior-svg-small">第 7 次起不限</text>
        </g>

        <text x="40" y="475" className="senior-svg-small">前六项合计 63/64；P(T&gt;6)=1/64；两部分相加为 1。图窗有限，几何分布的支持集仍无限。</text>
        <text x="40" y="497" className="senior-svg-small">当前：P(T={current.trials})={current.probabilityLabel}　·　P(T≤{current.trials})={current.cumulativeProbabilityLabel}　·　P(T&gt;{current.trials})={current.tailProbabilityLabel}</text>
      </svg>

      <div className="senior-animation-readout geometric-first-head-readout" aria-live="polite">
        <span>首次正面路径<strong>{current.eventPath}，T={current.trials}</strong><strong>前 {current.trials - 1} 次 T，第 {current.trials} 次 H</strong></span>
        <span>精确点概率<strong>P(T={current.trials}) = {current.probabilityLabel}</strong><strong>首次正面恰在第 {current.trials} 次</strong></span>
        <span>累计与剩余<strong>P(T≤{current.trials}) = {current.cumulativeProbabilityLabel}</strong><strong>P(T&gt;{current.trials}) = {current.tailProbabilityLabel}</strong></span>
        <span>六项窗口与尾部<strong>前六项 = 63/64</strong><strong>T&gt;6 的剩余尾部 = 1/64；总和 = 1</strong></span>
      </div>
      <p className="senior-animation-note">T 是首次正面所在的抛掷编号，从 1 开始；前六项仅为显示窗口，不截断分布。模型假设每次独立且正面概率恒为 1/2，不模拟随机抛掷；T&gt;k 表示前 k 次均为反面，之后仍可能继续。</p>
    </div>
  );
}
