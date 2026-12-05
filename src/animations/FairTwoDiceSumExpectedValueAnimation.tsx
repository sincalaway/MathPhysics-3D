import { fairTwoSixSidedDiceSumExpectedValueModel } from '../lib/fairTwoDiceSumExpectedValue';
import type { AnimationProps } from './types';

const clampProgress = (value: number) => Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));

export default function FairTwoDiceSumExpectedValueAnimation({ progress }: AnimationProps) {
  const model = fairTwoSixSidedDiceSumExpectedValueModel();
  const normalizedProgress = clampProgress(progress);
  const completedContributionCount = Math.floor(normalizedProgress * model.totalOutcomeCount + Number.EPSILON);
  const currentIndex = Math.min(model.totalOutcomeCount - 1, Math.floor(normalizedProgress * model.totalOutcomeCount));
  const currentOutcome = model.outcomes[currentIndex];
  const cumulativeNumerator = completedContributionCount === 0
    ? 0
    : model.outcomes[completedContributionCount - 1].cumulativeContributionNumerator;
  const cumulativeLabel = cumulativeNumerator === 0
    ? '0'
    : model.outcomes[completedContributionCount - 1].cumulativeContributionLabel;
  const accessibleTerms = model.outcomes.map((outcome) => (
    `s=${outcome.sum}，概率${outcome.probabilityLabel}，贡献${outcome.rawContributionLabel}=${outcome.contributionLabel}，累计${outcome.cumulativeContributionLabel}`
  )).join('；');
  const accessibleLabel = `两枚独立公平六面骰点数和 S 的理论期望值。36 个等可能有序结果；11 项加权贡献：${accessibleTerms}。总和252/36=7。当前已累计${completedContributionCount}项，分子${cumulativeNumerator}/36，累计值${cumulativeLabel}。`;
  const matrixX = 35;
  const matrixY = 128;
  const cellSize = 32;
  const chartX = 330;
  const chartStep = 58;
  const chartBaseline = 357;
  const maxContributionNumerator = 42;
  const barHeight = (numerator: number) => (numerator / maxContributionNumerator) * 118;
  const chartRight = chartX + (model.totalOutcomeCount - 1) * chartStep + 26;
  const cumulativeAt = (index: number) => model.outcomes[index].cumulativeContributionLabel;

  return (
    <div
      className="senior-animation-stage fair-two-dice-expected-stage"
      role="region"
      aria-label="两枚公平六面骰点数和期望值动画：查看36个有序结果和11项概率加权贡献；聚焦后使用左右方向键横向查看"
      tabIndex={0}
      data-testid="fair-two-dice-expected-stage"
      data-completed-contribution-count={completedContributionCount}
      data-cumulative-contribution-numerator={cumulativeNumerator}
      data-current-sum={currentOutcome.sum}
      data-final-expected-value={model.expectedValue}
    >
      <svg className="senior-svg fair-two-dice-expected-svg" viewBox="0 0 1020 510" role="img" aria-label={accessibleLabel}>
        <text x="28" y="30" className="senior-svg-kicker">两枚独立公平六面骰 · E(S) = Σₛ sP(S=s)</text>
        <text x="28" y="55" className="senior-svg-small">每项 sP(S=s)=sNₛ/36；逐项相加得到概率加权平均，不是单次投掷保证值</text>
        <text x={matrixX} y="91" className="senior-svg-label">36 个等可能有序结果 Ω</text>
        <text x={matrixX + 34} y="112" className="senior-svg-small">第一枚骰 D₁ →</text>
        <text x="17" y={matrixY + 97} transform={`rotate(-90 17 ${matrixY + 97})`} textAnchor="middle" className="senior-svg-small">第二枚骰 D₂ →</text>
        {Array.from({ length: 6 }, (_, index) => (
          <g key={`matrix-axis-${index + 1}`}>
            <text x={matrixX + index * cellSize + cellSize / 2} y={matrixY - 8} textAnchor="middle" className="senior-svg-small">{index + 1}</text>
            <text x={matrixX - 11} y={matrixY + index * cellSize + cellSize / 2 + 4} textAnchor="middle" className="senior-svg-small">{index + 1}</text>
          </g>
        ))}
        {model.orderedPairs.map((pair) => {
          const isIncluded = pair.sum <= currentOutcome.sum;
          const isCurrent = completedContributionCount < model.totalOutcomeCount && pair.sum === currentOutcome.sum;
          const isCompleted = pair.sum < currentOutcome.sum || completedContributionCount === model.totalOutcomeCount;
          const x = matrixX + (pair.firstDie - 1) * cellSize;
          const y = matrixY + (pair.secondDie - 1) * cellSize;
          const fill = isCurrent ? '#dca84d' : isCompleted ? '#18534d' : '#202f42';
          const stroke = isCurrent ? '#fff0c7' : isCompleted ? '#70d8c0' : '#607387';
          return (
            <g key={pair.id} data-pair={pair.id} data-sum={pair.sum} data-included={isIncluded} data-current={isCurrent}>
              <rect x={x} y={y} width={cellSize - 2} height={cellSize - 2} rx="4" fill={fill} stroke={stroke} strokeWidth={isCurrent ? 2.5 : 1} />
              <text x={x + (cellSize - 2) / 2} y={y + 20} textAnchor="middle" className="senior-svg-small">{pair.firstDie}+{pair.secondDie}</text>
            </g>
          );
        })}
        <text x={chartX} y="91" className="senior-svg-label">11 项贡献 sP(S=s)</text>
        <text x={chartX} y="112" className="senior-svg-small">条高 ∝ sNₛ/36；下方显示逐项累计</text>
        {[0, 21, 42].map((numerator) => {
          const y = chartBaseline - barHeight(numerator);
          return (
            <g key={`expected-guide-${numerator}`}>
              <line x1={chartX - 8} y1={y} x2={chartRight + 8} y2={y} stroke="#44576b" strokeWidth="1" strokeDasharray={numerator === 0 ? undefined : '4 5'} />
              <text x={chartX - 15} y={y + 4} textAnchor="end" className="senior-svg-small">{numerator === 0 ? '0' : `${numerator}/36`}</text>
            </g>
          );
        })}
        {model.outcomes.map((outcome, index) => {
          const isCompleted = index < completedContributionCount;
          const isCurrent = index === currentIndex && completedContributionCount < model.totalOutcomeCount;
          const color = isCompleted ? '#67cfb7' : isCurrent ? '#e7b34f' : '#7790a7';
          const x = chartX + index * chartStep;
          const height = barHeight(outcome.weightedContributionNumerator);
          const top = chartBaseline - height;
          return (
            <g
              key={outcome.sum}
              data-contribution-sum={outcome.sum}
              data-contribution-numerator={outcome.weightedContributionNumerator}
              data-raw-contribution={outcome.rawContributionLabel}
              data-contribution={outcome.contributionLabel}
              data-cumulative-contribution={outcome.cumulativeContributionLabel}
              data-completed={isCompleted}
              data-current={isCurrent}
            >
              <rect x={x} y={top} width="28" height={height} rx="3" fill={color} opacity={isCompleted || isCurrent ? 0.9 : 0.4} />
              <text x={x + 14} y={top - 8} textAnchor="middle" className="senior-svg-small">{outcome.contributionLabel}</text>
              <text x={x + 14} y={chartBaseline + 20} textAnchor="middle" className="senior-svg-small">{outcome.sum}</text>
              <text x={x + 14} y={chartBaseline + 39} textAnchor="middle" className="senior-svg-small">Σ{cumulativeAt(index)}</text>
            </g>
          );
        })}
        <text x={(chartX + chartRight) / 2} y="437" textAnchor="middle" className="senior-svg-small">点数和 s；柱顶为简化后的单项贡献，Σ 表示累计加权和</text>
        <text x="28" y="457" className="senior-svg-label">当前步骤：s={currentOutcome.sum}，贡献 {currentOutcome.rawContributionLabel}={currentOutcome.contributionLabel}</text>
        <text x="28" y="482" className="senior-svg-small">已累计 {completedContributionCount}/11 项：{cumulativeNumerator}/36 = {cumulativeLabel}；全部完成为 252/36 = 7 点</text>
      </svg>
      <div className="senior-animation-readout fair-two-dice-expected-readout" data-testid="fair-two-dice-expected-readout" aria-live="polite">
        <span>期望定义<strong>E(S) = Σₛ sP(S=s)</strong><strong>36 个等可能有序结果</strong></span>
        <span>当前单项<strong>s = {currentOutcome.sum}</strong><strong>{currentOutcome.sum} × {currentOutcome.favorableOutcomeCount}/36 = {currentOutcome.rawContributionLabel} = {currentOutcome.contributionLabel}</strong></span>
        <span>逐项累计<strong>{completedContributionCount}/11 项</strong><strong>{cumulativeNumerator}/36 = {cumulativeLabel}；最终 252/36 = 7 点</strong></span>
      </div>
      <p className="senior-animation-note">本动画沿用两骰和的精确理论概率质量，按 s=2 至 12 逐项累加 sP(S=s)。期望是概率加权平均；虽然 7 也是可能的点数和，但不代表每次投掷都会得到 7，也不等于有限次数样本平均必为 7。动画不模拟投掷或显示实测频率。</p>
    </div>
  );
}
