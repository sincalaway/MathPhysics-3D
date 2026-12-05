import { fairTwoSixSidedDiceSumCumulativeDistribution } from '../lib/fairTwoDiceSumCumulative';
import type { AnimationProps } from './types';

const clampProgress = (value: number) => Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));

export default function FairTwoDiceSumCumulativeAnimation({ progress }: AnimationProps) {
  const model = fairTwoSixSidedDiceSumCumulativeDistribution();
  const normalizedProgress = clampProgress(progress);
  const completedThresholdCount = Math.floor(normalizedProgress * model.outcomes.length + Number.EPSILON);
  const currentIndex = Math.min(model.outcomes.length - 1, Math.floor(normalizedProgress * model.outcomes.length));
  const currentOutcome = model.outcomes[currentIndex];
  const completedOutcomeCount = currentOutcome.cumulativeOrderedOutcomeCount - currentOutcome.favorableOutcomeCount;
  const accessibleTable = model.outcomes.map((outcome) => `F(${outcome.sum})=${outcome.probabilityLabel} (${outcome.cumulativeOrderedOutcomeCount}/36)`).join('；');
  const accessibleLabel = `两枚相互独立的公平六面骰点数和 S 的离散累积分布函数，F(x)=P(S≤x)。36 个等可能有序结果；整数阈值 2 至 12 的累计数为 1、3、6、10、15、21、26、30、33、35、36。${accessibleTable}。当前阈值 x=${currentOutcome.sum}，累计 ${currentOutcome.cumulativeOrderedOutcomeCount}/36 个结果，F(x)=${currentOutcome.probabilityLabel}。`;
  const matrixX = 42;
  const matrixY = 126;
  const cellSize = 34;
  const chartX = 326;
  const chartStep = 52;
  const chartBaseline = 330;
  const chartHeight = 184;
  const chartRight = chartX + 12 * chartStep;
  const xForThreshold = (threshold: number) => chartX + (threshold - 1) * chartStep;
  const yForCount = (count: number) => chartBaseline - (count / model.totalOrderedOutcomeCount) * chartHeight;
  const staircasePath = model.thresholds.map((point, index) => {
    const x = xForThreshold(point.threshold);
    if (index === 0) return `M ${x} ${yForCount(point.cumulativeOrderedOutcomeCount)}`;
    const previousPoint = model.thresholds[index - 1];
    return `L ${x} ${yForCount(previousPoint.cumulativeOrderedOutcomeCount)} L ${x} ${yForCount(point.cumulativeOrderedOutcomeCount)}`;
  }).join(' ');

  return (
    <div
      className="senior-animation-stage fair-two-dice-cdf-stage"
      role="region"
      aria-label="两枚公平六面骰点数和累积分布函数动画：查看36个有序结果与CDF阶梯图；聚焦后使用左右方向键横向查看"
      tabIndex={0}
      data-testid="fair-two-dice-cdf-stage"
      data-completed-threshold-count={completedThresholdCount}
      data-completed-outcome-count={completedOutcomeCount}
      data-current-cumulative-count={currentOutcome.cumulativeOrderedOutcomeCount}
    >
      <svg className="senior-svg fair-two-dice-cdf-svg" viewBox="0 0 1020 470" role="img" aria-label={accessibleLabel}>
        <text x="28" y="30" className="senior-svg-kicker">两枚独立公平六面骰 · F(x) = P(S ≤ x)</text>
        <text x="28" y="56" className="senior-svg-small">36 个等可能有序结果；阈值增加时，累计概率按离散点数和逐级上升</text>
        <text x={matrixX} y="86" className="senior-svg-label">有序样本空间 Ω</text>
        <text x={matrixX + 32} y="108" className="senior-svg-small">第一枚骰 D₁ →</text>
        <text x="24" y={matrixY + 102} transform={`rotate(-90 24 ${matrixY + 102})`} textAnchor="middle" className="senior-svg-small">第二枚骰 D₂ →</text>
        {Array.from({ length: 6 }, (_, index) => (
          <g key={`matrix-axis-${index + 1}`}>
            <text x={matrixX + index * cellSize + cellSize / 2} y={matrixY - 8} textAnchor="middle" className="senior-svg-small">{index + 1}</text>
            <text x={matrixX - 12} y={matrixY + index * cellSize + cellSize / 2 + 4} textAnchor="middle" className="senior-svg-small">{index + 1}</text>
          </g>
        ))}
        {model.orderedPairs.map((pair) => {
          const isIncluded = pair.sum <= currentOutcome.sum;
          const isCurrent = pair.sum === currentOutcome.sum;
          const isCompleted = pair.sum < currentOutcome.sum;
          const x = matrixX + (pair.firstDie - 1) * cellSize;
          const y = matrixY + (pair.secondDie - 1) * cellSize;
          const fill = isCurrent ? '#dca84d' : isCompleted ? '#18534d' : '#202f42';
          const stroke = isCurrent ? '#fff0c7' : isCompleted ? '#70d8c0' : '#607387';
          return (
            <g key={pair.id} data-pair={pair.id} data-sum={pair.sum} data-included={isIncluded} data-current={isCurrent}>
              <rect x={x} y={y} width={cellSize - 2} height={cellSize - 2} rx="4" fill={fill} stroke={stroke} strokeWidth={isCurrent ? 2.5 : 1} />
              <text x={x + (cellSize - 2) / 2} y={y + 21} textAnchor="middle" className="senior-svg-small">{pair.firstDie}+{pair.secondDie}</text>
            </g>
          );
        })}
        <text x={chartX} y="86" className="senior-svg-label">累积分布函数 F(x)</text>
        <text x={chartX} y="108" className="senior-svg-small">台阶值为累计有序结果数 ÷ 36；实心点包含当前阈值</text>
        {[0, 18, 36].map((count) => (
          <g key={`cdf-y-${count}`}>
            <line x1={chartX - 8} y1={yForCount(count)} x2={chartRight + 8} y2={yForCount(count)} stroke="#44576b" strokeWidth="1" strokeDasharray={count === 0 ? undefined : '4 5'} />
            <text x={chartX - 18} y={yForCount(count) + 4} textAnchor="end" className="senior-svg-small">{count === 0 ? '0' : count === 18 ? '1/2' : '1'}</text>
          </g>
        ))}
        <path d={staircasePath} fill="none" stroke="#6bd3bd" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" data-testid="cdf-staircase-path" />
        {model.outcomes.map((outcome) => {
          const isCurrent = outcome.sum === currentOutcome.sum;
          const isCompleted = outcome.sum < currentOutcome.sum;
          const color = isCurrent ? '#e7b34f' : isCompleted ? '#67cfb7' : '#7790a7';
          const x = xForThreshold(outcome.sum);
          const previousCount = outcome.cumulativeOrderedOutcomeCount - outcome.favorableOutcomeCount;
          return (
            <g
              key={outcome.sum}
              data-cdf-point={outcome.sum}
              data-cumulative-count={outcome.cumulativeOrderedOutcomeCount}
              data-favorable-count={outcome.favorableOutcomeCount}
              data-probability={outcome.probabilityLabel}
              data-completed={isCompleted}
              data-current={isCurrent}
            >
              <circle cx={x} cy={yForCount(previousCount)} r="3.5" fill="#101924" stroke={color} strokeWidth="1.5" data-open-before={outcome.sum} />
              <circle cx={x} cy={yForCount(outcome.cumulativeOrderedOutcomeCount)} r={isCurrent ? 6 : 4.5} fill={color} stroke="#101924" strokeWidth="1.5" data-closed-at={outcome.sum} />
              <text x={x} y={yForCount(outcome.cumulativeOrderedOutcomeCount) - 11} textAnchor="middle" className="senior-svg-small">{outcome.probabilityLabel}</text>
            </g>
          );
        })}
        {model.thresholds.map((point) => (
          <text key={`cdf-x-${point.threshold}`} x={xForThreshold(point.threshold)} y={chartBaseline + 20} textAnchor="middle" className="senior-svg-small">{point.threshold}</text>
        ))}
        <text x={(chartX + chartRight) / 2} y="377" textAnchor="middle" className="senior-svg-small">阈值 x（点数）；1 到 13 之间显示完整阶梯，S 为整数</text>
        <text x="28" y="421" className="senior-svg-label">当前 x={currentOutcome.sum}：累计 {currentOutcome.cumulativeOrderedOutcomeCount}/36 个结果，F(x)={currentOutcome.probabilityLabel}</text>
        <text x="28" y="446" className="senior-svg-small">x&lt;2 时 F(x)=0；x≥12 时 F(x)=1；非整数阈值位于相邻整数台阶的平台上</text>
      </svg>
      <div className="senior-animation-readout fair-two-dice-cdf-readout" aria-live="polite">
        <span>函数定义<strong>F(x) = P(S ≤ x)</strong><strong>S = D₁ + D₂</strong></span>
        <span>当前阈值<strong>x = {currentOutcome.sum}</strong><strong>F(x) = {currentOutcome.probabilityLabel}</strong></span>
        <span>累计结果<strong>{currentOutcome.cumulativeOrderedOutcomeCount}/36 个有序对</strong><strong>当前和有 {currentOutcome.favorableOutcomeCount} 个组合</strong></span>
      </div>
      <p className="senior-animation-note">两枚骰均假设公平且相互独立；阶梯图由理论有序结果累计得到，不模拟实际投掷或展示实测频率。实心点表示 F(x)=P(S≤x) 已包含当前阈值处的概率质量，空心点表示跳跃前的函数值。</p>
    </div>
  );
}
