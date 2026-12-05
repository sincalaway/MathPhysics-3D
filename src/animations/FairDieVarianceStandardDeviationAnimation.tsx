import { fairSixSidedDieVarianceStandardDeviationModel } from '../lib/fairDieVarianceStandardDeviation';
import type { AnimationProps } from './types';

const clampProgress = (value: number) => Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));
const formatApprox = (value: number) => value.toFixed(4);

export default function FairDieVarianceStandardDeviationAnimation({ progress }: AnimationProps) {
  const model = fairSixSidedDieVarianceStandardDeviationModel();
  const normalizedProgress = clampProgress(progress);
  const completedTermCount = Math.floor(normalizedProgress * model.totalOutcomeCount + Number.EPSILON);
  const currentIndex = Math.min(model.totalOutcomeCount - 1, Math.floor(normalizedProgress * model.totalOutcomeCount));
  const currentOutcome = model.outcomes[currentIndex];
  const completedNumerator = model.outcomes.slice(0, completedTermCount).reduce((sum, outcome) => sum + outcome.contributionNumerator, 0);
  const completedVariance = completedNumerator / 24;
  const completedExpression = model.outcomes.slice(0, completedTermCount).map((outcome) => `${outcome.contributionNumerator}/24`).join(' + ') || '0';
  const accessibleLabel = `公平六面骰一次结果的理论方差与标准差。均值 μ=3.5，六个结果各有概率 1/6。逐项计算平方偏差贡献，完整方差为 35/12 ≈ ${formatApprox(model.variance)} 点数²，标准差为 √(35/12) ≈ ${formatApprox(model.standardDeviation)} 点数。当前已加入 ${completedTermCount} 项，累计方差为 ${completedNumerator}/24 = ${completedVariance} 点数²。`;
  return (
    <div
      className="senior-animation-stage fair-die-variance-stage"
      role="region"
      aria-label="公平六面骰方差与标准差动画：逐项累加平方偏差贡献；聚焦后使用左右方向键横向查看"
      tabIndex={0}
      data-testid="fair-die-variance-stage"
      data-current-count={completedTermCount}
    >
      <svg className="senior-svg fair-die-variance-svg" viewBox="0 0 860 430" role="img" aria-label={accessibleLabel}>
        <text x="28" y="28" className="senior-svg-kicker">公平六面骰一次结果 · X∈{'{'}1,2,3,4,5,6{'}'} · P(X=x)=1/6</text>
        <text x="28" y="53" className="senior-svg-small">μ=3.5；每张卡展示 (x−μ)²P(X=x) 的一个理论方差贡献</text>
        {model.outcomes.map((outcome, index) => {
          const x = 28 + index * 136;
          const isCompleted = index < completedTermCount;
          const isCurrent = index === currentIndex;
          const stroke = isCurrent ? '#ffffff' : isCompleted ? '#70d8c0' : '#607387';
          return (
            <g key={outcome.value} data-outcome={outcome.value} data-completed={isCompleted} data-current={isCurrent}>
              <rect x={x} y="76" width="124" height="224" rx="12" fill={isCompleted ? '#18534d' : '#202f42'} stroke={stroke} strokeWidth={isCurrent ? 4 : 2} />
              <text x={x + 62} y="102" textAnchor="middle" className="senior-svg-label">结果 x={outcome.value}</text>
              <text x={x + 62} y="129" textAnchor="middle" className="senior-svg-small">P(X=x) = 1/6</text>
              <text x={x + 62} y="162" textAnchor="middle" className="senior-svg-label">x−μ = {outcome.deviationLabel}</text>
              <text x={x + 62} y="194" textAnchor="middle" className="senior-svg-label">({outcome.deviationLabel})²</text>
              <text x={x + 62} y="218" textAnchor="middle" className="senior-svg-small">= {outcome.squaredDeviationLabel}</text>
              <text x={x + 62} y="252" textAnchor="middle" className="senior-svg-label">× 1/6</text>
              <text x={x + 62} y="278" textAnchor="middle" className="senior-svg-small">= {outcome.contributionLabel}</text>
            </g>
          );
        })}
        <text x="28" y="330" className="senior-svg-label">逐项进度：已加入 {completedTermCount}/{model.totalOutcomeCount} 项（当前结果 x={currentOutcome.value}）</text>
        <text x="28" y="354" className="senior-svg-small">累计方差 = {completedExpression} = {completedNumerator}/24 = {completedVariance} 点数²</text>
        <text x="28" y="382" className="senior-svg-label">完整：Var(X)=35/12≈{formatApprox(model.variance)} 点数²；σ=√(35/12)≈{formatApprox(model.standardDeviation)} 点数</text>
        <text x="28" y="408" className="senior-svg-caption">方差保留平方单位；标准差开平方后回到点数单位</text>
      </svg>
      <div className="senior-animation-readout fair-die-variance-readout" aria-live="polite">
        <span>理论均值<strong>μ = 3.5 点</strong><strong>六个结果各有概率 1/6</strong></span>
        <span>当前平方偏差<strong>已加入 {completedTermCount}/6 项</strong><strong>每项为 (x−μ)²P(X=x)</strong></span>
        <span>累计方差<strong>{completedNumerator}/24 = {completedVariance} 点数²</strong><strong>完整为 35/12 ≈ {formatApprox(model.variance)}</strong></span>
        <span>末端标准差<strong>σ = √(35/12) ≈ {formatApprox(model.standardDeviation)} 点数</strong><strong>σ=√Var(X)</strong></span>
      </div>
      <p className="senior-animation-note">这是公平六面骰理论离散分布的方差与标准差；动画只按固定六个结果逐项累加，不模拟随机投掷、实测频率或有限样本估计，也不使用正态分布或 68% 规则。</p>
    </div>
  );
}
