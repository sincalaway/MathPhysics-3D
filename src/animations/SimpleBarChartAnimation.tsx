import {
  calculateSimpleBarChart,
  findLargestBarChartCategories,
  SIMPLE_BAR_CHART_MAX_COUNT,
  SIMPLE_BAR_CHART_TICK_STEP,
} from '../lib/barChart';
import type { AnimationProps } from './types';

const CHART_BASELINE = 286;
const UNITS_PER_COUNT = 7.6;
const BAR_WIDTH = 48;
const BAR_X = [118, 222, 326, 430];

function clamp01(value: number): number {
  return Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));
}

export default function SimpleBarChartAnimation({ params, progress }: AnimationProps) {
  const categories = calculateSimpleBarChart(params);
  const currentProgress = clamp01(progress);
  const axisProgress = clamp01((currentProgress - 0.12) / 0.3);
  const barProgress = clamp01((currentProgress - 0.4) / 0.55);
  const largestValue = Math.max(...categories.map((category) => category.value));
  const largestLabels = findLargestBarChartCategories(categories);
  const largestSummary = largestValue === 0
    ? '四类当前均为 0 个'
    : `${largestLabels.join('、')}，${largestValue} 个`;
  const stage = currentProgress < 0.18
    ? '第 1 步：先读横轴上的类别'
    : currentProgress < 0.42
      ? '第 2 步：确定从 0 开始的统一刻度'
      : currentProgress < 0.92
        ? '第 3 步：按各类数量画出柱形'
        : '第 4 步：比较柱高并读出数量';
  const chartLabel = `条形统计图，横轴为水果类别，纵轴为数量，范围 0 到 ${SIMPLE_BAR_CHART_MAX_COUNT} 个，每格 ${SIMPLE_BAR_CHART_TICK_STEP} 个。${categories.map(({ label, value }) => `${label} ${value} 个`).join('、')}。数量最多：${largestSummary}。`;
  const ticks = Array.from(
    { length: SIMPLE_BAR_CHART_MAX_COUNT / SIMPLE_BAR_CHART_TICK_STEP + 1 },
    (_, index) => index * SIMPLE_BAR_CHART_TICK_STEP,
  );

  return (
    <div className="primary-animation-stage simple-bar-chart-stage">
      <svg className="primary-svg simple-bar-chart-svg" viewBox="0 0 560 370" role="img" aria-label={chartLabel}>
        <text x="28" y="29" className="primary-svg-kicker">简单条形统计图 · 比较分类数据</text>
        <text x="28" y="53" className="primary-svg-small">示例：不同水果的数量；所有类别使用同一单位和同一刻度</text>
        <text x="28" y="82" className="primary-svg-label" data-testid="simple-bar-chart-stage">{stage}</text>

        {ticks.map((tick) => {
          const y = CHART_BASELINE - tick * UNITS_PER_COUNT;
          return (
            <g key={`tick-${tick}`} opacity={tick === 0 ? 1 : axisProgress}>
              {tick > 0 && <line x1="98" y1={y} x2="508" y2={y} className="simple-bar-chart-grid" />}
              <text x="83" y={y + 6} textAnchor="end" className="primary-svg-small">{tick}</text>
            </g>
          );
        })}

        <line x1="98" y1={CHART_BASELINE - SIMPLE_BAR_CHART_MAX_COUNT * UNITS_PER_COUNT} x2="98" y2={CHART_BASELINE} className="simple-bar-chart-axis" opacity={axisProgress} />
        <line x1="98" y1={CHART_BASELINE} x2="508" y2={CHART_BASELINE} className="simple-bar-chart-axis" />
        <text x="28" y="211" textAnchor="middle" transform="rotate(-90 28 211)" className="primary-svg-small" opacity={axisProgress}>数量（个）</text>

        {categories.map((category, index) => {
          const renderedValue = category.value * barProgress;
          const height = renderedValue * UNITS_PER_COUNT;
          const y = CHART_BASELINE - height;
          const showValue = barProgress >= 0.98;
          return (
            <g key={category.key} data-category={category.label}>
              <rect
                x={BAR_X[index]}
                y={y}
                width={BAR_WIDTH}
                height={height}
                rx="4"
                className="simple-bar-chart-bar"
                data-testid="simple-bar-chart-bar"
                data-value={category.value}
                data-rendered-value={Number(renderedValue.toFixed(2))}
              />
              {showValue && (
                <text x={BAR_X[index] + BAR_WIDTH / 2} y={Math.max(115, y - 8)} textAnchor="middle" className="primary-svg-label simple-bar-chart-value">
                  {category.value}
                </text>
              )}
              <text x={BAR_X[index] + BAR_WIDTH / 2} y="315" textAnchor="middle" className="primary-svg-label">{category.label}</text>
            </g>
          );
        })}
        <text x="303" y="350" textAnchor="middle" className="primary-svg-small">类别</text>
        <text x="508" y="106" textAnchor="end" className="primary-svg-small" opacity={axisProgress}>每格 {SIMPLE_BAR_CHART_TICK_STEP} 个</text>
      </svg>

      <div className="primary-animation-readout simple-bar-chart-readout" data-testid="simple-bar-chart-readout" aria-live="polite">
        {categories.map(({ key, label, value }) => (
          <span key={key}><small>{label}</small><strong>{value} 个</strong></span>
        ))}
      </div>
      <p className="primary-animation-note">柱形等宽、彼此分开，柱高按统一刻度表示数量；从 0 起读可公平比较。类别位置保留，即使某类为 0 也能读出；这里的演示数据不是一次真实调查。</p>
      <span className="sr-only" data-testid="simple-bar-chart-progress">当前步骤：{stage}；类别数量：{categories.map(({ label, value }) => `${label} ${value} 个`).join('、')}；数量最多：{largestSummary}。</span>
    </div>
  );
}
