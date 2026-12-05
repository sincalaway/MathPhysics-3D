import { hypergeometricUrnRedCountExpectedValueModel } from '../lib/hypergeometricUrnRedCountExpectedValue';
import type { AnimationProps } from './types';

const clampProgress = (value: number) => Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));

export default function SeniorHypergeometricUrnRedCountExpectedValueAnimation({ progress }: AnimationProps) {
  const model = hypergeometricUrnRedCountExpectedValueModel();
  const normalizedProgress = clampProgress(progress);
  const completedContributionCount = Math.floor(normalizedProgress * model.outcomes.length + Number.EPSILON);
  const currentIndex = Math.min(model.outcomes.length - 1, Math.floor(normalizedProgress * model.outcomes.length));
  const currentOutcome = model.outcomes[currentIndex]!;
  const cumulativeNumerator = completedContributionCount === 0
    ? 0
    : model.outcomes[completedContributionCount - 1]!.cumulativeContributionNumerator;
  const cumulativeLabel = completedContributionCount === 0
    ? '0'
    : model.outcomes[completedContributionCount - 1]!.cumulativeContributionLabel;
  const accessibleTerms = model.outcomes.map((outcome) => (
    `x=${outcome.value}，概率${outcome.probabilityLabel}，贡献${outcome.value}×${outcome.probabilityLabel}=${outcome.contributionLabel}，累计${outcome.cumulativeContributionLabel}`
  )).join('；');
  const accessibleLabel = `固定 3 红 2 蓝无放回抽 2 球，X 为抽到的红球数。三个可能值及概率加权贡献：${accessibleTerms}。期望值为12/10=6/5=1.2，超几何均值公式 nK/N=2×3/5=6/5。1.2 是理论平均，不是单次抽取结果。当前已累计${completedContributionCount}项，分子${cumulativeNumerator}/10，累计值${cumulativeLabel}。`;
  const centers = [170, 510, 850] as const;
  const cardWidth = 292;
  const cardX = (center: number) => center - cardWidth / 2;
  const baseline = 414;
  const barHeight = (numerator: number) => (numerator / 6) * 68;

  return (
    <div
      className="senior-animation-stage hypergeometric-expected-stage"
      role="region"
      aria-label="无放回抽球红球数期望值动画：逐项累积三个概率加权贡献；聚焦后使用左右方向键横向查看"
      tabIndex={0}
      data-testid="hypergeometric-expected-stage"
      data-completed-contribution-count={completedContributionCount}
      data-cumulative-contribution-numerator={cumulativeNumerator}
      data-current-value={currentOutcome.value}
      data-current-probability={currentOutcome.probabilityLabel}
      data-final-expected-value={model.expectedValue}
    >
      <svg className="senior-svg hypergeometric-expected-svg" viewBox="0 0 1020 550" role="img" aria-label={accessibleLabel}>
        <text x="30" y="32" className="senior-svg-kicker">3 红 2 蓝 · 无放回抽 2 球 · E(X) = Σₓ xP(X=x)</text>
        <text x="30" y="57" className="senior-svg-small">先看 X=0、1、2 的等可能组合，再逐项累加 xP(X=x)；不模拟随机抽取</text>
        {model.outcomes.map((outcome, index) => {
          const center = centers[index]!;
          const members = model.sampleSpace.filter((sample) => sample.redCount === outcome.value);
          const isCurrent = index === currentIndex && completedContributionCount < model.outcomes.length;
          const isCompleted = index < completedContributionCount;
          const tileWidth = 80;
          const tileGap = 5;
          const rowCount = Math.ceil(members.length / 3);
          const top = 82;
          const contributionHeight = barHeight(outcome.weightedContributionNumerator);
          const barTop = baseline - contributionHeight;
          return (
            <g
              key={outcome.value}
              data-contribution-value={outcome.value}
              data-favorable-count={outcome.favorableCount}
              data-probability={outcome.probabilityLabel}
              data-weighted-contribution={outcome.rawContributionLabel}
              data-contribution={outcome.contributionLabel}
              data-cumulative-contribution={outcome.cumulativeContributionLabel}
              data-completed={isCompleted}
              data-current={isCurrent}
            >
              <rect x={cardX(center)} y={top} width={cardWidth} height="226" rx="15" fill={isCurrent ? '#202f3c' : '#17222e'} stroke={isCurrent ? '#72dbc2' : '#425466'} strokeWidth={isCurrent ? 2.5 : 1.5} />
              <text x={center} y="108" textAnchor="middle" className="senior-svg-label">X = {outcome.value}</text>
              <text x={center} y="131" textAnchor="middle" className="senior-svg-small">{outcome.favorableCount} 个球对 · P(X={outcome.value}) = {outcome.probabilityLabel}</text>
              {members.map((sample, sampleIndex) => {
                const column = sampleIndex % 3;
                const row = Math.floor(sampleIndex / 3);
                const x = center - ((3 * tileWidth + 2 * tileGap) / 2) + column * (tileWidth + tileGap);
                const y = 149 + row * 40;
                const label = sample.balls.map((ball) => ball.label).join('+');
                return (
                  <g key={sample.id} data-urn-outcome={sample.id} data-red-count={sample.redCount}>
                    <rect x={x} y={y} width={tileWidth} height="31" rx="6" fill={isCompleted ? '#18534d' : '#243a51'} stroke={isCompleted ? '#70d8c0' : '#607387'} />
                    <text x={x + tileWidth / 2} y={y + 20} textAnchor="middle" className="senior-svg-small">{label}</text>
                  </g>
                );
              })}
              <text x={center} y={149 + rowCount * 40 + 18} textAnchor="middle" className="senior-svg-small">加权项：{outcome.value} × {outcome.probabilityLabel} = {outcome.rawContributionLabel} = {outcome.contributionLabel}</text>
              <line x1={center - 72} y1={baseline} x2={center + 72} y2={baseline} stroke="#8190a0" strokeWidth="1" />
              <rect x={center - 36} y={barTop} width="72" height={Math.max(2, contributionHeight)} rx="5" fill={isCurrent ? '#e7b34f' : isCompleted ? '#67cfb7' : '#7790a7'} opacity={isCurrent || isCompleted ? 0.9 : 0.45} />
              <text x={center} y={barTop - 8} textAnchor="middle" className="senior-svg-small">贡献 {outcome.contributionLabel}</text>
              <text x={center} y="438" textAnchor="middle" className="senior-svg-small">累计 Σ = {outcome.cumulativeContributionLabel}</text>
            </g>
          );
        })}
        <text x="30" y="474" className="senior-svg-label">当前步骤：x={currentOutcome.value}，概率 {currentOutcome.probabilityLabel}，贡献 {currentOutcome.contributionLabel}</text>
        <text x="30" y="499" className="senior-svg-small">已累计 {completedContributionCount}/3 项：{cumulativeNumerator}/10 = {cumulativeLabel}；总期望 12/10 = 6/5 = 1.2 个红球</text>
        <text x="30" y="525" className="senior-svg-small">核对：超几何均值 nK/N = 2×3/5 = 6/5；1.2 是概率加权平均，不是单次结果</text>
      </svg>
      <div className="senior-animation-readout hypergeometric-expected-readout" data-testid="hypergeometric-expected-readout" aria-live="polite">
        <span>期望定义<strong>E(X) = Σₓ xP(X=x)</strong><strong>按三个可能值加权</strong></span>
        <span>当前加权项<strong>x = {currentOutcome.value}</strong><strong>{currentOutcome.value} × {currentOutcome.probabilityLabel} = {currentOutcome.rawContributionLabel} = {currentOutcome.contributionLabel}</strong></span>
        <span>累计贡献<strong>{completedContributionCount}/3 项</strong><strong>{cumulativeNumerator}/10 = {cumulativeLabel}</strong></span>
        <span>最终核对<strong>ΣxP(X=x) = {model.expectedValueLabel}</strong><strong>{model.directMeanLabel}</strong></span>
      </div>
      <p className="senior-animation-note">十个无序球对按 X=0、1、2 分组后，对红球数乘以对应概率并相加；也可用超几何均值公式 nK/N 核对。理论期望 1.2 不是单次抽取结果；本动画只展示固定 3 红 2 蓝、抽 2 球的精确模型，不模拟抽样或实测频率。</p>
    </div>
  );
}
