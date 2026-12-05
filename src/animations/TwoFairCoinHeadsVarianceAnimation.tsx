import { twoFairCoinHeadsVarianceModel } from '../lib/twoFairCoinHeadsVariance';
import type { AnimationProps } from './types';

const clamp = (value: number) => Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));

export default function TwoFairCoinHeadsVarianceAnimation({ progress }: AnimationProps) {
  const model = twoFairCoinHeadsVarianceModel();
  const normalizedProgress = clamp(progress);
  const completedContributionCount = Math.floor(normalizedProgress * model.outcomes.length + Number.EPSILON);
  const currentIndex = Math.min(model.outcomes.length - 1, Math.floor(normalizedProgress * model.outcomes.length));
  const currentOutcome = model.outcomes[currentIndex]!;
  const cumulativeNumerator = completedContributionCount === 0
    ? 0
    : model.outcomes[completedContributionCount - 1]!.cumulativeVarianceContributionNumerator;
  const cumulativeLabel = completedContributionCount === 0
    ? '0'
    : model.outcomes[completedContributionCount - 1]!.cumulativeVarianceContributionLabel;
  const accessibleTerms = model.outcomes.map((outcome) => (
    `x=${outcome.value}，概率${outcome.probabilityLabel}，偏差${outcome.deviationLabel}，平方偏差${outcome.squaredDeviationLabel}，方差贡献${outcome.rawVarianceContributionLabel}即${outcome.varianceContributionLabel}，累计${outcome.cumulativeVarianceContributionLabel}`
  )).join('；');
  const accessibleLabel = `两次独立公平投掷，样本空间 Ω={HH, HT, TH, TT}，正面次数 X 的均值为 1。${accessibleTerms}。方差为 2/4=1/2=0.5，二项公式核对为 2×1/2×1/2=1/2，标准差为 √2/2≈0.7071 次；标准差不是单次结果。当前已累计${completedContributionCount}项，累计方差贡献${cumulativeLabel}。`;
  const centers = [160, 460, 760] as const;
  const cardWidth = 270;
  const cardX = (center: number) => center - cardWidth / 2;
  const baseline = 383;
  const barHeight = (numerator: number) => numerator * 62;

  return (
    <div
      className="senior-animation-stage two-fair-coin-variance-stage"
      role="region"
      aria-label="两次公平抛硬币正面次数方差与标准差动画：逐项累加三个平方离差贡献；聚焦后使用左右方向键横向查看"
      tabIndex={0}
      data-testid="two-fair-coin-variance-stage"
      data-completed-contribution-count={completedContributionCount}
      data-cumulative-variance-numerator={cumulativeNumerator}
      data-current-heads-count={currentOutcome.value}
      data-final-variance={model.variance}
      data-final-standard-deviation={model.standardDeviation}
    >
      <svg className="senior-svg two-fair-coin-variance-svg" viewBox="0 0 920 500" role="img" aria-label={accessibleLabel}>
        <text x="28" y="32" className="senior-svg-kicker">两次独立公平抛硬币 · Var(X) = Σₓ (x − 1)²P(X=x)</text>
        <text x="28" y="57" className="senior-svg-small">固定 n=2、p=1/2 · Ω={"{HH, HT, TH, TT}"} · 四个有序结果等可能</text>
        {model.outcomes.map((outcome, index) => {
          const center = centers[index]!;
          const members = model.sampleSpace.filter((sample) => sample.heads === outcome.value);
          const isCurrent = index === currentIndex && completedContributionCount < model.outcomes.length;
          const isCompleted = index < completedContributionCount;
          const contributionHeight = barHeight(outcome.varianceContributionNumerator);
          const barTop = baseline - contributionHeight;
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
              <rect x={cardX(center)} y="80" width={cardWidth} height="286" rx="14" fill={isCurrent ? '#202f3c' : '#17222e'} stroke={isCurrent ? '#72dbc2' : '#425466'} strokeWidth={isCurrent ? 2.5 : 1.5} />
              <text x={center} y="108" textAnchor="middle" className="senior-svg-label">X = {outcome.value}</text>
              <text x={center} y="132" textAnchor="middle" className="senior-svg-small">{outcome.favorableCount} 个结果 · P(X={outcome.value}) = {outcome.probabilityLabel}</text>
              {members.map((sample, sampleIndex) => {
                const tileWidth = 82;
                const tileGap = 8;
                const tileCount = members.length;
                const startX = center - (tileCount * tileWidth + (tileCount - 1) * tileGap) / 2;
                const x = startX + sampleIndex * (tileWidth + tileGap);
                return (
                  <g key={sample.id} data-coin-outcome={sample.id} data-heads={sample.heads}>
                    <rect x={x} y="151" width={tileWidth} height="38" rx="7" fill={isCompleted ? '#18534d' : '#243a51'} stroke={isCompleted ? '#70d8c0' : '#607387'} />
                    <text x={x + tileWidth / 2} y="176" textAnchor="middle" className="senior-svg-small">{sample.id}</text>
                  </g>
                );
              })}
              <text x={center} y="220" textAnchor="middle" className="senior-svg-small">偏差：{outcome.deviationLabel}</text>
              <text x={center} y="244" textAnchor="middle" className="senior-svg-small">方差项：({outcome.deviationLabel.split(' = ')[0]})² × {outcome.probabilityLabel}</text>
              <line x1={center - 72} y1={baseline} x2={center + 72} y2={baseline} stroke="#8190a0" strokeWidth="1" />
              <rect x={center - 32} y={barTop} width="64" height={Math.max(2, contributionHeight)} rx="5" fill={isCurrent ? '#e7b34f' : isCompleted ? '#67cfb7' : '#7790a7'} opacity={isCurrent || isCompleted ? 0.9 : 0.45} />
              <text x={center} y={barTop - 8} textAnchor="middle" className="senior-svg-small">贡献 {outcome.varianceContributionLabel}</text>
              <text x={center} y="347" textAnchor="middle" className="senior-svg-small">累计 Σ = {outcome.cumulativeVarianceContributionLabel}</text>
            </g>
          );
        })}
        <text x="28" y="411" className="senior-svg-label">当前项：x={currentOutcome.value}，平方离差贡献 {currentOutcome.rawVarianceContributionLabel} = {currentOutcome.varianceContributionLabel}</text>
        <text x="28" y="438" className="senior-svg-small">已累计 {completedContributionCount}/3 项：{cumulativeNumerator}/4 = {cumulativeLabel}；最终 Var(X) = {model.varianceLabel}</text>
        <text x="28" y="466" className="senior-svg-small">σₓ = {model.standardDeviationLabel} 次；单次正面次数只可能为 0、1、2</text>
      </svg>
      <div className="senior-animation-readout two-fair-coin-variance-readout" data-testid="two-fair-coin-variance-readout" aria-live="polite">
        <span>固定模型<strong>n = 2，p = 1/2</strong><strong>E(X) = {model.meanLabel}</strong></span>
        <span>当前偏差<strong>x = {currentOutcome.value}</strong><strong>{currentOutcome.deviationLabel}</strong></span>
        <span>方差累计<strong>{completedContributionCount}/3 项</strong><strong>{cumulativeNumerator}/4 = {cumulativeLabel}</strong></span>
        <span>最终结果<strong>Var(X) = {model.varianceLabel}</strong><strong>σₓ = {model.standardDeviationLabel}</strong></span>
      </div>
      <p className="senior-animation-note">沿用两次独立公平投掷的理论分布，逐项计算 (x−1)²P(X=x)，再求和并开平方；不模拟实际投掷，也不扩展任意 n 或 p。</p>
    </div>
  );
}
