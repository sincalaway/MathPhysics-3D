import { hypergeometricUrnRedCountDistribution } from '../lib/hypergeometricUrnRedCount';
import type { AnimationProps } from './types';

const clampProgress = (value: number) => Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));

export default function SeniorHypergeometricUrnRedCountAnimation({ progress }: AnimationProps) {
  const model = hypergeometricUrnRedCountDistribution();
  const currentIndex = Math.min(model.totalOutcomeCount - 1, Math.floor(clampProgress(progress) * model.totalOutcomeCount));
  const currentSample = model.sampleSpace[currentIndex]!;
  const currentGroup = model.outcomes.find((outcome) => outcome.value === currentSample.redCount)!;
  const currentPairLabel = currentSample.balls.map((ball) => ball.label).join(' + ');
  const accessibleLabel = `固定 3 个不同红球和 2 个不同蓝球，无放回随机抽取 2 球并忽略顺序。十个等可能无序球对中，X 为红球数；X=0、1、2 的计数分别为 1、6、3，概率分别为 1/10、6/10、3/10，总和为 1。当前球对：${currentPairLabel}，X=${currentSample.redCount}，概率质量 ${currentGroup.probabilityLabel}。`;
  const centers = [170, 510, 850] as const;

  return (
    <div className="senior-animation-stage hypergeometric-urn-stage" role="region" aria-label="无放回抽球红球数超几何分布动画，可横向滚动查看；聚焦后使用左右方向键" tabIndex={0} data-testid="hypergeometric-urn-stage" data-current-index={currentIndex} data-current-value={currentSample.redCount} data-current-pair={currentSample.id}>
      <svg className="senior-svg hypergeometric-urn-svg" viewBox="0 0 1020 520" role="img" aria-label={accessibleLabel}>
        <text x="32" y="34" className="senior-svg-kicker">3 红 2 蓝 · 无放回抽 2 球 · 红球数随机变量 X</text>
        <text x="32" y="60" className="senior-svg-small">忽略顺序后共有 C(5,2)=10 个等可能球对　·　播放进度逐项浏览，不进行随机抽样</text>
        {model.outcomes.map((outcome) => {
          const center = centers[outcome.value];
          const members = model.sampleSpace.filter((sample) => sample.redCount === outcome.value);
          const columns = members.length === 6 ? 2 : 1;
          const tileWidth = columns === 2 ? 128 : 142;
          const gap = 10;
          const totalWidth = columns * tileWidth + (columns - 1) * gap;
          const isCurrentGroup = outcome.value === currentSample.redCount;
          const barHeight = outcome.probability * 183;
          const barY = 438 - barHeight;
          return (
            <g key={outcome.value} data-distribution-value={outcome.value} data-favorable-count={outcome.favorableCount} data-probability={outcome.probabilityLabel}>
              <rect x={center - 145} y="82" width="290" height="382" rx="16" fill={isCurrentGroup ? '#202f3c' : '#17222e'} stroke={isCurrentGroup ? '#72dbc2' : '#425466'} strokeWidth={isCurrentGroup ? 2.5 : 1.5} />
              <text x={center} y="108" textAnchor="middle" className="senior-svg-label">X = {outcome.value}</text>
              <text x={center} y="132" textAnchor="middle" className="senior-svg-small">{outcome.favorableCount} 个球对　·　P(X={outcome.value}) = {outcome.probabilityLabel}</text>
              {members.map((sample, index) => {
                const column = index % columns;
                const row = Math.floor(index / columns);
                const x = center - totalWidth / 2 + column * (tileWidth + gap);
                const y = 151 + row * 40;
                const selected = sample.id === currentSample.id;
                const tileLabel = sample.balls.map((ball) => ball.label).join(' + ');
                return (
                  <g key={sample.id} data-urn-outcome={sample.id} data-red-count={sample.redCount} data-current-outcome={selected}>
                    <rect x={x} y={y} width={tileWidth} height="32" rx="7" fill={selected ? '#765626' : '#243a51'} stroke={selected ? '#ffffff' : '#70d8c0'} strokeWidth={selected ? 3 : 1.25} />
                    <text x={x + tileWidth / 2} y={y + 21} textAnchor="middle" className="senior-svg-small">{tileLabel}</text>
                  </g>
                );
              })}
              <line x1={center - 68} y1="438" x2={center + 68} y2="438" stroke="#8190a0" strokeWidth="1" />
              <rect x={center - 40} y={barY} width="80" height={barHeight} rx="6" fill={isCurrentGroup ? '#72dbc2' : '#557da2'} />
              <text x={center} y={Math.max(275, barY - 10)} textAnchor="middle" className="senior-svg-small">{outcome.probabilityLabel}</text>
            </g>
          );
        })}
        <text x="32" y="488" className="senior-svg-label">P(X=x) = C(3,x)C(2,2−x) / C(5,2)，x=0,1,2</text>
        <text x="32" y="510" className="senior-svg-small">当前：{currentPairLabel} → X={currentSample.redCount}　·　1/10 + 6/10 + 3/10 = 1</text>
      </svg>
      <div className="senior-animation-readout hypergeometric-urn-readout" aria-live="polite">
        <span>样本空间 Ω<strong>|Ω| = {model.totalOutcomeCount}</strong><strong>等可能无序球对</strong></span>
        <span>当前球对<strong>{currentPairLabel}</strong><strong>X = {currentSample.redCount}</strong></span>
        <span>当前概率质量<strong>P(X={currentSample.redCount}) = {currentGroup.probabilityLabel}</strong><strong>有利球对 {currentGroup.favorableCount}/{model.totalOutcomeCount}</strong></span>
        <span>分布总和<strong>{model.totalProbabilityLabel}</strong><strong>计数 1、6、3</strong></span>
      </div>
      <p className="senior-animation-note">固定总体为 3 红、2 蓝，抽取量为 2，且不放回；动画枚举等可能的理论组合，不代表实验频率。若总体数量、抽取量或抽取机制变化，需重新计算，本主题不作任意参数推广。</p>
    </div>
  );
}
