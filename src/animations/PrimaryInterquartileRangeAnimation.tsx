import {
  PRIMARY_IQR_CASES,
  PRIMARY_IQR_MODELS,
} from '../lib/primaryInterquartileRange';
import type { AnimationProps } from './types';

const START_X = 138;
const STEP_X = 70;
const BOX_WIDTH = 58;

function clamp01(value: number): number {
  return Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));
}

function formatValue(value: number): string {
  return String(value);
}

function quartilePositionIndex(lowerHalfLength: number, upperHalfLength: number, excludedMedian: number | null): {
  q1: number;
  q3: number;
} {
  const excludedMiddleCount = excludedMedian === null ? 0 : 1;
  return {
    q1: (lowerHalfLength - 1) / 2,
    q3: lowerHalfLength + excludedMiddleCount + (upperHalfLength - 1) / 2,
  };
}

export default function PrimaryInterquartileRangeAnimation({ progress }: AnimationProps) {
  const currentProgress = clamp01(progress);
  const showSorted = currentProgress >= 0.25;
  const showQuartiles = currentProgress >= 0.5;
  const showResult = currentProgress >= 0.75;
  const stage = currentProgress < 0.25
    ? '第 1 步：观察两组固定整数记录'
    : currentProgress < 0.5
      ? '第 2 步：按从小到大排序'
      : currentProgress < 0.75
        ? '第 3 步：分成上下半组并分别取中位数'
        : '第 4 步：用 Q₃ 减 Q₁ 得到中间一半的跨度';
  const rows = [
    { id: 'odd', label: '奇数条记录（7 条）', model: PRIMARY_IQR_MODELS.odd, raw: PRIMARY_IQR_CASES.odd },
    { id: 'even', label: '偶数条记录（8 条）', model: PRIMARY_IQR_MODELS.even, raw: PRIMARY_IQR_CASES.even },
  ] as const;
  const imageLabel = `四分位距固定整数记录示例。${showSorted ? '奇数记录排序后为 3、5、6、9、12、14、18；偶数记录排序后为 2、4、6、7、9、10、12、14。' : '分别显示 7 条和 8 条记录。'}${showQuartiles ? '奇数记录 Q1 为 5、Q3 为 14；偶数记录 Q1 为 5、Q3 为 11。' : ''}${showResult ? '四分位距分别为 14 减 5 等于 9，以及 11 减 5 等于 6。' : ''}`;

  return (
    <div
      className="primary-animation-stage primary-iqr-stage"
      role="region"
      aria-label="四分位距舞台，可横向滚动查看；聚焦后使用左右方向键"
      tabIndex={0}
      data-testid="primary-iqr-stage"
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
      <svg className="primary-svg primary-iqr-svg" viewBox="0 0 760 500" role="img" aria-label={imageLabel}>
        <text x="24" y="28" className="primary-svg-kicker">四分位距 · Q₃ 与 Q₁ 之间的跨度</text>
        <text x="24" y="50" className="primary-svg-small">固定虚构整数记录；奇数条排除总中位数，偶数条平分</text>
        <text x="24" y="78" className="primary-svg-label" data-testid="primary-iqr-step">{stage}</text>

        {rows.map((row, rowIndex) => {
          const top = rowIndex === 0 ? 126 : 300;
          const values = showSorted ? row.model.sortedObservations : row.raw;
          const positions = quartilePositionIndex(
            row.model.lowerHalf.length,
            row.model.upperHalf.length,
            row.model.excludedMedian,
          );
          const q1X = START_X + positions.q1 * STEP_X + BOX_WIDTH / 2;
          const q3X = START_X + positions.q3 * STEP_X + BOX_WIDTH / 2;
          const upperStart = row.model.lowerHalf.length + (row.model.excludedMedian === null ? 0 : 1);
          return (
            <g key={row.id} data-testid="primary-iqr-case" data-case={row.id}>
              <text x="24" y={top - 16} className="primary-svg-small">{row.label}</text>
              {values.map((value, index) => {
                const half = !showQuartiles
                  ? 'unassigned'
                  : index < row.model.lowerHalf.length
                    ? 'lower'
                    : index < upperStart
                      ? 'excluded-median'
                      : 'upper';
                const x = START_X + index * STEP_X;
                return (
                  <g
                    key={`${row.id}-${index}`}
                    data-testid="primary-iqr-record"
                    data-case={row.id}
                    data-index={index + 1}
                    data-value={value}
                    data-half={half}
                  >
                    <rect
                      x={x}
                      y={top}
                      width={BOX_WIDTH}
                      height="38"
                      rx="6"
                      className={`primary-iqr-record${showQuartiles ? ` primary-iqr-record--${half}` : ''}`}
                    />
                    <text x={x + BOX_WIDTH / 2} y={top + 25} textAnchor="middle" className="primary-svg-label">{value}</text>
                  </g>
                );
              })}
              {showQuartiles && (
                <>
                  <text x={q1X} y={top + 62} textAnchor="middle" className="primary-svg-small">下半组中位数</text>
                  <text
                    x={q1X}
                    y={top + 81}
                    textAnchor="middle"
                    className="primary-svg-label primary-iqr-quartile"
                    data-testid="primary-iqr-q1"
                    data-case={row.id}
                    data-value={row.model.q1}
                  >Q₁ = {formatValue(row.model.q1)}</text>
                  <text x={q3X} y={top + 62} textAnchor="middle" className="primary-svg-small">上半组中位数</text>
                  <text
                    x={q3X}
                    y={top + 81}
                    textAnchor="middle"
                    className="primary-svg-label primary-iqr-quartile"
                    data-testid="primary-iqr-q3"
                    data-case={row.id}
                    data-value={row.model.q3}
                  >Q₃ = {formatValue(row.model.q3)}</text>
                </>
              )}
              {showResult && (
                <g
                  data-testid="primary-iqr-result"
                  data-case={row.id}
                  data-q1={row.model.q1}
                  data-q3={row.model.q3}
                  data-iqr={row.model.interquartileRange}
                >
                  <line x1={q1X} y1={top + 94} x2={q3X} y2={top + 94} className="primary-iqr-span" />
                  <line x1={q1X} y1={top + 88} x2={q1X} y2={top + 100} className="primary-iqr-span-end" />
                  <line x1={q3X} y1={top + 88} x2={q3X} y2={top + 100} className="primary-iqr-span-end" />
                  <rect x="138" y={top + 106} width="552" height="38" rx="7" className="primary-iqr-result-box" />
                  <text x="154" y={top + 131} className="primary-svg-label">
                    IQR = Q₃ − Q₁ = {formatValue(row.model.q3)} − {formatValue(row.model.q1)} = {formatValue(row.model.interquartileRange)}
                  </text>
                </g>
              )}
            </g>
          );
        })}
        <text x="24" y="480" className="primary-svg-small">IQR 表示 Q₁ 到 Q₃ 之间中间一半（50%）数据的跨度；本专题不计算异常值围栏</text>
      </svg>
      <p className="primary-animation-note primary-iqr-note">本专题采用“下半组和上半组各取中位数”的明确约定：奇数条记录先排除总中位数，偶数条记录平分。不同四分位数约定可能给出不同结果；这里不讨论异常值围栏或其他离散程度指标。</p>
      <span className="sr-only" data-testid="primary-iqr-progress" aria-live="polite">
        当前步骤：{stage}。{showSorted
          ? '奇数记录排序后为 3、5、6、9、12、14、18；偶数记录排序后为 2、4、6、7、9、10、12、14。'
          : '展示 7 条和 8 条固定虚构整数记录。'}{showQuartiles ? '奇数记录下半组中位数 Q1=5、上半组中位数 Q3=14；偶数记录 Q1=5、Q3=11。' : ''}{showResult ? 'IQR=Q3-Q1，分别为 9 和 6。' : '按明示约定分半后读取两个四分位数。'}
      </span>
    </div>
  );
}
