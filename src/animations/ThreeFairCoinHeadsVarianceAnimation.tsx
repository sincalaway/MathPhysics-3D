import { threeFairCoinHeadsVarianceModel } from '../lib/threeFairCoinHeadsVariance';
import type { AnimationProps } from './types';

const clamp = (value: number) => Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));

export default function ThreeFairCoinHeadsVarianceAnimation({ progress }: AnimationProps) {
  const model = threeFairCoinHeadsVarianceModel();
  const normalizedProgress = clamp(progress);
  const completedContributionCount = Math.floor(normalizedProgress * model.outcomes.length + Number.EPSILON);
  const currentIndex = Math.min(model.outcomes.length - 1, Math.floor(normalizedProgress * model.outcomes.length));
  const currentOutcome = model.outcomes[currentIndex]!;
  const lastCompleted = completedContributionCount > 0 ? model.outcomes[completedContributionCount - 1]! : null;
  const cumulativeNumerator = lastCompleted?.cumulativeVarianceContributionNumerator ?? 0;
  const cumulativeRawLabel = lastCompleted?.cumulativeRawVarianceContributionLabel ?? '0/32';
  const cumulativeLabel = lastCompleted?.cumulativeVarianceContributionLabel ?? '0';
  const accessibleTerms = model.outcomes.map((outcome) => (
    `X=${outcome.value}，有利序列${outcome.favorableCount}个，概率${outcome.probabilityLabel}，偏差${outcome.deviationLabel}，平方偏差${outcome.squaredDeviationLabel}，方差贡献${outcome.rawVarianceContributionLabel}即${outcome.varianceContributionLabel}，累计${outcome.cumulativeRawVarianceContributionLabel}`
  )).join('；');
  const accessibleLabel = `三次独立公平抛硬币正面次数的理论方差与标准差。固定 n=3、p=1/2；${accessibleTerms}。理论均值 E(X)=3/2=1.5，位于 X=1 与 X=2 之间，不是一次可能结果。方差为 24/32=3/4=0.75 次平方，二项公式交叉核验 3×1/2×1/2=3/4，标准差为 √3/2≈0.8660 次；标准差不是单次结果。当前已累计${completedContributionCount}项，累计方差贡献${cumulativeRawLabel}。`;
  const centers = [145, 395, 645, 895] as const;
  const cardWidth = 224;
  const cardX = (center: number) => center - cardWidth / 2;
  const baseline = 356;
  const barHeight = (numerator: number) => numerator * 7;

  return (
    <div
      className="senior-animation-stage three-fair-coin-variance-stage"
      role="region"
      aria-label="三次公平抛硬币正面次数方差与标准差动画：逐项累加四组平方离差贡献；聚焦后使用左右方向键横向查看"
      tabIndex={0}
      data-testid="three-fair-coin-variance-stage"
      data-completed-contribution-count={completedContributionCount}
      data-cumulative-variance-numerator={cumulativeNumerator}
      data-current-heads-count={currentOutcome.value}
      data-final-variance={model.variance}
      data-final-standard-deviation={model.standardDeviation}
    >
      <svg className="senior-svg three-fair-coin-variance-svg" viewBox="0 0 1040 520" role="img" aria-label={accessibleLabel}>
        <text x="28" y="32" className="senior-svg-kicker">三次独立公平抛硬币 · Var(X) = Σₓ (x − 3/2)²P(X=x)</text>
        <text x="28" y="57" className="senior-svg-small">固定 n=3、p=1/2 · 8 个有序结果等可能 · X 的概率为 1/8、3/8、3/8、1/8</text>
        <text x="520" y="80" textAnchor="middle" className="senior-svg-small">理论均值 E(X)=3/2=1.5（非单次取值）</text>
        <line x1="520" y1="89" x2="520" y2={baseline} stroke="#e7b34f" strokeWidth="2" strokeDasharray="6 5" opacity="0.8" />
        <circle cx="520" cy="91" r="5" fill="#e7b34f" />
        {model.outcomes.map((outcome, index) => {
          const center = centers[index]!;
          const members = model.sampleSpace.filter((sample) => sample.heads === outcome.value);
          const isCurrent = index === currentIndex && completedContributionCount < model.outcomes.length;
          const isCompleted = index < completedContributionCount;
          const contributionHeight = barHeight(outcome.varianceContributionNumerator);
          const barTop = baseline - contributionHeight;
          const tileWidth = members.length === 1 ? 74 : 58;
          const tileGap = 4;
          const startX = center - (members.length * tileWidth + (members.length - 1) * tileGap) / 2;
          return (
            <g
              key={outcome.value}
              data-variance-heads={outcome.value}
              data-favorable-count={outcome.favorableCount}
              data-probability={outcome.probabilityLabel}
              data-deviation={outcome.deviationLabel}
              data-squared-deviation={outcome.squaredDeviationLabel}
              data-raw-variance-contribution={outcome.rawVarianceContributionLabel}
              data-variance-contribution={outcome.varianceContributionLabel}
              data-cumulative-variance-contribution={outcome.cumulativeVarianceContributionLabel}
              data-completed={isCompleted}
              data-current={isCurrent}
            >
              <rect x={cardX(center)} y="91" width={cardWidth} height="318" rx="14" fill={isCurrent ? '#202f3c' : '#17222e'} stroke={isCurrent ? '#72dbc2' : '#425466'} strokeWidth={isCurrent ? 2.5 : 1.5} />
              <text x={center} y="118" textAnchor="middle" className="senior-svg-label">X = {outcome.value}</text>
              <text x={center} y="142" textAnchor="middle" className="senior-svg-small">{outcome.favorableCount} 个序列 · P(X={outcome.value}) = {outcome.probabilityLabel}</text>
              {members.map((sample, sampleIndex) => {
                const x = startX + sampleIndex * (tileWidth + tileGap);
                return (
                  <g key={sample.id} data-coin-outcome={sample.id} data-heads={sample.heads}>
                    <rect x={x} y="158" width={tileWidth} height="34" rx="7" fill={isCompleted ? '#18534d' : '#243a51'} stroke={isCompleted ? '#70d8c0' : '#607387'} />
                    <text x={x + tileWidth / 2} y="180" textAnchor="middle" className="senior-svg-small">{sample.id}</text>
                  </g>
                );
              })}
              <text x={center} y="220" textAnchor="middle" className="senior-svg-small">偏差：{outcome.deviationLabel}</text>
              <text x={center} y="244" textAnchor="middle" className="senior-svg-small">平方偏差：(x−μ)² = {outcome.squaredDeviationLabel}</text>
              <text x={center} y="268" textAnchor="middle" className="senior-svg-small">方差项：{outcome.squaredDeviationLabel} × {outcome.probabilityLabel} = {outcome.rawVarianceContributionLabel}</text>
              <line x1={center - 76} y1={baseline} x2={center + 76} y2={baseline} stroke="#8190a0" strokeWidth="1" />
              <rect x={center - 31} y={barTop} width="62" height={Math.max(2, contributionHeight)} rx="5" fill={isCurrent ? '#e7b34f' : isCompleted ? '#67cfb7' : '#7790a7'} opacity={isCurrent || isCompleted ? 0.92 : 0.45} />
              <text x={center} y={barTop - 8} textAnchor="middle" className="senior-svg-small">贡献 {outcome.varianceContributionLabel}</text>
              <text x={center} y="385" textAnchor="middle" className="senior-svg-small">累计 {outcome.cumulativeRawVarianceContributionLabel} = {outcome.cumulativeVarianceContributionLabel}</text>
            </g>
          );
        })}
        <text x="28" y="443" className="senior-svg-label">当前项：X={currentOutcome.value}，{currentOutcome.squaredDeviationLabel} × {currentOutcome.probabilityLabel} = {currentOutcome.rawVarianceContributionLabel}</text>
        <text x="28" y="470" className="senior-svg-small">已累计 {completedContributionCount}/4 项：{cumulativeRawLabel} = {cumulativeLabel}；最终 Var(X) = {model.varianceLabel}</text>
        <text x="28" y="497" className="senior-svg-small">二项公式核验：{model.binomialVarianceLabel}；σₓ = {model.standardDeviationLabel}，理论标准差不是单次结果</text>
      </svg>
      <div className="senior-animation-readout three-fair-coin-variance-readout" data-testid="three-fair-coin-variance-readout" aria-live="polite">
        <span>固定模型<strong>n = 3，p = 1/2</strong><strong>E(X) = {model.meanLabel}</strong></span>
        <span>当前分组<strong>X = {currentOutcome.value}</strong><strong>P(X={currentOutcome.value}) = {currentOutcome.probabilityLabel}</strong></span>
        <span>方差累计<strong>{completedContributionCount}/4 项 · {cumulativeRawLabel}</strong><strong>{cumulativeLabel}</strong></span>
        <span>最终结果<strong>Var(X) = {model.varianceLabel}</strong><strong>σₓ = {model.standardDeviationLabel}</strong></span>
      </div>
      <p className="senior-animation-note">沿用固定三次独立公平投掷的理论概率分布，逐项累加平方离差贡献；均值 1.5 和标准差约 0.8660 都不是单次可取的正面数，本动画不模拟实测投掷。</p>
    </div>
  );
}
