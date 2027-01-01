import { countDotPlotFrequencies, DOT_PLOT_OBSERVATIONS } from '../lib/dotPlot';
import type { AnimationProps } from './types';

const AXIS_START_X = 96;
const AXIS_STEP_X = 92;
const AXIS_BASELINE_Y = 270;

function clamp01(value: number): number {
  return Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));
}

export default function PrimaryDotPlotAnimation({ progress }: AnimationProps) {
  const currentProgress = clamp01(progress);
  const visibleCount = Math.round(currentProgress * DOT_PLOT_OBSERVATIONS.length);
  const visibleValues = DOT_PLOT_OBSERVATIONS.slice(0, visibleCount);
  const bins = countDotPlotFrequencies(DOT_PLOT_OBSERVATIONS) ?? [];
  const summaryVisible = currentProgress >= 1;
  const stage = summaryVisible
    ? '第 4 步：数点并读取各数值的频数'
    : currentProgress < 0.2
      ? '第 1 步：先认清数轴上的整数刻度'
      : currentProgress < 0.68
        ? '第 2 步：每条记录在对应刻度上放一个点'
        : '第 3 步：相同数值的点向上堆叠';

  const stackCounts = Array.from({ length: 5 }, () => 0);
  const dots = visibleValues.map((value) => {
    const stackIndex = stackCounts[value];
    stackCounts[value] += 1;
    return { value, stackIndex };
  });
  const frequencyText = bins.map(({ value, frequency }) => `${value} 次 ${frequency} 条`).join('；');
  const chartLabel = `点图，横轴是 0 到 4 次的整数刻度。每个圆点表示一条虚构记录，当前显示 ${visibleCount} 条。${summaryVisible ? `完整记录的频数：${frequencyText}。` : '相同数值的点沿竖直方向堆叠。'}`;

  return (
    <div
      className="primary-animation-stage dot-plot-stage"
      role="region"
      aria-label="点图舞台，可横向滚动查看；聚焦后使用左右方向键"
      tabIndex={0}
      data-testid="dot-plot-stage"
      onKeyDown={(event) => {
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
        const stageElement = event.currentTarget;
        const maxScrollLeft = stageElement.scrollWidth - stageElement.clientWidth;
        if (maxScrollLeft <= 0) return;
        const direction = event.key === 'ArrowRight' ? 1 : -1;
        const nextScrollLeft = Math.max(0, Math.min(maxScrollLeft, stageElement.scrollLeft + direction * 80));
        if (nextScrollLeft === stageElement.scrollLeft) return;
        event.preventDefault();
        stageElement.scrollLeft = nextScrollLeft;
      }}
    >
      <svg className="primary-svg dot-plot-svg" viewBox="0 0 560 350" role="img" aria-label={chartLabel}>
        <text x="28" y="29" className="primary-svg-kicker">点图 · 每个点表示一条记录</text>
        <text x="28" y="53" className="primary-svg-small">固定示例：12 条虚构的整数记录（单位：次）</text>
        <text x="28" y="82" className="primary-svg-label" data-testid="dot-plot-step">{stage}</text>

        <line x1={AXIS_START_X} y1={AXIS_BASELINE_Y} x2={AXIS_START_X + AXIS_STEP_X * 4} y2={AXIS_BASELINE_Y} className="dot-plot-axis" />
        {bins.map(({ value }) => {
          const x = AXIS_START_X + value * AXIS_STEP_X;
          return (
            <g key={`tick-${value}`}>
              <line x1={x} y1={AXIS_BASELINE_Y - 7} x2={x} y2={AXIS_BASELINE_Y + 7} className="dot-plot-axis" />
              <text x={x} y="302" textAnchor="middle" className="primary-svg-label">{value}</text>
            </g>
          );
        })}
        <text x="280" y="334" textAnchor="middle" className="primary-svg-small">数值（次）</text>

        {dots.map(({ value, stackIndex }) => (
          <circle
            key={`${value}-${stackIndex}`}
            cx={AXIS_START_X + value * AXIS_STEP_X}
            cy={AXIS_BASELINE_Y - 18 - stackIndex * 27}
            r="10"
            className="dot-plot-dot"
            data-testid="dot-plot-dot"
            data-value={value}
            data-stack-index={stackIndex}
          />
        ))}
      </svg>

      <div className="primary-animation-readout dot-plot-readout" data-testid="dot-plot-readout" aria-live="polite">
        {bins.map(({ value, frequency }) => (
          <span key={value} data-testid="dot-plot-frequency" data-value={value} data-frequency={summaryVisible ? frequency : ''}>
            <small>数值 {value}</small>
            <strong>{summaryVisible ? `${frequency} 条` : '待读取'}</strong>
          </span>
        ))}
      </div>
      <p className="primary-animation-note dot-plot-note">数轴包含 0、1、2、3、4；同一个数值的点垂直堆叠，点数就是这组记录中的频数。本例为固定虚构数据，不代表真实调查；只练读数与频数比较，不计算其他统计量或概率。</p>
      <span className="sr-only" data-testid="dot-plot-progress">当前步骤：{stage}；已显示 {visibleCount} 条记录。{summaryVisible ? `各数值频数：${frequencyText}。` : '动画进度只控制记录点的呈现，不表示时间。'}</span>
    </div>
  );
}
