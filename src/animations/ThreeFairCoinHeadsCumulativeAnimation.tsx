import { threeFairCoinHeadsCumulativeModel } from '../lib/threeFairCoinHeadsCumulative';
import type { AnimationProps } from './types';

const clampProgress = (value: number) => Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));

export default function ThreeFairCoinHeadsCumulativeAnimation({ progress }: AnimationProps) {
  const model = threeFairCoinHeadsCumulativeModel();
  const normalizedProgress = clampProgress(progress);
  const stateIndex = Math.min(model.states.length - 1, Math.floor(normalizedProgress * model.states.length));
  const currentState = model.states[stateIndex]!;
  const currentValue = model.segments.find(({ lowerBound, upperBound }) => (
    (lowerBound === null || currentState.queryX >= lowerBound)
    && (upperBound === null || currentState.queryX < upperBound)
  ))!;
  const completedJumpCount = Math.max(0, currentState.queryX + 1);
  const accessibleSegments = model.segments.map((segment) => `${segment.intervalLabel}：F(x)=${segment.probabilityLabel}（累计${segment.cumulativeOutcomeCount}/8）`).join('；');
  const accessibleLabel = `三次独立公平抛硬币正面次数 X 的离散累积分布函数，F(x)=P(X≤x)。八个等可能序列，X=0、1、2、3 的概率为 1/8、3/8、3/8、1/8。${accessibleSegments}。当前阈值 ${currentState.label}，F(x)=${currentValue.probabilityLabel}，累计${currentValue.cumulativeOutcomeCount}/8个序列。`;
  const cardWidth = 220;
  const cardY = 98;
  const cardHeight = 188;
  const centers = [150, 395, 640, 885] as const;
  const chartX = 170;
  const chartStep = 132;
  const chartTop = 370;
  const chartBaseline = 560;
  const chartHeight = chartBaseline - chartTop;
  const chartEnd = chartX + 5 * chartStep;
  const xForThreshold = (threshold: number) => chartX + (threshold + 1) * chartStep;
  const yForCount = (count: number) => chartBaseline - (count / model.totalOutcomeCount) * chartHeight;
  let staircasePath = `M ${xForThreshold(-1)} ${yForCount(0)} H ${xForThreshold(0)}`;
  for (const outcome of model.outcomes) {
    staircasePath += ` V ${yForCount(outcome.cumulativeOutcomeCount)} H ${xForThreshold(outcome.value + 1)}`;
  }
  const currentX = xForThreshold(currentState.queryX);

  return (
    <div
      className="senior-animation-stage three-fair-coin-cdf-stage"
      role="region"
      aria-label="三次公平抛硬币正面次数累积分布函数动画：查看八个序列与右连续阶梯图；聚焦后使用左右方向键横向查看"
      tabIndex={0}
      data-testid="three-fair-coin-cdf-stage"
      data-current-interval={currentValue.intervalLabel}
      data-current-x={currentState.queryX}
      data-current-cumulative-count={currentValue.cumulativeOutcomeCount}
      data-completed-jump-count={completedJumpCount}
    >
      <svg className="senior-svg three-fair-coin-cdf-svg" viewBox="0 0 1040 680" role="img" aria-label={accessibleLabel}>
        <text x="28" y="30" className="senior-svg-kicker">三次独立公平抛硬币 · F(x) = P(X ≤ x)</text>
        <text x="28" y="56" className="senior-svg-small">固定 n=3、p=1/2 · 8 个等可能序列 · 按正面次数逐步累计</text>
        <text x="28" y="82" className="senior-svg-label">按 X 分组的理论概率质量</text>
        {model.outcomes.map((outcome, index) => {
          const center = centers[index]!;
          const isIncluded = outcome.value <= currentState.queryX;
          const isCurrent = outcome.value === currentState.queryX;
          const startX = center - (outcome.favorableSequences.length * 58 + (outcome.favorableSequences.length - 1) * 4) / 2;
          return (
            <g
              key={outcome.value}
              data-cdf-heads={outcome.value}
              data-favorable-count={outcome.favorableCount}
              data-probability={outcome.probabilityLabel}
              data-cumulative-count={outcome.cumulativeOutcomeCount}
              data-cumulative-probability={outcome.cumulativeProbabilityLabel}
              data-included={isIncluded}
              data-current={isCurrent}
            >
              <rect x={center - cardWidth / 2} y={cardY} width={cardWidth} height={cardHeight} rx="14" fill={isCurrent ? '#202f3c' : '#17222e'} stroke={isCurrent ? '#72dbc2' : '#425466'} strokeWidth={isCurrent ? 2.5 : 1.5} />
              <text x={center} y={cardY + 30} textAnchor="middle" className="senior-svg-label">X = {outcome.value}</text>
              <text x={center} y={cardY + 55} textAnchor="middle" className="senior-svg-small">P(X={outcome.value}) = {outcome.probabilityLabel}</text>
              {outcome.favorableSequences.map((sequence, sequenceIndex) => {
                const x = startX + sequenceIndex * 62;
                return (
                  <g key={sequence} data-coin-sequence={sequence} data-heads={outcome.value} data-included={isIncluded}>
                    <rect x={x} y={cardY + 78} width="58" height="34" rx="7" fill={isIncluded ? '#18534d' : '#243a51'} stroke={isIncluded ? '#70d8c0' : '#607387'} />
                    <text x={x + 29} y={cardY + 100} textAnchor="middle" className="senior-svg-small">{sequence}</text>
                  </g>
                );
              })}
              <text x={center} y={cardY + 150} textAnchor="middle" className="senior-svg-small">达到此组后 F({outcome.value}) = {outcome.cumulativeProbabilityLabel}</text>
            </g>
          );
        })}

        <text x="28" y="325" className="senior-svg-label">右连续 CDF 阶梯图</text>
        <text x="28" y="347" className="senior-svg-small">实心点包含阈值处质量；空心点表示跳跃前的左极限</text>
        {[0, 4, 8].map((count) => (
          <g key={`cdf-grid-${count}`}>
            <line x1={chartX - 8} y1={yForCount(count)} x2={chartEnd + 8} y2={yForCount(count)} stroke="#44576b" strokeWidth="1" strokeDasharray={count === 0 ? undefined : '4 5'} />
            <text x={chartX - 18} y={yForCount(count) + 4} textAnchor="end" className="senior-svg-small">{count === 0 ? '0' : count === 4 ? '1/2' : '1'}</text>
          </g>
        ))}
        <path d={staircasePath} fill="none" stroke="#6bd3bd" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" data-testid="three-coin-cdf-staircase" />
        <line x1={currentX} y1={chartTop} x2={currentX} y2={chartBaseline} stroke="#e7b34f" strokeWidth="2" strokeDasharray="5 5" opacity="0.9" data-testid="three-coin-cdf-cursor" />
        {model.outcomes.map((outcome) => {
          const beforeCount = outcome.cumulativeOutcomeCount - outcome.favorableCount;
          const x = xForThreshold(outcome.value);
          const color = outcome.value <= currentState.queryX ? '#67cfb7' : '#7790a7';
          return (
            <g key={`cdf-jump-${outcome.value}`} data-cdf-point={outcome.value} data-before-count={beforeCount} data-after-count={outcome.cumulativeOutcomeCount} data-current={outcome.value === currentState.queryX}>
              <circle cx={x} cy={yForCount(beforeCount)} r="4" fill="#101924" stroke={color} strokeWidth="1.6" data-open-before={outcome.value} />
              <circle cx={x} cy={yForCount(outcome.cumulativeOutcomeCount)} r={outcome.value === currentState.queryX ? 6 : 4.5} fill={color} stroke="#101924" strokeWidth="1.5" data-closed-at={outcome.value} />
              <text x={x} y={yForCount(outcome.cumulativeOutcomeCount) - 12} textAnchor="middle" className="senior-svg-small">{outcome.cumulativeProbabilityLabel}</text>
            </g>
          );
        })}
        {[-1, 0, 1, 2, 3, 4].map((threshold) => (
          <text key={`cdf-x-${threshold}`} x={xForThreshold(threshold)} y={chartBaseline + 23} textAnchor="middle" className="senior-svg-small">{threshold < 0 ? '−1' : threshold}</text>
        ))}
        <text x={(chartX + chartEnd) / 2} y="606" textAnchor="middle" className="senior-svg-small">阈值 x（正面次数）；X 只取整数 0、1、2、3</text>
        <text x="28" y="642" className="senior-svg-small">区间：x&lt;0 → 0；0≤x&lt;1 → 1/8；1≤x&lt;2 → 1/2；2≤x&lt;3 → 7/8；x≥3 → 1</text>
      </svg>
      <div className="senior-animation-readout three-fair-coin-cdf-readout" aria-live="polite">
        <span>固定模型<strong>n = 3，p = 1/2</strong><strong>F(x) = P(X ≤ x)</strong></span>
        <span>当前区间<strong>{currentValue.intervalLabel}</strong><strong>F(x) = {currentValue.probabilityLabel}</strong></span>
        <span>累计样本<strong>{currentValue.cumulativeOutcomeCount}/8 个序列</strong><strong>已经过 {completedJumpCount}/4 次跳跃</strong></span>
      </div>
      <p className="senior-animation-note">每次跳跃量等于对应正面次数的理论概率；实心点按 F(x)=P(X≤x) 包含阈值点，空心点是跳跃前的左极限。本动画展示理论模型，不模拟真实投掷。</p>
    </div>
  );
}
