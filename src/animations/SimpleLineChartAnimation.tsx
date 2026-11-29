import {
  calculateSimpleLineChart,
  SIMPLE_LINE_CHART_MAX_VALUE,
  SIMPLE_LINE_CHART_TICK_STEP,
  summarizeSimpleLineChart,
} from '../lib/lineChart';
import type { AnimationProps } from './types';

const CHART_BASELINE = 286;
const UNITS_PER_VALUE = 6;
const X_POSITIONS = [110, 205, 300, 395, 490];

function clamp01(value: number): number {
  return Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));
}

function signed(value: number): string {
  if (value > 0) return `+${value}`;
  if (value < 0) return `−${Math.abs(value)}`;
  return '0';
}

export default function SimpleLineChartAnimation({ params, progress }: AnimationProps) {
  const points = calculateSimpleLineChart(params);
  const currentProgress = clamp01(progress);
  const axisProgress = clamp01((currentProgress - 0.08) / 0.28);
  const pointProgress = clamp01((currentProgress - 0.34) / 0.3);
  const lineProgress = clamp01((currentProgress - 0.62) / 0.32);
  const summary = summarizeSimpleLineChart(points);
  const highestSummary = summary.highestDays.length === 0
    ? '暂无数据'
    : `${summary.highestDays.join('、')}，${summary.highestValue}°C`;
  const stage = currentProgress < 0.16
    ? '第 1 步：横轴按时间先后排列'
    : currentProgress < 0.36
      ? '第 2 步：纵轴使用统一刻度'
      : currentProgress < 0.64
        ? '第 3 步：在各日期位置标出数据点'
        : currentProgress < 0.94
          ? '第 4 步：按时间顺序连接相邻数据点'
          : '第 5 步：读出变化并比较首末数据';
  const chartLabel = `折线统计图，横轴按周一至周五的日期顺序排列，纵轴为气温，范围 0 到 ${SIMPLE_LINE_CHART_MAX_VALUE} 摄氏度，每格 ${SIMPLE_LINE_CHART_TICK_STEP} 摄氏度。${points.map(({ label, value }) => `${label} ${value} 摄氏度`).join('、')}。最高为 ${highestSummary}。首末数据变化 ${signed(summary.firstToLastChange)} 摄氏度。`;
  const ticks = Array.from(
    { length: SIMPLE_LINE_CHART_MAX_VALUE / SIMPLE_LINE_CHART_TICK_STEP + 1 },
    (_, index) => index * SIMPLE_LINE_CHART_TICK_STEP,
  );

  return (
    <div className="primary-animation-stage simple-line-chart-stage">
      <svg className="primary-svg simple-line-chart-svg" viewBox="0 0 560 370" role="img" aria-label={chartLabel}>
        <text x="28" y="29" className="primary-svg-kicker">简单折线统计图 · 观察按时间变化的数据</text>
        <text x="28" y="53" className="primary-svg-small">示例：周一至周五气温；相邻记录点按等间隔排列</text>
        <text x="28" y="82" className="primary-svg-label" data-testid="simple-line-chart-stage">{stage}</text>

        {ticks.map((tick) => {
          const y = CHART_BASELINE - tick * UNITS_PER_VALUE;
          return (
            <g key={`tick-${tick}`} opacity={axisProgress}>
              {tick > 0 && <line x1="94" y1={y} x2="514" y2={y} className="simple-line-chart-grid" />}
              <text x="82" y={y + 6} textAnchor="end" className="primary-svg-small">{tick}</text>
            </g>
          );
        })}

        <line x1="94" y1={CHART_BASELINE - SIMPLE_LINE_CHART_MAX_VALUE * UNITS_PER_VALUE} x2="94" y2={CHART_BASELINE} className="simple-line-chart-axis" opacity={axisProgress} />
        <line x1="94" y1={CHART_BASELINE} x2="514" y2={CHART_BASELINE} className="simple-line-chart-axis" opacity={axisProgress} />
        <text x="27" y="205" textAnchor="middle" transform="rotate(-90 27 205)" className="primary-svg-small" opacity={axisProgress}>气温（°C）</text>
        <text x="304" y="350" textAnchor="middle" className="primary-svg-small" opacity={axisProgress}>日期（相邻点间隔 1 天）</text>

        {points.slice(0, -1).map((point, index) => {
          const nextPoint = points[index + 1];
          const x1 = X_POSITIONS[index];
          const y1 = CHART_BASELINE - point.value * UNITS_PER_VALUE;
          const x2 = X_POSITIONS[index + 1];
          const y2 = CHART_BASELINE - nextPoint.value * UNITS_PER_VALUE;
          const length = Math.hypot(x2 - x1, y2 - y1);
          const segmentProgress = clamp01(lineProgress * (points.length - 1) - index);
          return (
            <line
              key={`segment-${point.key}`}
              x1={x1}
              y1={y1}
              x2={x2}
              y2={y2}
              className="simple-line-chart-line"
              strokeDasharray={length}
              strokeDashoffset={length * (1 - segmentProgress)}
              data-testid="simple-line-chart-segment"
              data-from={point.value}
              data-to={nextPoint.value}
            />
          );
        })}

        {points.map((point, index) => {
          const x = X_POSITIONS[index];
          const y = CHART_BASELINE - point.value * UNITS_PER_VALUE;
          const reveal = clamp01(pointProgress * points.length - index);
          return (
            <g key={point.key} opacity={reveal} data-testid="simple-line-chart-point" data-value={point.value}>
              <circle cx={x} cy={y} r="7" className="simple-line-chart-dot" />
              {pointProgress >= 0.98 && (
                <text x={x} y={Math.max(111, y - 14)} textAnchor="middle" className="primary-svg-label simple-line-chart-value">
                  {point.value}
                </text>
              )}
            </g>
          );
        })}

        {points.map((point, index) => (
          <text key={`day-${point.key}`} x={X_POSITIONS[index]} y="315" textAnchor="middle" className="primary-svg-label" opacity={axisProgress}>
            {point.label}
          </text>
        ))}
      </svg>

      <div className="primary-animation-readout simple-line-chart-readout" data-testid="simple-line-chart-readout" aria-live="polite">
        {points.map(({ key, label, value }) => (
          <span key={key}><small>{label}</small><strong>{value}°C</strong></span>
        ))}
      </div>
      <p className="primary-animation-note">按日期顺序连接相邻记录点，折线便于观察变化方向和趋势；折线段只是相邻记录的视觉连接，不表示中间每一刻都实际测量，也不能据此预测后续数值。本组气温为虚构教学示例。</p>
      <span className="sr-only" data-testid="simple-line-chart-progress">当前步骤：{stage}；最高气温：{highestSummary}；周一到周五首末变化：{signed(summary.firstToLastChange)}°C。</span>
    </div>
  );
}
