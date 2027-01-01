import {
  PRIMARY_BOX_PLOT_MODEL,
  PRIMARY_BOX_PLOT_OBSERVATIONS,
} from '../lib/primaryBoxPlot';
import type { AnimationProps } from './types';

const DOMAIN_MIN = 0;
const DOMAIN_MAX = 12;
const AXIS_START_X = 92;
const AXIS_END_X = 548;
const AXIS_Y = 306;
const PLOT_Y = 262;

function clamp01(value: number): number {
  return Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));
}

function xForValue(value: number): number {
  return AXIS_START_X + ((value - DOMAIN_MIN) / (DOMAIN_MAX - DOMAIN_MIN)) * (AXIS_END_X - AXIS_START_X);
}

export default function PrimaryBoxPlotAnimation({ progress }: AnimationProps) {
  const currentProgress = clamp01(progress);
  const hasMedian = currentProgress >= 0.25;
  const hasQuartiles = currentProgress >= 0.5;
  const isFinal = currentProgress >= 0.75;
  const stage = currentProgress < 0.25
    ? '第 1 步：把七条固定记录从小到大排列'
    : currentProgress < 0.5
      ? '第 2 步：找总体中位数，并把它排除后分成两半'
      : currentProgress < 0.75
        ? '第 3 步：分别取下半组与上半组的中位数'
        : '第 4 步：按五数概括画出箱与须';
  const summary = PRIMARY_BOX_PLOT_MODEL.fiveNumberSummary;
  const sortedText = PRIMARY_BOX_PLOT_MODEL.sortedObservations.join('、');
  const fiveNumberText = [summary.minimum, summary.q1, summary.median, summary.q3, summary.maximum].join('、');
  const imageLabel = `固定七个整数记录：${PRIMARY_BOX_PLOT_OBSERVATIONS.join('、')}；排序后为 ${sortedText}。${hasMedian ? '总体中位数 Q₂=5；排除它后，下半组为 2、3、4，上半组为 7、9、11。' : ''}${hasQuartiles ? '按两半各自的中位数约定，Q₁=3、Q₃=9。' : ''}${isFinal ? `五数概括依次为最小值 ${summary.minimum}、Q₁ ${summary.q1}、Q₂ ${summary.median}、Q₃ ${summary.q3}、最大值 ${summary.maximum}；箱从 Q₁ 延伸到 Q₃，须延伸到最小值和最大值。` : ''}`;
  const marks = [
    { key: 'minimum', label: '最小值', value: summary.minimum },
    { key: 'q1', label: 'Q₁', value: summary.q1 },
    { key: 'median', label: 'Q₂ 中位数', value: summary.median },
    { key: 'q3', label: 'Q₃', value: summary.q3 },
    { key: 'maximum', label: '最大值', value: summary.maximum },
  ];

  return (
    <div
      className="primary-animation-stage primary-box-plot-stage"
      role="region"
      aria-label="箱线图舞台，可横向滚动查看；聚焦后使用左右方向键"
      tabIndex={0}
      data-testid="primary-box-plot-stage"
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
      <svg className="primary-svg primary-box-plot-svg" viewBox="0 0 640 360" role="img" aria-label={imageLabel}>
        <text x="28" y="29" className="primary-svg-kicker">箱线图 · 从五数概括到箱与须</text>
        <text x="28" y="53" className="primary-svg-small">固定七条整数记录（不代表实际调查数据）</text>
        <text x="28" y="82" className="primary-svg-label" data-testid="primary-box-plot-step">{stage}</text>

        <text x="34" y="122" className="primary-svg-small">记录</text>
        {PRIMARY_BOX_PLOT_OBSERVATIONS.map((value, index) => (
          <g key={`record-${index}`} data-testid="primary-box-plot-record" data-value={value}>
            <rect x={78 + index * 72} y="98" width="56" height="38" rx="5" className="primary-box-plot-record" />
            <text x={106 + index * 72} y="123" textAnchor="middle" className="primary-svg-label">{value}</text>
          </g>
        ))}

        <text x="34" y="164" className="primary-svg-small">排序</text>
        {PRIMARY_BOX_PLOT_MODEL.sortedObservations.map((value, index) => {
          const isMedian = hasMedian && value === summary.median;
          const isQuartile = hasQuartiles && (value === summary.q1 || value === summary.q3);
          return (
            <g key={`sorted-${index}`} data-testid="primary-box-plot-sorted-value" data-value={value}>
              <rect
                x={78 + index * 72}
                y="142"
                width="56"
                height="38"
                rx="5"
                className={`primary-box-plot-sorted${isMedian ? ' primary-box-plot-sorted--median' : ''}${isQuartile ? ' primary-box-plot-sorted--quartile' : ''}`}
              />
              <text x={106 + index * 72} y="167" textAnchor="middle" className="primary-svg-label">{value}</text>
            </g>
          );
        })}

        {hasMedian && (
          <g data-testid="primary-box-plot-halves">
            <text x="106" y="202" textAnchor="middle" className="primary-svg-small">下半组：2、3、4</text>
            <text x="322" y="202" textAnchor="middle" className="primary-svg-label">Q₂ = 5</text>
            <text x="502" y="202" textAnchor="middle" className="primary-svg-small">上半组：7、9、11</text>
          </g>
        )}
        {hasQuartiles && (
          <text x="320" y="224" textAnchor="middle" className="primary-svg-small" data-testid="primary-box-plot-quartiles">
            排除 Q₂ 后，两半各取中位数：Q₁ = 3，Q₃ = 9
          </text>
        )}

        {isFinal && (
          <g data-testid="primary-box-plot-diagram">
            <line x1={xForValue(summary.minimum)} y1={PLOT_Y} x2={xForValue(summary.q1)} y2={PLOT_Y} className="primary-box-plot-whisker" />
            <line x1={xForValue(summary.q3)} y1={PLOT_Y} x2={xForValue(summary.maximum)} y2={PLOT_Y} className="primary-box-plot-whisker" />
            <line x1={xForValue(summary.minimum)} y1={PLOT_Y - 14} x2={xForValue(summary.minimum)} y2={PLOT_Y + 14} className="primary-box-plot-cap" />
            <line x1={xForValue(summary.maximum)} y1={PLOT_Y - 14} x2={xForValue(summary.maximum)} y2={PLOT_Y + 14} className="primary-box-plot-cap" />
            <rect
              x={xForValue(summary.q1)}
              y={PLOT_Y - 22}
              width={xForValue(summary.q3) - xForValue(summary.q1)}
              height="44"
              className="primary-box-plot-box"
              data-testid="primary-box-plot-box"
              data-q1={summary.q1}
              data-q3={summary.q3}
            />
            <line x1={xForValue(summary.median)} y1={PLOT_Y - 22} x2={xForValue(summary.median)} y2={PLOT_Y + 22} className="primary-box-plot-median" data-testid="primary-box-plot-median" data-value={summary.median} />
            <line x1={AXIS_START_X} y1={AXIS_Y} x2={AXIS_END_X} y2={AXIS_Y} className="primary-box-plot-axis" />
            {Array.from({ length: DOMAIN_MAX - DOMAIN_MIN + 1 }, (_, index) => DOMAIN_MIN + index).map((tick) => (
              <g key={`tick-${tick}`}>
                <line x1={xForValue(tick)} y1={AXIS_Y - 4} x2={xForValue(tick)} y2={AXIS_Y + 4} className="primary-box-plot-axis" />
                <text x={xForValue(tick)} y={AXIS_Y + 18} textAnchor="middle" className="primary-svg-small">{tick}</text>
              </g>
            ))}
            {marks.map((mark) => (
              <g key={mark.key} data-testid="primary-box-plot-mark" data-summary-key={mark.key} data-value={mark.value}>
                <line x1={xForValue(mark.value)} y1="238" x2={xForValue(mark.value)} y2="245" className="primary-box-plot-mark-guide" />
              </g>
            ))}
            <text x="320" y="348" textAnchor="middle" className="primary-svg-small">箱：Q₁ 至 Q₃；须：最小值至 Q₁、Q₃ 至最大值</text>
          </g>
        )}
      </svg>

      <div className="primary-animation-readout primary-box-plot-readout" data-testid="primary-box-plot-readout" aria-live="polite">
        {marks.map((mark) => (
          <span key={mark.key} data-testid="primary-box-plot-summary-value" data-summary-key={mark.key} data-value={mark.value}>
            <small>{mark.label}</small>
            <strong>{isFinal ? mark.value : '待计算'}</strong>
          </span>
        ))}
      </div>
      <p className="primary-animation-note primary-box-plot-note">本例有七个整数，先排序并找总体中位数 Q₂；因为数据个数为奇数，按本例采用的约定排除 Q₂，再分别取下半组与上半组的中位数作为 Q₁、Q₃。箱从 Q₁ 到 Q₃，须延到最小值和最大值；本专题不使用异常值围栏或组间推断。</p>
      <span className="sr-only" data-testid="primary-box-plot-progress">当前步骤：{stage}。排序后数据为 {sortedText}。{hasMedian ? '总体中位数 Q₂=5；两半分别为 2、3、4 与 7、9、11。' : ''}{hasQuartiles ? 'Q₁=3，Q₃=9。' : ''}{isFinal ? `五数概括为 ${fiveNumberText}。` : '进度只控制讲解步骤，不表示时间。'}</span>
    </div>
  );
}
