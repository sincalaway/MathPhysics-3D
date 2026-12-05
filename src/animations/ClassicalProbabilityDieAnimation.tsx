import { fairDieAtLeastProbability } from '../lib/classicalProbability';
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

export default function ClassicalProbabilityDieAnimation({ params, progress }: AnimationProps) {
  const rawThreshold = Number.isFinite(params.threshold) ? Math.round(params.threshold) : 5;
  const threshold = Math.min(6, Math.max(1, rawThreshold));
  const result = fairDieAtLeastProbability(threshold);
  const currentOutcome = Math.min(5, Math.floor(clampProgress(progress) * 6)) + 1;
  const eventLabel = `{${result.eventOutcomes.join(', ')}}`;
  const probability = `${result.favorableCount}/${result.totalCount} = ${result.reducedFraction}`;
  const accessibleLabel = `公平六面骰古典概率；样本空间为 1、2、3、4、5、6；事件是点数至少为 ${threshold}，有利结果 ${eventLabel}；${result.favorableCount} 个有利结果共 6 个等可能结果，概率 ${probability}；当前进度正在核查结果 ${currentOutcome}`;

  return (
    <div className="senior-animation-stage classical-probability-stage" role="region" aria-label="公平六面骰概率动画，可横向滚动查看；聚焦后使用左右方向键" tabIndex={0}>
      <svg className="senior-svg" viewBox="0 0 720 320" role="img" aria-label={accessibleLabel}>
        <text x="36" y="40" className="senior-svg-kicker">等可能样本空间 Ω = {'{1, 2, 3, 4, 5, 6}'} · 公平六面骰</text>
        {result.sampleSpace.map((outcome, index) => {
          const x = 38 + index * 108;
          const isFavorable = result.eventOutcomes.includes(outcome);
          const isCurrent = outcome === currentOutcome;
          return (
            <g key={outcome} data-outcome={outcome} data-favorable={isFavorable}>
              <rect
                className={isFavorable ? 'classical-probability-face favorable' : 'classical-probability-face'}
                data-favorable={isFavorable}
                x={x}
                y="78"
                width="82"
                height="94"
                rx="14"
                fill={isFavorable ? '#194f49' : '#182534'}
                stroke={isCurrent ? '#f0c66f' : isFavorable ? '#70d8c0' : '#53677b'}
                strokeWidth={isCurrent ? 4 : 2}
              />
              {PIPS[outcome].map(([column, row], pipIndex) => (
                <circle key={pipIndex} cx={x + 41 + column * 20} cy={125 + row * 24} r="5.5" fill={isFavorable ? '#b9fff0' : '#d4deea'} />
              ))}
              <text x={x + 41} y="202" textAnchor="middle" className="senior-svg-label">{outcome}</text>
              {isFavorable && <text x={x + 41} y="226" textAnchor="middle" className="senior-svg-small">有利</text>}
            </g>
          );
        })}
        <text x="36" y="268" className="senior-svg-label">A = {'{x ∈ Ω : x ≥ '}{threshold}{'}'} · 当前逐项核查到结果 {currentOutcome}/6</text>
        <text x="36" y="294" className="senior-svg-small">金色边框随动画进度移动；绿色骰面是事件 A 的全部有利结果</text>
      </svg>
      <div className="senior-animation-readout classical-probability-readout">
        <span>样本空间 Ω<strong>{'{1, 2, 3, 4, 5, 6}'}</strong></span>
        <span>事件 A（点数 ≥ {threshold}）<strong>{eventLabel}</strong></span>
        <span>有利结果数 / 总数<strong>{result.favorableCount} / 6</strong></span>
        <span>事件概率 P(A)<strong>{probability}</strong></span>
      </div>
      <p className="senior-animation-note">只有六个结果等可能时，才能用有利结果数除以样本空间总数。图示枚举理论结果，不是实际掷骰或重复试验频率。</p>
    </div>
  );
}
