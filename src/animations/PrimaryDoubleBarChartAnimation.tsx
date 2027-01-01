import {
  calculateDoubleBarChart,
  DOUBLE_BAR_CHART_MAX_COUNT,
  DOUBLE_BAR_CHART_TICK_STEP,
  DOUBLE_BAR_CHART_UNIT,
  describeDoubleBarChartComparison,
} from '../lib/doubleBarChart';
import type { AnimationProps } from './types';

const BASELINE = 322;
const UNITS_PER_PERSON = 17;
const GROUP_CENTERS = [152, 254, 356, 458];
const BAR_WIDTH = 24;
const BAR_GAP = 7;

function clamp01(value: number): number {
  return Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));
}

export function PrimaryDoubleBarChartAnimation({ progress }: AnimationProps) {
  const categories = calculateDoubleBarChart();
  const currentProgress = clamp01(progress);
  const axisProgress = clamp01((currentProgress - 0.08) / 0.25);
  const barProgress = clamp01((currentProgress - 0.34) / 0.42);
  const valuesVisible = currentProgress >= 0.88;
  const stage = currentProgress < 0.18
    ? '第 1 步：横轴标出共同的水果类别'
    : currentProgress < 0.4
      ? '第 2 步：两班共用从 0 开始的纵轴刻度'
      : currentProgress < 0.84
        ? '第 3 步：每类并排画出甲班和乙班两根柱'
        : '第 4 步：读图例并比较同类的两根柱';
  const chartLabel = `双条形统计图，比较甲班和乙班对水果的喜好人数；纵轴范围 0 到 ${DOUBLE_BAR_CHART_MAX_COUNT} 人，每格 ${DOUBLE_BAR_CHART_TICK_STEP} 人，两班共用零基线和刻度。${categories.map(({ label, classA, classB }) => `${label}：甲班 ${classA} 人，乙班 ${classB} 人`).join('；')}。橙子人数相同，苹果甲班多 5 人，乙班喜欢香蕉的有 7 人。数据为虚构教学示例。`;
  const ticks = Array.from(
    { length: DOUBLE_BAR_CHART_MAX_COUNT / DOUBLE_BAR_CHART_TICK_STEP + 1 },
    (_, index) => index * DOUBLE_BAR_CHART_TICK_STEP,
  );

  return (
    <div
      className="primary-animation-stage double-bar-chart-stage"
      tabIndex={0}
      role="region"
      aria-label="双条形统计图，可横向滚动查看；聚焦后使用左右方向键"
      data-testid="double-bar-chart-stage-container"
      onKeyDown={(event) => {
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
        const stage = event.currentTarget;
        const maxScrollLeft = stage.scrollWidth - stage.clientWidth;
        if (maxScrollLeft <= 0) return;
        const direction = event.key === 'ArrowRight' ? 1 : -1;
        const nextScrollLeft = Math.max(0, Math.min(maxScrollLeft, stage.scrollLeft + direction * 48));
        if (nextScrollLeft === stage.scrollLeft) return;
        event.preventDefault();
        stage.scrollLeft = nextScrollLeft;
      }}
    >
      <svg className="primary-svg double-bar-chart-svg" viewBox="0 0 560 390" role="img" aria-label={chartLabel}>
        <text x="24" y="27" className="primary-svg-kicker">双条形统计图 · 同类并列比较两组人数</text>
        <text x="24" y="51" className="primary-svg-small">假设数据：两个班各 20 人，每人选一种最喜欢的水果</text>
        <text x="24" y="80" className="primary-svg-label" data-testid="double-bar-chart-stage">{stage}</text>

        <g className="double-bar-chart-legend" aria-label="图例">
          <rect x="365" y="94" width="13" height="13" rx="2" className="double-bar-chart-bar-a" />
          <text x="384" y="106" className="primary-svg-small">甲班</text>
          <rect x="445" y="94" width="13" height="13" rx="2" className="double-bar-chart-bar-b" />
          <text x="464" y="106" className="primary-svg-small">乙班</text>
        </g>

        {ticks.map((tick) => {
          const y = BASELINE - tick * UNITS_PER_PERSON;
          return (
            <g key={`tick-${tick}`} opacity={axisProgress}>
              {tick > 0 && <line x1="94" y1={y} x2="530" y2={y} className="double-bar-chart-grid" />}
              <text x="82" y={y + 5} textAnchor="end" className="primary-svg-small">{tick}</text>
            </g>
          );
        })}

        <line x1="94" y1={BASELINE - DOUBLE_BAR_CHART_MAX_COUNT * UNITS_PER_PERSON} x2="94" y2={BASELINE} className="double-bar-chart-axis" opacity={axisProgress} />
        <line x1="94" y1={BASELINE} x2="530" y2={BASELINE} className="double-bar-chart-axis" opacity={axisProgress} />
        <text x="28" y="235" textAnchor="middle" transform="rotate(-90 28 235)" className="primary-svg-small" opacity={axisProgress}>人数（{DOUBLE_BAR_CHART_UNIT}）</text>
        <text x="310" y="376" textAnchor="middle" className="primary-svg-small" opacity={axisProgress}>水果类别（每类两根并列柱）</text>

        {categories.map((category, index) => {
          const center = GROUP_CENTERS[index];
          const classAX = center - BAR_GAP / 2 - BAR_WIDTH;
          const classBX = center + BAR_GAP / 2;
          const classAY = BASELINE - category.classA * UNITS_PER_PERSON;
          const classBY = BASELINE - category.classB * UNITS_PER_PERSON;
          const classAHeight = category.classA * UNITS_PER_PERSON * barProgress;
          const classBHeight = category.classB * UNITS_PER_PERSON * barProgress;
          const comparison = describeDoubleBarChartComparison(category);
          return (
            <g key={category.key} data-testid="double-bar-chart-category" data-category={category.label}>
              <rect
                x={classAX}
                y={BASELINE - classAHeight}
                width={BAR_WIDTH}
                height={classAHeight}
                rx="3"
                className="double-bar-chart-bar-a"
                data-testid="double-bar-chart-bar"
                data-series="甲班"
                data-value={category.classA}
              />
              <rect
                x={classBX}
                y={BASELINE - classBHeight}
                width={BAR_WIDTH}
                height={classBHeight}
                rx="3"
                className="double-bar-chart-bar-b"
                data-testid="double-bar-chart-bar"
                data-series="乙班"
                data-value={category.classB}
              />
              {valuesVisible && (
                <>
                  <text x={classAX + BAR_WIDTH / 2} y={classAY - 7} textAnchor="middle" className="primary-svg-small double-bar-chart-value">{category.classA}</text>
                  <text x={classBX + BAR_WIDTH / 2} y={classBY - 7} textAnchor="middle" className="primary-svg-small double-bar-chart-value">{category.classB}</text>
                </>
              )}
              <text x={center} y="345" textAnchor="middle" className="primary-svg-label">{category.label}</text>
              <title>{category.label}：甲班 {category.classA} 人，乙班 {category.classB} 人。{comparison}</title>
            </g>
          );
        })}
      </svg>

      <div className="primary-animation-readout double-bar-chart-readout" data-testid="double-bar-chart-readout" aria-live="polite">
        {categories.map(({ key, label, classA, classB }) => (
          <span key={key}><small>{label}</small><strong>甲 {classA} · 乙 {classB} 人</strong></span>
        ))}
      </div>
      <p className="primary-animation-note">同一类别的两根柱并排、从同一条零基线起画，并共用 0–10 的纵轴刻度；图例区分班级。以上是假设数据，不是实际调查结果；本专题只练习读图和比较，不作推断，也不提供改写数据的入口。</p>
      <span className="sr-only" data-testid="double-bar-chart-progress">当前步骤：{stage}；乙班喜欢香蕉 7 人；苹果甲班比乙班多 5 人；两班喜欢橙子的人数相同，都是 5 人。</span>
    </div>
  );
}

export default PrimaryDoubleBarChartAnimation;
