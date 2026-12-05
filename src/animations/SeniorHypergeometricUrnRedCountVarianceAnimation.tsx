import { hypergeometricUrnRedCountVarianceModel } from '../lib/hypergeometricUrnRedCountVariance';
import type { AnimationProps } from './types';

const clampProgress = (value: number) => Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));

export default function SeniorHypergeometricUrnRedCountVarianceAnimation({ progress }: AnimationProps) {
  const model = hypergeometricUrnRedCountVarianceModel();
  const normalizedProgress = clampProgress(progress);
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
  const accessibleLabel = `固定 3 红 2 蓝、无放回抽 2 球，红球数 X 的均值为 6/5。方差按平方离差乘概率求和：${accessibleTerms}。方差为 90/250=9/25=0.36，标准差为 3/5=0.6 个红球；0.6 不是单次抽取结果。当前已累计${completedContributionCount}项，方差分子${cumulativeNumerator}/250，累计值${cumulativeLabel}。`;
  const centers = [170, 510, 850] as const;
  const cardWidth = 292;
  const cardX = (center: number) => center - cardWidth / 2;
  const baseline = 432;
  const barHeight = (numerator: number) => (numerator / 48) * 72;

  return (
    <div
      className="senior-animation-stage hypergeometric-variance-stage"
      role="region"
      aria-label="无放回抽球红球数方差与标准差动画：逐项累积三个平方离差贡献；聚焦后使用左右方向键横向查看"
      tabIndex={0}
      data-testid="hypergeometric-variance-stage"
      data-completed-contribution-count={completedContributionCount}
      data-cumulative-variance-numerator={cumulativeNumerator}
      data-current-value={currentOutcome.value}
      data-current-probability={currentOutcome.probabilityLabel}
      data-final-variance={model.variance}
      data-final-standard-deviation={model.standardDeviation}
    >
      <svg className="senior-svg hypergeometric-variance-svg" viewBox="0 0 1020 565" role="img" aria-label={accessibleLabel}>
        <text x="30" y="32" className="senior-svg-kicker">3 红 2 蓝 · 无放回抽 2 球 · Var(X) = Σₓ (x − 6/5)²P(X=x)</text>
        <text x="30" y="57" className="senior-svg-small">沿用均值 6/5 与十个等可能球对；逐项累加平方离差的概率加权贡献</text>
        {model.outcomes.map((outcome, index) => {
          const center = centers[index]!;
          const members = model.sampleSpace.filter((sample) => sample.redCount === outcome.value);
          const isCurrent = index === currentIndex && completedContributionCount < model.outcomes.length;
          const isCompleted = index < completedContributionCount;
          const tileWidth = 80;
          const tileGap = 5;
          const rowCount = Math.ceil(members.length / 3);
          const top = 82;
          const contributionHeight = barHeight(outcome.varianceContributionNumerator);
          const barTop = baseline - contributionHeight;
          const firstTermY = 151 + rowCount * 40 + 16;
          return (
            <g
              key={outcome.value}
              data-variance-value={outcome.value}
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
              <text x={center} y={firstTermY} textAnchor="middle" className="senior-svg-small">偏差平方：({outcome.deviationLabel.split(' = ')[0]})² = {outcome.squaredDeviationLabel}</text>
              <text x={center} y={firstTermY + 17} textAnchor="middle" className="senior-svg-small">方差项：{outcome.squaredDeviationLabel} × {outcome.probabilityLabel} = {outcome.rawVarianceContributionLabel}</text>
              <line x1={center - 72} y1={baseline} x2={center + 72} y2={baseline} stroke="#8190a0" strokeWidth="1" />
              <rect x={center - 36} y={barTop} width="72" height={Math.max(2, contributionHeight)} rx="5" fill={isCurrent ? '#e7b34f' : isCompleted ? '#67cfb7' : '#7790a7'} opacity={isCurrent || isCompleted ? 0.9 : 0.45} />
              <text x={center} y={barTop - 8} textAnchor="middle" className="senior-svg-small">贡献 {outcome.varianceContributionLabel}</text>
              <text x={center} y="456" textAnchor="middle" className="senior-svg-small">累计 Σ = {outcome.cumulativeVarianceContributionLabel}</text>
            </g>
          );
        })}
        <text x="30" y="484" className="senior-svg-label">当前项：x={currentOutcome.value}，平方离差贡献 {currentOutcome.rawVarianceContributionLabel} = {currentOutcome.varianceContributionLabel}</text>
        <text x="30" y="511" className="senior-svg-small">已累计 {completedContributionCount}/3 项：{cumulativeNumerator}/250 = {cumulativeLabel}；最终 Var(X) = {model.varianceLabel}</text>
        <text x="30" y="538" className="senior-svg-small">标准差 σₓ = {model.standardDeviationLabel} 个红球；0.6 不是单次抽取结果，X 只取 0、1、2</text>
      </svg>
      <div className="senior-animation-readout hypergeometric-variance-readout" data-testid="hypergeometric-variance-readout" aria-live="polite">
        <span>固定均值<strong>E(X) = {model.expectedValueLabel}</strong><strong>沿用前置概率分布</strong></span>
        <span>当前偏差<strong>x = {currentOutcome.value}</strong><strong>{currentOutcome.deviationLabel}</strong></span>
        <span>方差累计<strong>{completedContributionCount}/3 项</strong><strong>{cumulativeNumerator}/250 = {cumulativeLabel}</strong></span>
        <span>最终结果<strong>Var(X) = {model.varianceLabel}</strong><strong>σₓ = {model.standardDeviationLabel}</strong></span>
      </div>
      <p className="senior-animation-note">十个球对仍按红球数 X 分为 0、1、2 三组；逐项计算 (x−6/5)²P(X=x)，再求和并开平方。方差和标准差是固定理论分布的描述，不是样本估计或抽样模拟；本专题不改变既有期望值主题的范围。</p>
    </div>
  );
}
