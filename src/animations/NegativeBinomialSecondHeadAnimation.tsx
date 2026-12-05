import { negativeBinomialSecondHeadDistribution } from '../lib/negativeBinomialSecondHead';
import type { AnimationProps } from './types';

const clamp = (value: number) => Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));

export default function NegativeBinomialSecondHeadAnimation({ progress }: AnimationProps) {
  const model = negativeBinomialSecondHeadDistribution();
  const currentIndex = Math.min(model.outcomes.length - 1, Math.floor(clamp(progress) * model.outcomes.length));
  const current = model.outcomes[currentIndex];
  const accessibleLabel = `独立公平硬币第二次正面等待时间的负二项分布，N为第二次正面所在的抛掷编号，固定成功数r=2、成功概率p=1/2，支持集为2、3、4直至无穷。P(N=n)=(n−1)/2的n次方。当前n=${current.trials}，有${current.possiblePaths}条路径，每条概率${current.singlePathProbabilityLabel}，点概率${current.probabilityLabel}，P(N≤${current.trials})=${current.cumulativeProbabilityLabel}，P(N>${current.trials})=${current.tailProbabilityLabel}。n=2至7累计15/16；N>7的尾概率1/16，总和为1。`;

  return (
    <div
      className="senior-animation-stage negative-binomial-second-head-stage"
      role="region"
      aria-label="公平硬币第二次正面等待时间负二项分布动画，可横向滚动查看；聚焦后使用左右方向键"
      tabIndex={0}
      data-testid="negative-binomial-second-head-stage"
      data-current-n={current.trials}
      data-current-probability={current.probabilityLabel}
      data-current-cumulative={current.cumulativeProbabilityLabel}
      data-current-tail={current.tailProbabilityLabel}
      data-current-path-count={current.possiblePaths}
    >
      <svg className="senior-svg negative-binomial-second-head-svg" viewBox="0 0 1120 620" role="img" aria-label={accessibleLabel}>
        <text x="30" y="32" className="senior-svg-kicker">负二项分布 · 第二次正面所在的抛掷编号 N</text>
        <text x="30" y="58" className="senior-svg-small">独立、公平抛掷　·　固定 r=2、p=1/2　·　P(N=n)=C(n−1,1)/2ⁿ=(n−1)/2ⁿ，n≥2</text>
        <text x="30" y="91" className="senior-svg-label">当前 N={current.trials}：末次为 H，前 {current.trials - 1} 次恰有一个 H，共 {current.possiblePaths} 条等可能路径</text>
        <text x="30" y="112" className="senior-svg-small">路径仅作组合计数示例；每种前置 H 位置都列出，完整路径各长 {current.trials} 次且各有2个 H。</text>
        <g data-testid="negative-binomial-current-paths" data-path-count={current.possiblePaths}>
          {current.samplePaths.map((eventPath, pathIndex) => (
            <g key={eventPath} data-path-index={pathIndex + 1} data-event-path={eventPath} transform={`translate(0 ${126 + pathIndex * 24})`}>
              <text x="34" y="4" className="senior-svg-small">路径 {pathIndex + 1}/{current.possiblePaths}</text>
              {eventPath.split('').map((face, tossIndex) => {
                const isFinalSuccess = tossIndex === current.trials - 1;
                const isEarlierHead = face === 'H' && !isFinalSuccess;
                const cx = 320 + tossIndex * 38;
                return <g key={`${tossIndex}-${face}`} data-toss-index={tossIndex + 1} data-face={face}>
                  <circle cx={cx} cy="0" r="9" fill={isFinalSuccess ? '#765626' : isEarlierHead ? '#3b5269' : '#243a51'} stroke={isFinalSuccess ? '#f0c66f' : '#70d8c0'} strokeWidth="1.5" />
                  <text x={cx} y="3.5" textAnchor="middle" className="senior-svg-small">{face}</text>
                </g>;
              })}
              <text x={610} y="4" className="senior-svg-small">末次 H</text>
            </g>
          ))}
        </g>

        <text x="30" y="282" className="senior-svg-label">第二次正面恰在第 n 次：路径数 × 每条路径概率</text>
        <line x1="46" y1="480" x2="790" y2="480" className="senior-axis" />
        <line x1="46" y1="320" x2="790" y2="320" className="senior-guide" />
        <text x="8" y="324" className="senior-svg-tick">1/4</text>
        {model.outcomes.map((outcome, index) => {
          const x = 58 + index * 122;
          const barHeight = 160 * outcome.probability / 0.25;
          const y = 480 - barHeight;
          const isCurrent = index === currentIndex;
          const probabilityY = Math.max(300, y - 11);
          return <g
            key={outcome.trials}
            data-negative-binomial-n={outcome.trials}
            data-probability={outcome.probabilityLabel}
            data-cumulative={outcome.cumulativeProbabilityLabel}
            data-tail={outcome.tailProbabilityLabel}
            data-path-count={outcome.possiblePaths}
          >
            <rect x={x} y={y} width="72" height={barHeight} rx="6" fill={isCurrent ? '#765626' : '#243a51'} stroke={isCurrent ? '#ffffff' : '#70d8c0'} strokeWidth={isCurrent ? 3.5 : 1.5} />
            {isCurrent && <rect x={x - 5} y="294" width="82" height="214" rx="9" fill="none" stroke="#f0c66f" strokeWidth="1.5" strokeDasharray="5 5" />}
            <text x={x + 36} y={probabilityY} textAnchor="middle" className="senior-svg-label">{outcome.probabilityLabel}</text>
            <text x={x + 36} y="503" textAnchor="middle" className="senior-svg-label">n={outcome.trials}</text>
            <text x={x + 36} y="525" textAnchor="middle" className="senior-svg-small">{outcome.possiblePaths} 条路径</text>
          </g>;
        })}

        <g data-testid="negative-binomial-tail-bucket" data-tail-probability={model.remainingTail.probabilityLabel} data-after-trials={model.remainingTail.afterTrials}>
          <rect x="824" y="294" width="258" height="214" rx="10" fill="rgba(112,216,192,.04)" stroke="#70d8c0" strokeWidth="1.5" strokeDasharray="6 5" />
          <text x="953" y="322" textAnchor="middle" className="senior-svg-label">显示窗外的无限尾部</text>
          <rect x="910" y="438" width="86" height="42" rx="5" fill="#243a51" stroke="#70d8c0" strokeWidth="1.5" />
          <text x="953" y="430" textAnchor="middle" className="senior-svg-label">{model.remainingTail.probabilityLabel}</text>
          <text x="953" y="504" textAnchor="middle" className="senior-svg-label">N&gt;7</text>
          <text x="953" y="528" textAnchor="middle" className="senior-svg-small">前7次至多1个 H</text>
        </g>

        <text x="30" y="564" className="senior-svg-small">n=2…7 的六项质量合计 15/16；P(N&gt;7)=1/16；两部分相加为1。完整支持集仍为所有 n≥2。</text>
        <text x="30" y="589" className="senior-svg-small">当前：P(N={current.trials})={current.probabilityLabel}　·　P(N≤{current.trials})={current.cumulativeProbabilityLabel}　·　P(N&gt;{current.trials})={current.tailProbabilityLabel}</text>
      </svg>

      <div className="senior-animation-readout negative-binomial-second-head-readout" aria-live="polite">
        <span>停止时刻<strong>N={current.trials}</strong><strong>第二次正面在第 {current.trials} 次出现</strong></span>
        <span>精确点概率<strong>P(N={current.trials}) = {current.probabilityLabel}</strong><strong>{current.possiblePaths} 条路径 × {current.singlePathProbabilityLabel}</strong></span>
        <span>累计与尾概率<strong>P(N≤{current.trials}) = {current.cumulativeProbabilityLabel}</strong><strong>P(N&gt;{current.trials}) = {current.tailProbabilityLabel}</strong></span>
        <span>六项窗口与尾部<strong>n=2…7 共 15/16</strong><strong>N&gt;7 的剩余尾部 = 1/16；总和 = 1</strong></span>
      </div>
      <p className="senior-animation-note">N 从1起计，表示第二次正面所在的试验编号，支持集为 n≥2；它不同于“第二次正面前的反面次数”。模型固定 r=2、p=1/2，不模拟随机抛掷；柱形图只是有限窗口，尾部概率仍被保留。</p>
    </div>
  );
}
