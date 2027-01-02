import { seniorSampleVarianceStandardDeviationModel } from '../lib/seniorSampleVarianceStandardDeviation';
import type { AnimationProps } from './types';

const clampProgress = (value: number) => Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));
const displayNumber = (value: number) => (value < 0 ? `−${Math.abs(value)}` : String(value));

export default function SeniorSampleVarianceStandardDeviationAnimation({ progress }: AnimationProps) {
  const model = seniorSampleVarianceStandardDeviationModel();
  const normalizedProgress = clampProgress(progress);
  const completedStepCount = Math.floor(normalizedProgress * 5 + Number.EPSILON);
  const currentStepIndex = Math.min(4, Math.floor(normalizedProgress * 5));
  const valuesLabel = `[${model.values.join('、')}]`;
  const deviationLabel = `[${model.rows.map(({ deviation }) => displayNumber(deviation)).join('、')}]`;
  const squaredDeviationLabel = `[${model.rows.map(({ squaredDeviation }) => String(squaredDeviation)).join('、')}]`;
  const stepLabels = [
    `固定样本 ${valuesLabel}，样本量 n=${model.sampleSize}`,
    `样本均值 x̄=(${model.values.join('+')})/${model.sampleSize}=${model.sampleMean}`,
    `离差 ${deviationLabel}；平方离差 ${squaredDeviationLabel}`,
    `Σ(xᵢ−x̄)²=${model.squaredDeviationSum}，n−1=${model.degreesOfFreedom}，s²=${model.sampleVarianceLabel}`,
    `样本标准差 s=√s²=${model.sampleStandardDeviationLabel}（回到原单位）`,
  ];
  const accessibleLabel = `固定整数样本 ${valuesLabel}，n=${model.sampleSize}。均值 x̄=${model.sampleMean}；离差 ${deviationLabel}；平方离差 ${squaredDeviationLabel}，总和 ${model.squaredDeviationSum}；按 n−1=${model.degreesOfFreedom} 计算样本方差 s²=${model.sampleVarianceLabel}；样本标准差 s=${model.sampleStandardDeviationLabel}。样本方差是总体方差的估计量，不是把样本当作完整总体计算。动画进度 ${completedStepCount}/5。`;

  const xForValue = (value: number) => 130 + value * 80;
  const meanX = xForValue(model.sampleMean);

  return (
    <div
      className="senior-animation-stage senior-sample-variance-stage"
      role="region"
      aria-label="固定整数样本的样本方差与样本标准差动画：依次查看样本均值、平方离差、n−1 分母和开平方"
      tabIndex={0}
      data-testid="senior-sample-variance-stage"
      data-progress={normalizedProgress.toFixed(3)}
      data-completed-step-count={completedStepCount}
      data-sample-mean={model.sampleMean}
      data-squared-deviation-sum={model.squaredDeviationSum}
      data-degrees-of-freedom={model.degreesOfFreedom}
      data-sample-variance={model.sampleVariance}
      data-sample-standard-deviation={model.sampleStandardDeviation}
    >
      <svg className="senior-svg senior-sample-variance-svg" viewBox="0 0 900 480" role="img" aria-label={accessibleLabel}>
        <text x="28" y="30" className="senior-svg-kicker">固定整数样本 · s²=Σ(xᵢ−x̄)²/(n−1)</text>
        <text x="28" y="55" className="senior-svg-small">样本方差用 n−1；全部总体的方差使用 N。这里不模拟抽样。</text>
        {stepLabels.map((label, index) => {
          const y = 76 + index * 54;
          const completed = index < completedStepCount;
          const active = index === currentStepIndex && completedStepCount < stepLabels.length;
          const fill = active ? '#2a4e5a' : completed ? '#173f3c' : '#172638';
          const stroke = active ? '#e7b34f' : completed ? '#67cfb7' : '#53677b';
          return (
            <g key={label} data-step={index + 1} data-completed={completed} data-active={active}>
              <rect x="34" y={y} width="832" height="44" rx="9" fill={fill} stroke={stroke} strokeWidth={active ? 2.5 : 1.2} />
              <circle cx="59" cy={y + 22} r="13" fill={completed ? '#247461' : active ? '#aa7a25' : '#34475b'} />
              <text x="59" y={y + 27} textAnchor="middle" className="senior-svg-small">{index + 1}</text>
              <text x="84" y={y + 27} className={active ? 'senior-svg-label' : 'senior-svg-small'}>{label}</text>
            </g>
          );
        })}
        <text x="34" y="367" className="senior-svg-label">样本值与样本均值的位置（抽象单位 u）</text>
        <line x1="130" y1="414" x2="770" y2="414" stroke="#91a6ba" strokeWidth="2" />
        {Array.from({ length: 9 }, (_, value) => {
          const x = xForValue(value);
          return (
            <g key={`sample-axis-${value}`}>
              <line x1={x} y1="408" x2={x} y2="420" stroke="#91a6ba" strokeWidth="1.5" />
              <text x={x} y="440" textAnchor="middle" className="senior-svg-small">{value}</text>
            </g>
          );
        })}
        <line x1={meanX} y1="388" x2={meanX} y2="431" stroke="#e7b34f" strokeWidth="2" strokeDasharray="5 4" />
        <text x={meanX} y="385" textAnchor="middle" className="senior-svg-small">x̄={model.sampleMean}</text>
        {model.rows.map((row, index) => {
          const x = xForValue(row.value);
          const offsets = [-8, 0, 8];
          return (
            <g key={`${row.index}-${row.value}`} data-sample-index={row.index} data-sample-value={row.value} data-deviation={row.deviation} data-squared-deviation={row.squaredDeviation}>
              <circle cx={x} cy={414 + offsets[index % offsets.length]} r="6" fill="#67cfb7" stroke="#d7fff5" strokeWidth="1" />
            </g>
          );
        })}
        <text x="34" y="466" className="senior-svg-small">绿色点：各条样本记录；黄虚线：样本均值；方差单位为 u²，标准差单位为 u。</text>
      </svg>
    </div>
  );
}
