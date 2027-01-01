import {
  countPrimaryHistogramFrequencies,
  PRIMARY_HISTOGRAM_BIN_WIDTH,
  PRIMARY_HISTOGRAM_INTERVALS,
  PRIMARY_HISTOGRAM_OBSERVATIONS,
} from '../lib/primaryHistogram';
import type { AnimationProps } from './types';

const CHART_LEFT = 78;
const BIN_WIDTH_PX = 92;
const CHART_BASELINE_Y = 284;
const FREQUENCY_SCALE_PX = 22;
const OBSERVATION_REVEAL_START = 0.2;
const OBSERVATION_REVEAL_END = 0.72;

function clamp01(value: number): number {
  return Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));
}

function emptyBins() {
  return PRIMARY_HISTOGRAM_INTERVALS.map((interval) => ({ ...interval, frequency: 0 }));
}

export default function PrimaryHistogramAnimation({ progress }: AnimationProps) {
  const currentProgress = clamp01(progress);
  const isFinal = currentProgress >= 1;
  const hasStartedGrouping = currentProgress >= OBSERVATION_REVEAL_START;
  const visibleObservationCount = !hasStartedGrouping
    ? 0
    : currentProgress >= OBSERVATION_REVEAL_END
      ? PRIMARY_HISTOGRAM_OBSERVATIONS.length
      : Math.round(
        ((currentProgress - OBSERVATION_REVEAL_START) / (OBSERVATION_REVEAL_END - OBSERVATION_REVEAL_START))
        * PRIMARY_HISTOGRAM_OBSERVATIONS.length,
      );
  const visibleObservations = PRIMARY_HISTOGRAM_OBSERVATIONS.slice(0, visibleObservationCount);
  const bins = visibleObservationCount === 0
    ? emptyBins()
    : countPrimaryHistogramFrequencies(visibleObservations) ?? emptyBins();
  const frequencyTotal = bins.reduce((total, bin) => total + bin.frequency, 0);
  const stage = currentProgress < OBSERVATION_REVEAL_START
    ? '第 1 步：先看四个等宽、相邻的数值区间'
    : currentProgress < OBSERVATION_REVEAL_END
      ? '第 2 步：把固定记录逐条放入所属区间'
      : currentProgress < 1
        ? '第 3 步：用各区间频数确定相邻柱的高度'
        : '第 4 步：读取频数并核对总数';
  const frequencyText = bins.map((bin) => `${bin.lowerBound}–<${bin.upperBoundExclusive} 分钟 ${bin.frequency} 条`).join('；');
  const chartLabel = `等组距直方图。横轴是阅读时长区间（分钟），纵轴是频数（条）；四个等宽相邻区间分别为 ${PRIMARY_HISTOGRAM_INTERVALS.map((bin) => `${bin.lowerBound} 至小于 ${bin.upperBoundExclusive}`).join('、')}。当前已分组 ${visibleObservationCount} 条固定记录。${isFinal ? `完整区间频数：${frequencyText}；频数合计 ${frequencyTotal} 条。` : ''}`;

  return (
    <div
      className="primary-animation-stage primary-histogram-stage"
      role="region"
      aria-label="直方图舞台，可横向滚动查看；聚焦后使用左右方向键"
      tabIndex={0}
      data-testid="primary-histogram-stage"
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
      <svg className="primary-svg primary-histogram-svg" viewBox="0 0 560 370" role="img" aria-label={chartLabel}>
        <text x="28" y="29" className="primary-svg-kicker">等组距直方图 · 按区间统计数值频数</text>
        <text x="28" y="53" className="primary-svg-small">固定虚构示例：20 条阅读时长整数记录（单位：分钟）</text>
        <text x="28" y="82" className="primary-svg-label" data-testid="primary-histogram-step">{stage}</text>
        <text x={CHART_LEFT} y="105" className="primary-svg-small">频数（条）</text>

        {[0, 2, 4, 6, 8].map((tick) => {
          const y = CHART_BASELINE_Y - tick * FREQUENCY_SCALE_PX;
          return (
            <g key={`frequency-${tick}`}>
              <line x1={CHART_LEFT} y1={y} x2={CHART_LEFT + BIN_WIDTH_PX * PRIMARY_HISTOGRAM_INTERVALS.length} y2={y} className="primary-histogram-grid" />
              <text x={CHART_LEFT - 12} y={y + 5} textAnchor="end" className="primary-svg-small">{tick}</text>
            </g>
          );
        })}
        <line x1={CHART_LEFT} y1="108" x2={CHART_LEFT} y2={CHART_BASELINE_Y} className="primary-histogram-axis" />
        <line x1={CHART_LEFT} y1={CHART_BASELINE_Y} x2={CHART_LEFT + BIN_WIDTH_PX * PRIMARY_HISTOGRAM_INTERVALS.length} y2={CHART_BASELINE_Y} className="primary-histogram-axis" />

        {bins.map((bin, index) => {
          const x = CHART_LEFT + index * BIN_WIDTH_PX;
          const height = bin.frequency * FREQUENCY_SCALE_PX;
          return (
            <g key={`${bin.lowerBound}-${bin.upperBoundExclusive}`} data-testid="primary-histogram-bin" data-bin-index={index}>
              <rect
                x={x}
                y={CHART_BASELINE_Y - height}
                width={BIN_WIDTH_PX}
                height={height}
                className="primary-histogram-bar"
                data-testid="primary-histogram-bar"
                data-lower-bound={bin.lowerBound}
                data-upper-bound-exclusive={bin.upperBoundExclusive}
                data-frequency={bin.frequency}
                data-height={height}
              />
              <text x={x + BIN_WIDTH_PX / 2} y="308" textAnchor="middle" className="primary-svg-label">
                {bin.lowerBound}≤t&lt;{bin.upperBoundExclusive}
              </text>
            </g>
          );
        })}
        <text x="262" y="342" textAnchor="middle" className="primary-svg-small">阅读时长 t（分钟）</text>
        <text x="262" y="361" textAnchor="middle" className="primary-svg-small">每格宽度 {PRIMARY_HISTOGRAM_BIN_WIDTH} 分钟；相邻区间不留空隙</text>
      </svg>

      <div className="primary-animation-readout primary-histogram-readout" data-testid="primary-histogram-readout" aria-live="polite">
        {bins.map((bin, index) => (
          <span
            key={bin.lowerBound}
            data-testid="primary-histogram-frequency"
            data-bin-index={index}
            data-frequency={bin.frequency}
          >
            <small>{bin.lowerBound}–&lt;{bin.upperBoundExclusive} 分钟</small>
            <strong>{hasStartedGrouping ? `${bin.frequency} 条` : '待读取'}</strong>
          </span>
        ))}
      </div>
      <p className="primary-animation-note primary-histogram-note">横轴把数值分成四个同宽、相接的区间；每条固定记录只计入一个区间，纵轴频数就是该区间的记录条数。所有 20 条记录分完后频数合计 20。本例是虚构数据；只练等宽区间分组与读取频数，不讲相对频率、概率密度、概率推断或不等宽区间。</p>
      <span className="sr-only" data-testid="primary-histogram-progress">当前步骤：{stage}；已分组 {visibleObservationCount} 条记录。{isFinal ? `各区间频数：${frequencyText}；总频数 ${frequencyTotal} 条。` : '动画进度只控制记录分组和柱形呈现，不表示时间。'}</span>
    </div>
  );
}
