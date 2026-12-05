import { fairDieComplementProbability } from '../lib/classicalProbability';
import type { AnimationProps } from './types';

const PIPS: Record<number, Array<[number, number]>> = {
  1: [[0, 0]],
  2: [[-1, -1], [1, 1]],
  3: [[-1, -1], [0, 0], [1, 1]],
  4: [[-1, -1], [1, -1], [-1, 1], [1, 1]],
  5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]],
  6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]],
};

const clampProgress = (value: number) => Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));

export default function ClassicalProbabilityComplementAnimation({ params, progress }: AnimationProps) {
  const rawThreshold = Number.isFinite(params.threshold) ? Math.round(params.threshold) : 5;
  const threshold = Math.min(6, Math.max(1, rawThreshold));
  const result = fairDieComplementProbability(threshold);
  const currentOutcome = Math.min(5, Math.floor(clampProgress(progress) * 6)) + 1;
  const eventLabel = `{${result.eventOutcomes.join(', ')}}`;
  const complementLabel = `{${result.complementOutcomes.join(', ')}}`;
  const eventProbability = `${result.eventFavorableCount}/6 = ${result.eventReducedFraction}`;
  const complementProbability = `${result.complementFavorableCount}/6 = ${result.complementReducedFraction}`;
  const accessibleLabel = `公平六面骰补事件；样本空间 Ω 为 1、2、3、4、5、6；A 是点数至少为 ${threshold}，即 ${eventLabel}；A 的补事件是点数小于 ${threshold}，即 ${complementLabel}；P(A)=${eventProbability}；P(A^c)=${complementProbability}，等于 1−P(A)；A 与 A 的补事件互斥且合起来覆盖全部六个结果；当前进度正在核查结果 ${currentOutcome}`;

  return (
    <div className="senior-animation-stage classical-probability-stage" role="region" aria-label="公平六面骰互补事件动画，可横向滚动查看；聚焦后使用左右方向键" tabIndex={0}>
      <svg className="senior-svg" viewBox="0 0 720 346" role="img" aria-label={accessibleLabel}>
        <text x="36" y="38" className="senior-svg-kicker">互补划分 Ω = A ∪ Aᶜ · 公平六面骰一次投掷</text>
        {result.sampleSpace.map((outcome, index) => {
          const x = 38 + index * 108;
          const inEvent = result.eventOutcomes.includes(outcome);
          const inComplement = result.complementOutcomes.includes(outcome);
          const isCurrent = outcome === currentOutcome;
          const fill = inComplement ? '#194f49' : '#25354a';
          return (
            <g key={outcome} data-outcome={outcome} data-event={inEvent} data-complement={inComplement}>
              <rect
                className={inComplement ? 'classical-probability-face favorable' : 'classical-probability-face'}
                data-event={inEvent}
                data-complement={inComplement}
                x={x}
                y="70"
                width="82"
                height="94"
                rx="14"
                fill={fill}
                stroke={isCurrent ? '#f0c66f' : inComplement ? '#70d8c0' : '#8291a2'}
                strokeWidth={isCurrent ? 4 : 2}
              />
              {PIPS[outcome].map(([column, row], pipIndex) => (
                <circle key={pipIndex} cx={x + 41 + column * 20} cy={117 + row * 24} r="5.5" fill={inComplement ? '#b9fff0' : '#d4deea'} />
              ))}
              <text x={x + 41} y="194" textAnchor="middle" className="senior-svg-label">{outcome}</text>
              <text x={x + 41} y="219" textAnchor="middle" className="senior-svg-small">{inComplement ? 'Aᶜ' : 'A'}</text>
            </g>
          );
        })}
        <text x="36" y="263" className="senior-svg-label">A = {'{x ∈ Ω : x ≥ '}{threshold}{'}'} = {eventLabel}</text>
        <text x="36" y="289" className="senior-svg-label">Aᶜ = {'{x ∈ Ω : x < '}{threshold}{'}'} = {complementLabel}</text>
        <text x="36" y="319" className="senior-svg-small">P(Aᶜ) = 1 − P(A) · 金色边框逐项核查结果；两组互斥且合计覆盖 Ω</text>
      </svg>
      <div className="senior-animation-readout classical-probability-readout complement-probability-readout">
        <span>事件 A（点数 ≥ {threshold}）<strong>{eventLabel}</strong></span>
        <span>补事件 Aᶜ（点数 &lt; {threshold}）<strong>{complementLabel}</strong></span>
        <span>事件概率 P(A)<strong>{eventProbability}</strong></span>
        <span>补事件概率 P(Aᶜ)<strong>{complementProbability}</strong></span>
      </div>
      <p className="senior-animation-note">A 与 Aᶜ 不重叠，且合起来正好是样本空间 Ω；因此 P(Aᶜ)=1−P(A)。补事件公式适用于一般概率模型；本动画以结果个数计算概率只适用于所设公平六面骰的等可能模型。枚举的是理论结果，不是实测频率。</p>
    </div>
  );
}
