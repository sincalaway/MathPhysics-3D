import { estimateSampleMeanStandardError, seniorSampleMeanStandardErrorModel } from '../lib/seniorSampleMeanStandardError';
import type { AnimationProps } from './types';

const clampProgress = (value: number) => Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));
const displayNumber = (value: number) => (Number.isInteger(value) ? String(value) : Number(value.toFixed(4)).toString());

export default function SeniorSampleMeanStandardErrorAnimation({ params, progress }: AnimationProps) {
  const model = seniorSampleMeanStandardErrorModel();
  const comparisonSampleSize = Math.max(2, Math.min(12, Math.round(params.comparisonSampleSize ?? model.sampleSize)));
  const comparisonStandardError = estimateSampleMeanStandardError(model.sampleStandardDeviation, comparisonSampleSize);
  const normalizedProgress = clampProgress(progress);
  const completedStepCount = Math.floor(normalizedProgress * 5 + Number.EPSILON);
  const currentStepIndex = Math.min(4, Math.floor(normalizedProgress * 5));
  const valuesLabel = `[${model.values.join('、')}]`;
  const stepLabels = [
    `固定记录 ${valuesLabel}：n=${model.sampleSize}，x̄=${model.sampleMean}；已算得 s=${model.sampleStandardDeviation} u`,
    '独立同分布抽样模型下：SE(x̄)=σ/√n（概念关系；未进行重复抽样）',
    'σ 未知时以样本标准差 s 估计：SE_hat(x̄)=s/√n',
    `代入固定样本：2/√3 u≈${displayNumber(model.estimatedStandardError)} u（标准误估计）`,
    `公式对照：保持 s=2 u，假设 n=${comparisonSampleSize}，估计值 ${displayNumber(comparisonStandardError)} u`,
  ];
  const accessibleLabel = `固定整数记录 ${valuesLabel}，样本量 ${model.sampleSize}，样本均值 ${model.sampleMean}，样本标准差 ${model.sampleStandardDeviation} u。独立同分布抽样模型下样本均值标准差为总体标准差除以根号 n；总体标准差未知时用样本标准差估计。当前公式对照假设 s=2 u、n=${comparisonSampleSize}，标准误估计为 ${displayNumber(comparisonStandardError)} u。固定记录不是重复抽样证据，公式对照没有生成新样本。动画进度 ${completedStepCount}/5。`;
  const chartBaseY = 506;
  const chartScale = 96;
  const selectedLabel = `${displayNumber(comparisonStandardError)} u`;

  return (
    <div
      className="senior-animation-stage senior-standard-error-stage"
      role="region"
      aria-label="样本均值标准误估计交互动画：固定样本与公式对照"
      tabIndex={0}
      data-testid="senior-standard-error-stage"
      data-progress={normalizedProgress.toFixed(3)}
      data-completed-step-count={completedStepCount}
      data-sample-mean={model.sampleMean}
      data-sample-size={model.sampleSize}
      data-sample-standard-deviation={model.sampleStandardDeviation}
      data-estimated-standard-error={model.estimatedStandardError.toFixed(4)}
      data-comparison-sample-size={comparisonSampleSize}
      data-comparison-standard-error={comparisonStandardError.toFixed(4)}
    >
      <svg className="senior-svg senior-standard-error-svg" viewBox="0 0 900 574" role="img" aria-label={accessibleLabel}>
        <text x="28" y="30" className="senior-svg-kicker">样本均值标准误估计 · SE(x̄)=σ/√n；σ 未知时用 s/√n</text>
        <text x="28" y="54" className="senior-svg-small">模型公式需要独立同分布抽样前提；固定记录本身不验证此前提。</text>
        {stepLabels.map((label, index) => {
          const y = 72 + index * 53;
          const completed = index < completedStepCount;
          const active = index === currentStepIndex && completedStepCount < stepLabels.length;
          const fill = active ? '#2a4e5a' : completed ? '#173f3c' : '#172638';
          const stroke = active ? '#e7b34f' : completed ? '#67cfb7' : '#53677b';
          return (
            <g key={label} data-step={index + 1} data-completed={completed} data-active={active}>
              <rect x="34" y={y} width="832" height="43" rx="9" fill={fill} stroke={stroke} strokeWidth={active ? 2.5 : 1.2} />
              <circle cx="59" cy={y + 21.5} r="13" fill={completed ? '#247461' : active ? '#aa7a25' : '#34475b'} />
              <text x="59" y={y + 26} textAnchor="middle" className="senior-svg-small">{index + 1}</text>
              <text x="84" y={y + 26} className={active ? 'senior-svg-label' : 'senior-svg-small'}>{label}</text>
            </g>
          );
        })}
        <text x="34" y="355" className="senior-svg-label">保持 s=2 u 的公式对照（不是新样本；实际样本的 s 可变化）</text>
        <line x1="70" y1={chartBaseY} x2="842" y2={chartBaseY} stroke="#91a6ba" strokeWidth="2" />
        {Array.from({ length: 11 }, (_, index) => {
          const sampleSize = index + 2;
          const estimate = estimateSampleMeanStandardError(model.sampleStandardDeviation, sampleSize);
          const barHeight = estimate * chartScale;
          const x = 78 + index * 68;
          const y = chartBaseY - barHeight;
          const selected = sampleSize === comparisonSampleSize;
          return (
            <g key={sampleSize} data-comparison-bar={sampleSize} data-selected={selected}>
              <rect x={x} y={y} width="40" height={barHeight} rx="4" fill={selected ? '#e7b34f' : '#67cfb7'} opacity={selected ? 0.95 : 0.72} />
              <text x={x + 20} y="526" textAnchor="middle" className="senior-svg-small">{sampleSize}</text>
              {selected && <text x={x + 20} y={y - 9} textAnchor="middle" className="senior-svg-label">{selectedLabel}</text>}
            </g>
          );
        })}
        <text x="34" y="552" className="senior-svg-small">假设样本量 n（条）</text>
        <text x="842" y="552" textAnchor="end" className="senior-svg-small">固定 s 时，n 增大则 s/√n 变小</text>
        <text x="34" y="571" className="senior-svg-caption">此图只比较公式数值，不进行随机抽样、模拟或总体推断。</text>
      </svg>
    </div>
  );
}
