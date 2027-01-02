import {
  PRIMARY_MEDIAN_CASES,
  PRIMARY_MEDIAN_MODELS,
} from '../lib/primaryMedian';
import type { AnimationProps } from './types';

function clamp01(value: number): number {
  return Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));
}

export default function PrimaryMedianAnimation({ progress }: AnimationProps) {
  const currentProgress = clamp01(progress);
  const showSorted = currentProgress >= 0.25;
  const showMiddle = currentProgress >= 0.5;
  const showResult = currentProgress >= 0.75;
  const stage = currentProgress < 0.25
    ? '第 1 步：先看两组固定记录'
    : currentProgress < 0.5
      ? '第 2 步：分别从小到大排序'
      : currentProgress < 0.75
        ? '第 3 步：定位一个或两个中央值'
        : '第 4 步：按记录条数求中位数';
  const rows = [
    { id: 'odd', label: '奇数个（7 条）', model: PRIMARY_MEDIAN_MODELS.odd, raw: PRIMARY_MEDIAN_CASES.odd },
    { id: 'even', label: '偶数个（6 条）', model: PRIMARY_MEDIAN_MODELS.even, raw: PRIMARY_MEDIAN_CASES.even },
  ] as const;
  const imageLabel = `固定虚构整数记录中位数示例。${showSorted ? '奇数记录排序后为 5、5、7、8、9、12、14；偶数记录排序后为 2、4、6、7、10、12。' : '分别有 7 条和 6 条记录。'}${showMiddle ? '奇数记录中央值是 8；偶数记录中央值是 6 和 7。' : ''}${showResult ? '奇数记录中位数为 8；偶数记录中位数为 (6+7)/2=6.5。' : ''}`;

  return (
    <div
      className="primary-animation-stage primary-median-stage"
      role="region"
      aria-label="中位数舞台，可横向滚动查看；聚焦后使用左右方向键"
      tabIndex={0}
      data-testid="primary-median-stage"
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
      <svg className="primary-svg primary-median-svg" viewBox="0 0 720 432" role="img" aria-label={imageLabel}>
        <text x="24" y="28" className="primary-svg-kicker">中位数 · 排序后寻找中央值</text>
        <text x="24" y="50" className="primary-svg-small">固定虚构整数记录；先排序，再看中央位置</text>
        <text x="24" y="78" className="primary-svg-label" data-testid="primary-median-step">{stage}</text>

        {rows.map((row, rowIndex) => {
          const top = rowIndex === 0 ? 124 : 273;
          const values = showSorted ? row.model.sortedObservations : row.raw;
          const middleIndices = new Set(row.model.middleIndices);
          return (
            <g key={row.id} data-testid="primary-median-case" data-case={row.id}>
              <text x="24" y={top - 11} className="primary-svg-small">{row.label}</text>
              {values.map((value, index) => {
                const isMiddle = showMiddle && middleIndices.has(index);
                const x = 138 + index * 68;
                return (
                  <g key={`${row.id}-${index}`} data-testid="primary-median-value" data-case={row.id} data-index={index + 1} data-value={value}>
                    <rect
                      x={x}
                      y={top}
                      width="56"
                      height="40"
                      rx="6"
                      className={`primary-median-record${isMiddle ? ` primary-median-record--${row.id}` : ''}`}
                      data-testid={isMiddle ? 'primary-median-middle' : undefined}
                    />
                    <text x={x + 28} y={top + 26} textAnchor="middle" className="primary-svg-label">{value}</text>
                  </g>
                );
              })}
              {showMiddle && (
                <text x="138" y={top + 61} className="primary-svg-small" data-testid="primary-median-middle-label" data-case={row.id}>
                  {row.id === 'odd' ? '第 4 项是唯一的中央值' : '第 3、4 项是两个中央值'}
                </text>
              )}
              {showResult && (
                <g data-testid="primary-median-result" data-case={row.id} data-median={row.model.median}>
                  <rect x="138" y={top + 74} width="466" height="42" rx="7" className="primary-median-result-box" />
                  <text x="156" y={top + 101} className="primary-svg-label">
                    {row.id === 'odd' ? '中位数 M = 8' : '中位数 M = (6 + 7) ÷ 2 = 6.5'}
                  </text>
                </g>
              )}
            </g>
          );
        })}
        <text x="24" y="420" className="primary-svg-small">重复记录各自保留；本例只演示固定数据的中位数</text>
      </svg>
      <p className="primary-animation-note primary-median-note">先把记录按从小到大排列。奇数条记录取唯一的正中间一项；偶数条记录取两个中央值的算术平均。本例不讲众数、异常值判断、箱线图或总体推断，也不开放输入数据。</p>
      <span className="sr-only" data-testid="primary-median-progress" aria-live="polite">
        当前步骤：{stage}。{showSorted
          ? '奇数记录排序后为 5、5、7、8、9、12、14；偶数记录排序后为 2、4、6、7、10、12。'
          : '显示两组固定虚构整数记录。'}{showMiddle ? '奇数组第4项8是中央值；偶数组第3项6和第4项7是两个中央值。' : ''}{showResult ? '中位数分别为8和6.5。' : '演示记录条数为奇数或偶数时的中央位置。'}
      </span>
    </div>
  );
}
