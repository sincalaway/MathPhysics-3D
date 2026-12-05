import { fairTwoSixSidedDiceSumDistribution } from '../lib/fairTwoDiceSumDistribution';
import type { AnimationProps } from './types';

const clampProgress = (value: number) => Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));

export default function FairTwoDiceSumDistributionAnimation({ progress }: AnimationProps) {
  const model = fairTwoSixSidedDiceSumDistribution();
  const normalizedProgress = clampProgress(progress);
  const completedCount = Math.floor(normalizedProgress * model.outcomes.length + Number.EPSILON);
  const currentIndex = Math.min(model.outcomes.length - 1, Math.floor(normalizedProgress * model.outcomes.length));
  const currentOutcome = model.outcomes[currentIndex];
  const completedPairCount = model.outcomes.slice(0, completedCount).reduce((total, outcome) => total + outcome.favorableOutcomeCount, 0);
  const accessibleLabel = `两枚相互独立的公平六面骰点数和 X 的离散概率分布。36 个有序骰面结果各有概率 1/36，点数和为 2 到 12；有序结果数依次为 1、2、3、4、5、6、5、4、3、2、1，对应概率依次为 1/36、1/18、1/12、1/9、5/36、1/6、5/36、1/9、1/12、1/18、1/36，概率总和为 1。当前正在归类点数和 ${currentOutcome.sum}，该和有 ${currentOutcome.favorableOutcomeCount} 个有序结果，概率 ${currentOutcome.probabilityLabel}；已完成 ${completedCount} 类。`;
  const matrixX = 44;
  const matrixY = 120;
  const cellSize = 40;
  const chartX = 360;
  const chartBaseline = 320;
  const chartStep = 45;
  const barWidth = 31;

  return (
    <div
      className="senior-animation-stage fair-two-dice-sum-stage"
      role="region"
      aria-label="两枚公平六面骰点数和分布动画：查看 36 个有序结果并逐类聚合；聚焦后使用左右方向键横向查看"
      tabIndex={0}
      data-testid="fair-two-dice-sum-stage"
      data-completed-count={completedCount}
      data-completed-pair-count={completedPairCount}
      onKeyDown={(event) => {
        if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
          event.preventDefault();
          event.currentTarget.scrollLeft += event.key === 'ArrowRight' ? 48 : -48;
        }
      }}
    >
      <svg className="senior-svg fair-two-dice-sum-svg" viewBox="0 0 900 450" role="img" aria-label={accessibleLabel}>
        <text x="28" y="28" className="senior-svg-kicker">两枚独立公平六面骰 · X = D₁ + D₂</text>
        <text x="28" y="53" className="senior-svg-small">36 个等可能有序对，每格概率 1/36；按点数和聚合为 2–12</text>
        <text x={matrixX} y="82" className="senior-svg-label">有序样本空间 Ω</text>
        <text x={matrixX + 40} y="103" textAnchor="middle" className="senior-svg-small">第一枚骰 D₁ →</text>
        <text x="25" y={matrixY + 106} transform={`rotate(-90 25 ${matrixY + 106})`} textAnchor="middle" className="senior-svg-small">第二枚骰 D₂ →</text>
        {Array.from({ length: 6 }, (_, index) => (
          <g key={`matrix-axis-${index + 1}`}>
            <text x={matrixX + index * cellSize + cellSize / 2} y={matrixY - 8} textAnchor="middle" className="senior-svg-small">{index + 1}</text>
            <text x={matrixX - 12} y={matrixY + index * cellSize + cellSize / 2 + 4} textAnchor="middle" className="senior-svg-small">{index + 1}</text>
          </g>
        ))}
        {model.orderedPairs.map((pair) => {
          const sumIndex = pair.sum - 2;
          const isCompleted = sumIndex < completedCount;
          const isCurrent = sumIndex === currentIndex;
          const x = matrixX + (pair.firstDie - 1) * cellSize;
          const y = matrixY + (pair.secondDie - 1) * cellSize;
          const fill = isCurrent ? '#805b20' : isCompleted ? '#18534d' : '#202f42';
          const stroke = isCurrent ? '#f3cf83' : isCompleted ? '#70d8c0' : '#607387';
          return (
            <g key={pair.id} data-pair={pair.id} data-first-die={pair.firstDie} data-second-die={pair.secondDie} data-sum={pair.sum} data-completed={isCompleted} data-current={isCurrent}>
              <rect x={x} y={y} width={cellSize - 2} height={cellSize - 2} rx="4" fill={fill} stroke={stroke} strokeWidth={isCurrent ? 2.5 : 1} />
              <text x={x + (cellSize - 2) / 2} y={y + 24} textAnchor="middle" className="senior-svg-small">{pair.firstDie}+{pair.secondDie}</text>
            </g>
          );
        })}
        <text x={chartX} y="82" className="senior-svg-label">点数和 s 的概率质量</text>
        <text x={chartX} y="103" className="senior-svg-small">柱高 ∝ 有利有序对数 Nₛ</text>
        <line x1={chartX - 8} y1={chartBaseline} x2={chartX + 11 * chartStep - 7} y2={chartBaseline} stroke="#91a6b7" strokeWidth="1.2" />
        {model.outcomes.map((outcome, index) => {
          const x = chartX + index * chartStep;
          const barHeight = outcome.favorableOutcomeCount * 22;
          const isCompleted = index < completedCount;
          const isCurrent = index === currentIndex;
          const fill = isCurrent ? '#dca84d' : isCompleted ? '#55bda6' : '#51677d';
          return (
            <g key={outcome.sum} data-distribution-sum={outcome.sum} data-favorable-count={outcome.favorableOutcomeCount} data-probability={outcome.probabilityLabel} data-completed={isCompleted} data-current={isCurrent}>
              <rect x={x} y={chartBaseline - barHeight} width={barWidth} height={barHeight} rx="3" fill={fill} stroke={isCurrent ? '#fff2cc' : 'none'} strokeWidth="2" />
              <text x={x + barWidth / 2} y={chartBaseline - barHeight - 8} textAnchor="middle" className="senior-svg-small">{outcome.probabilityLabel}</text>
              <text x={x + barWidth / 2} y={chartBaseline + 19} textAnchor="middle" className="senior-svg-small">{outcome.sum}</text>
              <text x={x + barWidth / 2} y={chartBaseline - barHeight + 16} textAnchor="middle" className="senior-svg-small" fill="#ffffff">{outcome.favorableOutcomeCount}</text>
            </g>
          );
        })}
        <text x={chartX} y="370" className="senior-svg-small">柱上分数为 P(X=s)，柱内为对应有序结果数</text>
        <text x="28" y="405" className="senior-svg-label">逐类进度：已完成 {completedCount}/11 种和，当前 s={currentOutcome.sum} 有 {currentOutcome.favorableOutcomeCount}/36 个结果，P(X=s)={currentOutcome.probabilityLabel}</text>
        <text x="28" y="429" className="senior-svg-small">已覆盖概率质量 {completedPairCount}/36；完整分布总和 = {model.totalProbabilityLabel}</text>
      </svg>
      <div className="senior-animation-readout fair-two-dice-sum-readout" aria-live="polite">
        <span>有序样本空间<strong>|Ω| = 6 × 6 = 36</strong><strong>每个结果概率 1/36</strong></span>
        <span>当前点数和<strong>X = {currentOutcome.sum}</strong><strong>{currentOutcome.favorableOutcomeCount}/36 = {currentOutcome.probabilityLabel}</strong></span>
        <span>逐类聚合<strong>已完成 {completedCount}/11 种和</strong><strong>已覆盖 {completedPairCount}/36 个结果</strong></span>
      </div>
      <p className="senior-animation-note">两枚骰均假设公平且相互独立；矩阵只枚举并归类理论有序结果，不模拟实际投掷或展示实测频率。点数和并非等概率：和为 7 的组合最多（6/36），和为 2 或 12 的组合各只有 1/36；所有 11 项概率相加为 1。</p>
    </div>
  );
}
