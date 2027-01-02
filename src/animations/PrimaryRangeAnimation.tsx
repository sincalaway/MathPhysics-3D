import {
  PRIMARY_RANGE_CASES,
  PRIMARY_RANGE_MODELS,
} from '../lib/primaryRange';
import type { AnimationProps } from './types';

function clamp01(value: number): number {
  return Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));
}

const rows = [
  { id: 'same-a', label: '记录 A（5 条）', key: 'sameEndpointsA' as const },
  { id: 'same-b', label: '记录 B（6 条）', key: 'sameEndpointsB' as const },
  { id: 'narrower', label: '记录 C（4 条）', key: 'narrower' as const },
];

const axisStart = 190;
const unitsToPixels = 26;
const axisEnd = axisStart + 18 * unitsToPixels;

function pointX(value: number): number {
  return axisStart + value * unitsToPixels;
}

export default function PrimaryRangeAnimation({ progress }: AnimationProps) {
  const currentProgress = clamp01(progress);
  const showEndpoints = currentProgress >= 0.25;
  const showSpan = currentProgress >= 0.5;
  const showComparison = currentProgress >= 0.75;
  const stage = currentProgress < 0.25
    ? '第 1 步：先读三组固定记录'
    : currentProgress < 0.5
      ? '第 2 步：在数轴上找最小值和最大值'
      : currentProgress < 0.75
        ? '第 3 步：用最大值减最小值'
        : '第 4 步：比较端点相同的两组记录';
  const imageLabel = `固定虚构整数记录的极差示例。${showEndpoints ? '已标出各组最小值与最大值。' : '先展示记录。'}${showSpan ? '已显示最大值减最小值的跨度与极差。' : ''}${showComparison ? '记录 A 与 B 的端点相同，极差都为 12；记录 C 的极差为 5。' : ''}`;

  return (
    <div
      className="primary-animation-stage primary-range-stage"
      role="region"
      aria-label="极差舞台，可横向滚动查看；聚焦后使用左右方向键"
      tabIndex={0}
      data-testid="primary-range-stage"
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
      <svg className="primary-svg primary-range-svg" viewBox="0 0 720 565" role="img" aria-label={imageLabel}>
        <text x="24" y="28" className="primary-svg-kicker">极差 · 最大值减最小值</text>
        <text x="24" y="51" className="primary-svg-small">固定虚构整数记录；每条记录保留，极差只取两端</text>
        <text x="24" y="79" className="primary-svg-label" data-testid="primary-range-step">{stage}</text>

        {rows.map((row, rowIndex) => {
          const top = 100 + rowIndex * 138;
          const observations = PRIMARY_RANGE_CASES[row.key];
          const model = PRIMARY_RANGE_MODELS[row.key];
          return (
            <g key={row.id} data-testid="primary-range-case" data-case={row.id}>
              <text x="24" y={top + 17} className="primary-svg-small">{row.label}</text>
              <text x="24" y={top + 43} className="primary-svg-small">记录：{observations.join('、')}</text>
              <line x1={axisStart} y1={top + 91} x2={axisEnd} y2={top + 91} className="primary-range-axis" />
              {Array.from({ length: 7 }, (_, index) => index * 3).map((tick) => {
                const x = pointX(tick);
                return (
                  <g key={`${row.id}-tick-${tick}`}>
                    <line x1={x} y1={top + 86} x2={x} y2={top + 96} className="primary-range-tick" />
                    <text x={x} y={top + 111} textAnchor="middle" className="primary-svg-small">{tick}</text>
                  </g>
                );
              })}
              {showEndpoints && observations.map((value, index) => {
                const copiesBefore = observations.slice(0, index).filter((previous) => previous === value).length;
                const isMinimum = value === model.minimum;
                const isMaximum = value === model.maximum;
                const endpoint = isMinimum && isMaximum ? 'both' : isMinimum ? 'minimum' : isMaximum ? 'maximum' : 'none';
                const endpointClass = endpoint === 'both'
                  ? ' primary-range-record--both'
                  : endpoint === 'minimum'
                    ? ' primary-range-record--minimum'
                    : endpoint === 'maximum'
                      ? ' primary-range-record--maximum'
                      : '';
                return (
                  <circle
                    key={`${row.id}-record-${index}`}
                    cx={pointX(value)}
                    cy={top + 91 - 12 - copiesBefore * 12}
                    r="5.5"
                    className={`primary-range-record${endpointClass}`}
                    data-testid="primary-range-record-point"
                    data-case={row.id}
                    data-value={value}
                    data-endpoint={endpoint}
                  />
                );
              })}
              {showEndpoints && (
                <g data-testid="primary-range-endpoints" data-case={row.id} data-minimum={model.minimum} data-maximum={model.maximum}>
                  <text x={pointX(model.minimum)} y={top + 74} textAnchor="middle" className="primary-svg-small">最小 {model.minimum}</text>
                  <text x={pointX(model.maximum)} y={top + 74} textAnchor="middle" className="primary-svg-small">最大 {model.maximum}</text>
                </g>
              )}
              {showSpan && (
                <g data-testid="primary-range-result" data-case={row.id} data-minimum={model.minimum} data-maximum={model.maximum} data-range={model.range}>
                  <line x1={pointX(model.minimum)} y1={top + 120} x2={pointX(model.maximum)} y2={top + 120} className="primary-range-span" />
                  <line x1={pointX(model.minimum)} y1={top + 115} x2={pointX(model.minimum)} y2={top + 125} className="primary-range-span-end" />
                  <line x1={pointX(model.maximum)} y1={top + 115} x2={pointX(model.maximum)} y2={top + 125} className="primary-range-span-end" />
                  <rect x="180" y={top + 128} width="482" height="28" rx="6" className="primary-range-result-box" />
                  <text x="196" y={top + 147} className="primary-svg-label">R = xₘₐₓ − xₘᵢₙ = {model.maximum} − {model.minimum} = {model.range}</text>
                </g>
              )}
            </g>
          );
        })}
        <text x="24" y="548" className="primary-svg-small">相同极差不表示中间记录相同；极差本身不描述中间数据的分散情况</text>
      </svg>
      <p className="primary-animation-note primary-range-note">极差按 <strong>R = x<sub>max</sub> − x<sub>min</sub></strong> 计算。记录 A 与 B 的最小值和最大值相同，所以极差相同，尽管中间记录不同；极差只由两端决定，不能单独说明中间数据怎样分散。示例记录固定且为虚构数据，不开放输入。</p>
      <span className="sr-only" data-testid="primary-range-progress" aria-live="polite">
        当前步骤：{stage}。{showEndpoints ? '三组记录的最小值和最大值已标出。' : '先展示三组固定整数记录。'}{showSpan ? '极差分别为 12、12 和 5。' : ''}{showComparison ? '前两组端点相同但内部记录不同。' : ''}
      </span>
    </div>
  );
}
