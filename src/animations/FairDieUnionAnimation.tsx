import { FAIR_DIE_UNION_PRESETS, fairDieUnionProbability } from '../lib/fairDieUnion';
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
const clampPreset = (value: number) => {
  const rounded = Number.isFinite(value) ? Math.round(value) : 0;
  return Math.max(0, Math.min(3, rounded));
};

const formatSet = (values: number[]) => `{${values.join(', ')}}`;

export default function FairDieUnionAnimation({ params, progress }: AnimationProps) {
  const presetIndex = clampPreset(params.preset);
  // Keep the agreed preset export part of the component contract; the calculation result is authoritative.
  const presetDefinition = FAIR_DIE_UNION_PRESETS[presetIndex];
  const result = fairDieUnionProbability(presetIndex);
  const currentOutcome = Math.min(5, Math.floor(clampProgress(progress) * 6)) + 1;
  const categoryFor = (outcome: number) => {
    const inA = result.a.includes(outcome);
    const inB = result.b.includes(outcome);
    if (inA && inB) return 'intersection';
    if (inA) return 'a-only';
    if (inB) return 'b-only';
    return 'outside';
  };
  const categoryLabel: Record<string, string> = {
    'a-only': '仅 A',
    'b-only': '仅 B',
    intersection: 'A∩B',
    outside: '并集外',
  };
  const probability = (count: number, fraction: string) => `${count}/6 = ${fraction}`;
  const accessibleLabel = `公平六面骰事件并集与加法法则；样本空间 Ω 为 1、2、3、4、5、6；A=${formatSet(result.a)}，B=${formatSet(result.b)}；A∩B=${formatSet(result.intersection)}，A∪B=${formatSet(result.union)}；P(A)=${probability(result.aCount, result.aReducedFraction)}；P(B)=${probability(result.bCount, result.bReducedFraction)}；P(A∩B)=${probability(result.intersectionCount, result.intersectionReducedFraction)}；P(A∪B)=${probability(result.unionCount, result.unionReducedFraction)}；${result.mutuallyExclusive ? 'A 与 B 互斥，可简化为 P(A∪B)=P(A)+P(B)' : 'A 与 B 不互斥，不能省略交集项'}；当前进度正在核查结果 ${currentOutcome}`;

  return (
    <div className="senior-animation-stage fair-die-union-stage" role="region" aria-label="公平六面骰事件并集动画，可横向滚动查看；聚焦后使用左右方向键" tabIndex={0} data-preset={presetIndex} data-preset-defined={Boolean(presetDefinition)}>
      <svg className="senior-svg" viewBox="0 0 720 382" role="img" aria-label={accessibleLabel}>
        <text x="36" y="38" className="senior-svg-kicker">事件并集与加法法则 · 公平六面骰一次投掷</text>
        {result.sampleSpace.map((outcome, index) => {
          const category = categoryFor(outcome);
          const isCurrent = outcome === currentOutcome;
          const colors: Record<string, { fill: string; pip: string; stroke: string }> = {
            'a-only': { fill: '#194f49', pip: '#b9fff0', stroke: '#70d8c0' },
            'b-only': { fill: '#493b68', pip: '#eadcff', stroke: '#b99bea' },
            intersection: { fill: '#805a28', pip: '#ffe8ad', stroke: '#f0c66f' },
            outside: { fill: '#25354a', pip: '#d4deea', stroke: '#8291a2' },
          };
          const color = colors[category];
          const x = 38 + index * 108;
          return (
            <g key={outcome} data-outcome={outcome} data-category={category} data-in-a={result.a.includes(outcome)} data-in-b={result.b.includes(outcome)}>
              <rect className={`fair-die-union-face ${category}`} data-category={category} x={x} y="70" width="82" height="94" rx="14" fill={color.fill} stroke={isCurrent ? '#ffffff' : color.stroke} strokeWidth={isCurrent ? 4 : 2} />
              {PIPS[outcome].map(([column, row], pipIndex) => <circle key={pipIndex} cx={x + 41 + column * 20} cy={117 + row * 24} r="5.5" fill={color.pip} />)}
              <text x={x + 41} y="194" textAnchor="middle" className="senior-svg-label">{outcome}</text>
              <text x={x + 41} y="219" textAnchor="middle" className="senior-svg-small">{categoryLabel[category]}</text>
            </g>
          );
        })}
        <text x="36" y="263" className="senior-svg-label">A = {formatSet(result.a)} · B = {formatSet(result.b)}</text>
        <text x="36" y="289" className="senior-svg-label">A∩B = {formatSet(result.intersection)} · A∪B = {formatSet(result.union)}</text>
        <text x="36" y="319" className="senior-svg-small">P(A∪B)=P(A)+P(B)−P(A∩B){result.mutuallyExclusive ? ' · 互斥时 P(A∩B)=0，才可简化为加法' : ' · 当前事件不互斥，必须减去交集'}</text>
        <text x="36" y="345" className="senior-svg-small">白色边框表示当前进度结果 · 枚举理论结果，不是实测频率</text>
      </svg>
      <div className="senior-animation-readout fair-die-union-readout">
        <span>事件 A（{result.aCount} 个）<strong>{formatSet(result.a)}</strong><strong>P(A) = {probability(result.aCount, result.aReducedFraction)}</strong></span>
        <span>事件 B（{result.bCount} 个）<strong>{formatSet(result.b)}</strong><strong>P(B) = {probability(result.bCount, result.bReducedFraction)}</strong></span>
        <span>交集 A∩B（{result.intersectionCount} 个）<strong>{formatSet(result.intersection)}</strong><strong>P(A∩B) = {probability(result.intersectionCount, result.intersectionReducedFraction)}</strong></span>
        <span>并集 A∪B（{result.unionCount} 个）<strong>{formatSet(result.union)}</strong><strong>P(A∪B) = {probability(result.unionCount, result.unionReducedFraction)}</strong></span>
      </div>
      <p className="senior-animation-note">一般公式 P(A∪B)=P(A)+P(B)−P(A∩B)；只有 A、B 互斥时交集概率为 0，才简化为 P(A∪B)=P(A)+P(B)。互斥不等同于互补；本动画按结果个数除以 6 只适用于公平骰的等可能模型，枚举的是理论结果，不是实测频率。</p>
    </div>
  );
}
