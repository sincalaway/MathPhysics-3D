import { calculateArithmeticMean } from '../lib/average';
import type { AnimationProps } from './types';

const DEFAULT_VALUES = [2, 4, 6, 8];
const CHART_BASELINE = 278;
const BAR_SCALE = 7.2;
const BAR_WIDTH = 58;
const SLOT_WIDTH = 116;
const CHART_LEFT = 52;

function boundedInteger(value: number | undefined, fallback: number): number {
  const candidate = Number.isFinite(value) ? Math.round(value as number) : fallback;
  return Math.max(0, Math.min(20, candidate));
}

function normalized(value: number): number {
  return Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));
}

function formatValue(value: number): string {
  return Number(value.toFixed(2)).toString();
}

export default function AverageAnimation({ params, progress }: AnimationProps) {
  const values = DEFAULT_VALUES.map((fallback, index) => boundedInteger(params[`value${index + 1}`], fallback));
  const total = values.reduce((sum, value) => sum + value, 0);
  const mean = calculateArithmeticMean(values);
  const currentProgress = normalized(progress);
  const levelingProgress = Math.max(0, Math.min(1, (currentProgress - 0.52) / 0.48));
  const currentValues = values.map((value) => value + (mean - value) * levelingProgress);
  const stage = currentProgress < 0.24
    ? '第一步：观察四个原始数据'
    : currentProgress < 0.52
      ? `第二步：先求总数，${values.join(' + ')} = ${total} 分`
      : currentProgress < 1
        ? '第三步：把总数平均分成 4 份'
        : `完成：每份是 ${formatValue(mean)} 分，平均数为 ${formatValue(mean)} 分`;
  const label = `四个同单位数据 ${values.join('、')} 分；总数 ${total} 分；平均数 ${formatValue(mean)} 分；当前每份 ${currentValues.map(formatValue).join('、')} 分`;
  const meanY = CHART_BASELINE - mean * BAR_SCALE;

  return (
    <div className="primary-animation-stage">
      <svg className="primary-svg average-svg" viewBox="0 0 560 360" role="img" aria-label={label}>
        <text x="28" y="28" className="primary-svg-kicker">平均数 · 把总量平均分</text>
        <text x="28" y="52" className="primary-svg-small">算术平均数 = 数据总和 ÷ 数据个数；各数据使用同一单位</text>
        <text x="28" y="82" className="primary-svg-label" data-testid="average-stage">{stage}</text>
        <line x1="34" y1={meanY} x2="526" y2={meanY} className="average-mean-line" data-testid="average-mean-line" data-mean={formatValue(mean)} />
        <text x="38" y={Math.max(105, meanY - 9)} className="primary-svg-small">平均数水平：{formatValue(mean)} 分</text>
        {currentValues.map((currentValue, index) => {
          const x = CHART_LEFT + index * SLOT_WIDTH;
          const height = Math.max(0, currentValue * BAR_SCALE);
          const y = CHART_BASELINE - height;
          const labelY = Math.max(107, y - 9);
          return (
            <g key={`average-value-${index + 1}`}>
              <text x={x + BAR_WIDTH / 2} y={labelY} textAnchor="middle" className="primary-svg-label">{formatValue(currentValue)}</text>
              <rect
                x={x}
                y={y}
                width={BAR_WIDTH}
                height={height}
                rx="5"
                className={`average-bar${levelingProgress > 0 ? ' average-bar--leveling' : ''}`}
                data-testid="average-bar"
                data-original-value={values[index]}
                data-current-value={formatValue(currentValue)}
              />
              <text x={x + BAR_WIDTH / 2} y={CHART_BASELINE + 20} textAnchor="middle" className="primary-svg-small">第 {index + 1} 个</text>
            </g>
          );
        })}
        <line x1="34" y1={CHART_BASELINE} x2="526" y2={CHART_BASELINE} className="senior-axis" />
        <text x="34" y="326" className="primary-svg-small">总数 T = {values.join(' + ')} = {total} 分</text>
        <text x="526" y="326" textAnchor="end" className="primary-svg-small">4 份同量 → {formatValue(mean)} 分 / 份</text>
      </svg>
      <div className="primary-animation-readout" data-testid="average-readout" aria-live="polite">
        <span>原始数据<strong>{values.join('、')} 分</strong></span>
        <span>总数 ÷ 份数<strong>{total} ÷ 4 = {formatValue(mean)}</strong></span>
        <span>算术平均数<strong>{formatValue(mean)} 分</strong></span>
      </div>
      <p className="primary-animation-note">进度从原始数据推进到四份等量；柱高变化表示总量重新分配，合计始终不变。数据栏仅供演示，平均数可以不是整数，也不一定等于某个原始数据。</p>
      <span className="sr-only" data-testid="average-progress">当前步骤：{stage}；总数 {total} 分；四份平均后每份 {formatValue(mean)} 分。</span>
    </div>
  );
}
