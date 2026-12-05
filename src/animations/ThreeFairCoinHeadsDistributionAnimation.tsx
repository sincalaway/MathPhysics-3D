import { threeFairCoinHeadsDistribution } from '../lib/threeFairCoinHeadsDistribution';
import type { AnimationProps } from './types';

const clamp = (value: number) => Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));

export default function ThreeFairCoinHeadsDistributionAnimation({ progress }: AnimationProps) {
  const model = threeFairCoinHeadsDistribution();
  const currentIndex = Math.min(3, Math.floor(clamp(progress) * 4));
  const current = model.outcomes[currentIndex];
  const accessibleLabel = `三次独立公平抛硬币正面次数 X 的离散概率分布。样本空间有八个有序结果，每个为 1/8。X=0、1、2、3 的计数分别为 1、3、3、1，概率分别为 1/8、3/8、3/8、1/8。P(X=k)=C(3,k)(1/2)^3。当前显示 X=${current.value}，P(X=${current.value})=${current.probabilityLabel}`;
  return (
    <div className="senior-animation-stage three-coin-heads-stage" role="region" aria-label="三次公平抛硬币正面次数分布动画，可横向滚动查看；聚焦后使用左右方向键" tabIndex={0} data-testid="three-coin-heads-stage" data-current-value={current.value}>
      <svg className="senior-svg three-coin-heads-svg" viewBox="0 0 980 460" role="img" aria-label={accessibleLabel}>
        <text x="32" y="32" className="senior-svg-kicker">三次公平抛硬币 · 正面次数随机变量 X</text>
        <text x="32" y="58" className="senior-svg-small">8 个有序结果各 1/8　·　H=正面，T=反面</text>
        <text x="32" y="94" className="senior-svg-label">样本空间按 X=正面次数分组</text>
        {model.outcomes.map((outcome, index) => {
          const x = 35 + index * 235;
          const height = outcome.probability * 220;
          const y = 330 - height;
          const isCurrent = index === currentIndex;
          const members = model.sampleSpace.filter((entry) => entry.heads === outcome.value).map((entry) => entry.id).join('、');
          return <g key={outcome.value} data-distribution-value={outcome.value} data-favorable-count={outcome.favorableCount} data-probability={outcome.probabilityLabel}>
            <rect x={x} y={y} width="175" height={height} rx="10" fill={isCurrent ? '#765626' : '#243a51'} stroke={isCurrent ? '#ffffff' : '#70d8c0'} strokeWidth={isCurrent ? 4 : 2} />
            <text x={x + 87} y="355" textAnchor="middle" className="senior-svg-label">X={outcome.value}</text>
            <text x={x + 87} y={y - 16} textAnchor="middle" className="senior-svg-label">{outcome.probabilityLabel}</text>
            <text x={x + 87} y="380" textAnchor="middle" className="senior-svg-small">{members}</text>
            <text x={x + 87} y="402" textAnchor="middle" className="senior-svg-small">计数 {outcome.favorableCount}</text>
          </g>;
        })}
        <text x="32" y="442" className="senior-svg-small">P(X=k)=C(3,k)(1/2)^3　·　当前：X={current.value}　·　理论模型，不是实测频率</text>
      </svg>
      <div className="senior-animation-readout three-coin-heads-readout" aria-live="polite">
        <span>样本空间 Ω<strong>|Ω| = 8</strong><strong>每个结果 1/8</strong></span>
        <span>当前分组<strong>X = {current.value}</strong><strong>计数 {current.favorableCount}</strong></span>
        <span>概率质量<strong>P(X={current.value}) = {current.probabilityLabel}</strong><strong>{current.binomialLabel}</strong></span>
        <span>总和<strong>{model.totalProbabilityLabel}</strong><strong>计数 1、3、3、1</strong></span>
      </div>
      <p className="senior-animation-note">这里固定 n=3、p=1/2；公平性和三次独立性是模型前提。动画按理论样本空间计数，不进行随机抽样，也不把本例映射为某个中国教材年级。</p>
    </div>
  );
}
