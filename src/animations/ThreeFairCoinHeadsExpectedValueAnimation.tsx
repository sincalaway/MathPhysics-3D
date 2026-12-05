import { threeFairCoinHeadsExpectedValueModel } from '../lib/threeFairCoinHeadsExpectedValue';
import type { AnimationProps } from './types';

const clamp = (value: number) => Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));

export default function ThreeFairCoinHeadsExpectedValueAnimation({ progress }: AnimationProps) {
  const model = threeFairCoinHeadsExpectedValueModel();
  const normalizedProgress = clamp(progress);
  const completedContributionCount = Math.floor(normalizedProgress * model.outcomes.length + Number.EPSILON);
  const currentIndex = Math.min(model.outcomes.length - 1, Math.floor(normalizedProgress * model.outcomes.length));
  const currentOutcome = model.outcomes[currentIndex]!;
  const lastCompleted = completedContributionCount > 0 ? model.outcomes[completedContributionCount - 1]! : null;
  const cumulativeNumerator = lastCompleted?.cumulativeContributionNumerator ?? 0;
  const cumulativeRawLabel = lastCompleted?.cumulativeRawContributionLabel ?? '0/8';
  const cumulativeLabel = lastCompleted?.cumulativeContributionLabel ?? '0';
  const accessibleTerms = model.outcomes.map((outcome) => (
    `X=${outcome.value}，有利结果${outcome.favorableCount}个，概率${outcome.probabilityLabel}，期望贡献${outcome.value}×${outcome.probabilityLabel}=${outcome.contributionLabel}，累计${outcome.cumulativeRawContributionLabel}`
  )).join('；');
  const accessibleLabel = `三次独立公平抛硬币正面次数 X 的理论期望。固定 n=3、p=1/2；${accessibleTerms}。加权和为 12/8=3/2=1.5 次，并与二项均值 3×1/2=3/2 一致。1.5 是长期理论平均，不是一次投掷中可能出现的正面数。当前已累计${completedContributionCount}项，累计贡献${cumulativeRawLabel}。`;
  const centers = [145, 395, 645, 895] as const;
  const cardWidth = 224;
  const cardX = (center: number) => center - cardWidth / 2;
  const baseline = 363;
  const barHeight = (numerator: number) => numerator * 18;

  return (
    <div
      className="senior-animation-stage three-fair-coin-expectation-stage"
      role="region"
      aria-label="三次公平抛硬币正面次数期望值动画：逐项累计四组加权贡献；聚焦后使用左右方向键横向查看"
      tabIndex={0}
      data-testid="three-coin-expectation-stage"
      data-completed-contribution-count={completedContributionCount}
      data-cumulative-contribution-numerator={cumulativeNumerator}
      data-current-heads-count={currentOutcome.value}
      data-expected-value={model.expectedValue}
    >
      <svg className="senior-svg three-fair-coin-expectation-svg" viewBox="0 0 1040 520" role="img" aria-label={accessibleLabel}>
        <text x="28" y="32" className="senior-svg-kicker">三次独立公平抛硬币 · E(X) = Σₓ xP(X=x)</text>
        <text x="28" y="57" className="senior-svg-small">固定 n=3、p=1/2 · 沿用 8 个有序结果的二项分布</text>
        {model.outcomes.map((outcome, index) => {
          const center = centers[index]!;
          const members = model.sampleSpace.filter((sample) => sample.heads === outcome.value);
          const isCurrent = index === currentIndex && completedContributionCount < model.outcomes.length;
          const isCompleted = index < completedContributionCount;
          const contributionHeight = barHeight(outcome.contributionNumerator);
          const barTop = baseline - contributionHeight;
          const tileWidth = members.length === 1 ? 72 : 60;
          const tileGap = 4;
          const startX = center - (members.length * tileWidth + (members.length - 1) * tileGap) / 2;
          return (
            <g
              key={outcome.value}
              data-expectation-heads={outcome.value}
              data-favorable-count={outcome.favorableCount}
              data-probability={outcome.probabilityLabel}
              data-expectation-contribution={outcome.contributionLabel}
              data-raw-contribution={outcome.rawContributionLabel}
              data-cumulative-contribution={outcome.cumulativeContributionLabel}
              data-cumulative-raw-contribution={outcome.cumulativeRawContributionLabel}
              data-completed={isCompleted}
              data-current={isCurrent}
            >
              <rect x={cardX(center)} y="78" width={cardWidth} height="332" rx="14" fill={isCurrent ? '#202f3c' : '#17222e'} stroke={isCurrent ? '#72dbc2' : '#425466'} strokeWidth={isCurrent ? 2.5 : 1.5} />
              <text x={center} y="108" textAnchor="middle" className="senior-svg-label">X = {outcome.value}</text>
              <text x={center} y="133" textAnchor="middle" className="senior-svg-small">{outcome.favorableCount} 个结果 · P(X={outcome.value}) = {outcome.probabilityLabel}</text>
              {members.map((sample, sampleIndex) => {
                const x = startX + sampleIndex * (tileWidth + tileGap);
                return (
                  <g key={sample.id} data-coin-outcome={sample.id} data-heads={sample.heads}>
                    <rect x={x} y="151" width={tileWidth} height="34" rx="7" fill={isCompleted ? '#18534d' : '#243a51'} stroke={isCompleted ? '#70d8c0' : '#607387'} />
                    <text x={x + tileWidth / 2} y="173" textAnchor="middle" className="senior-svg-small">{sample.id}</text>
                  </g>
                );
              })}
              <text x={center} y="214" textAnchor="middle" className="senior-svg-small">加权项：{outcome.value} × {outcome.probabilityLabel} = {outcome.contributionLabel}</text>
              <line x1={center - 76} y1={baseline} x2={center + 76} y2={baseline} stroke="#8190a0" strokeWidth="1" />
              <rect x={center - 31} y={barTop} width="62" height={Math.max(2, contributionHeight)} rx="5" fill={isCurrent ? '#e7b34f' : isCompleted ? '#67cfb7' : '#7790a7'} opacity={isCurrent || isCompleted ? 0.92 : 0.45} />
              <text x={center} y={barTop - 10} textAnchor="middle" className="senior-svg-small">贡献 {outcome.contributionLabel}</text>
              <text x={center} y="393" textAnchor="middle" className="senior-svg-small">累计 {outcome.cumulativeRawContributionLabel} = {outcome.cumulativeContributionLabel}</text>
            </g>
          );
        })}
        <text x="28" y="445" className="senior-svg-label">当前项：X={currentOutcome.value}，{currentOutcome.value} × {currentOutcome.probabilityLabel} = {currentOutcome.contributionLabel}</text>
        <text x="28" y="472" className="senior-svg-small">已累计 {completedContributionCount}/4 项：{cumulativeRawLabel} = {cumulativeLabel}；最终 E(X) = {model.expectedValueLabel}</text>
        <text x="28" y="499" className="senior-svg-small">二项公式核对：μ=np={model.binomialExpectedValueLabel}；理论长期平均，不是单次结果</text>
      </svg>
      <div className="senior-animation-readout three-coin-expectation-readout" data-testid="three-coin-expectation-readout" aria-live="polite">
        <span>固定模型<strong>n = 3，p = 1/2</strong><strong>E(X) = {model.expectedValueLabel}</strong></span>
        <span>当前分组<strong>X = {currentOutcome.value}</strong><strong>P(X={currentOutcome.value}) = {currentOutcome.probabilityLabel}</strong></span>
        <span>当前贡献<strong>{currentOutcome.value} × {currentOutcome.probabilityLabel}</strong><strong>{currentOutcome.contributionLabel}</strong></span>
        <span>期望累计<strong>{completedContributionCount}/4 项 · {cumulativeRawLabel}</strong><strong>最终 E(X) = 3/2 = 1.5</strong></span>
      </div>
      <p className="senior-animation-note">沿用三次独立公平投币的理论分布逐项做概率加权；1.5 是重复相同模型时的理论平均，不是一次结果，也不代表真实投币频率。</p>
    </div>
  );
}
