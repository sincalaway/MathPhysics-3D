import {
  PRIMARY_VARIANCE_STANDARD_DEVIATION_CASES,
  PRIMARY_VARIANCE_STANDARD_DEVIATION_MODELS,
} from '../lib/primaryVarianceStandardDeviation';
import type { AnimationProps } from './types';

function clamp01(value: number): number {
  return Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));
}

function formatValue(value: number): string {
  return String(value);
}

export default function PrimaryVarianceStandardDeviationAnimation({ progress }: AnimationProps) {
  const currentProgress = clamp01(progress);
  const showMean = currentProgress >= 0.2;
  const showDeviations = currentProgress >= 0.4;
  const showSquares = currentProgress >= 0.6;
  const showResults = currentProgress >= 0.8;
  const stage = currentProgress < 0.2
    ? '第 1 步：观察固定整数记录'
    : currentProgress < 0.4
      ? '第 2 步：先求记录整体的算术平均数 μ'
      : currentProgress < 0.6
        ? '第 3 步：计算每条记录与 μ 的偏差'
        : currentProgress < 0.8
          ? '第 4 步：把每个偏差平方'
          : '第 5 步：平均平方偏差，再开平方';
  const rows = [
    { id: 'narrower-spread', label: '记录 A：较集中的固定值', model: PRIMARY_VARIANCE_STANDARD_DEVIATION_MODELS.narrowerSpread, raw: PRIMARY_VARIANCE_STANDARD_DEVIATION_CASES.narrowerSpread },
    { id: 'wider-spread', label: '记录 B：较分散的固定值', model: PRIMARY_VARIANCE_STANDARD_DEVIATION_MODELS.widerSpread, raw: PRIMARY_VARIANCE_STANDARD_DEVIATION_CASES.widerSpread },
    { id: 'no-spread', label: '记录 C：每条记录相同', model: PRIMARY_VARIANCE_STANDARD_DEVIATION_MODELS.noSpread, raw: PRIMARY_VARIANCE_STANDARD_DEVIATION_CASES.noSpread },
  ] as const;
  const imageLabel = `固定整数记录的总体方差与标准差分步示例。${showMean ? '三组记录的平均数均为 2。' : '显示三组各四条固定整数记录。'}${showDeviations ? '前两组偏差分别为负一、负一、正一、正一，以及负二、负二、正二、正二。' : ''}${showSquares ? '偏差平方分别为全 1、全 4 和全 0。' : ''}${showResults ? '三组方差分别为 1、4、0，标准差分别为 1、2、0。' : ''}`;

  return (
    <div
      className="primary-animation-stage primary-variance-stage"
      role="region"
      aria-label="方差与标准差舞台，可横向滚动查看；聚焦后使用左右方向键"
      tabIndex={0}
      data-testid="primary-variance-stage"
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
      <svg className="primary-svg primary-variance-svg" viewBox="0 0 760 740" role="img" aria-label={imageLabel}>
        <text x="24" y="28" className="primary-svg-kicker">固定数据的总体方差与标准差</text>
        <text x="24" y="50" className="primary-svg-small">每组是本例所描述的全部记录；方差除以 N，不用 n−1</text>
        <text x="24" y="78" className="primary-svg-label" data-testid="primary-variance-step">{stage}</text>

        {rows.map((row, rowIndex) => {
          const top = 132 + rowIndex * 190;
          return (
            <g key={row.id} data-testid="primary-variance-case" data-case={row.id}>
              <text x="24" y={top - 18} className="primary-svg-small">{row.label}</text>
              {row.model.observations.map((value, index) => {
                const x = 112 + index * 140;
                return (
                  <g key={`${row.id}-${index}`} data-testid="primary-variance-record" data-case={row.id} data-index={index + 1} data-value={value}>
                    <rect x={x} y={top} width="118" height="34" rx="6" className="primary-variance-record" />
                    <text x={x + 59} y={top + 23} textAnchor="middle" className="primary-svg-label">x{index + 1} = {value}</text>
                  </g>
                );
              })}

              {showMean && (
                <text x="112" y={top + 57} className="primary-svg-label primary-variance-mean" data-testid="primary-variance-mean" data-case={row.id} data-value={row.model.mean}>
                  μ = ({row.model.observations.join(' + ')}) ÷ {row.model.count} = {formatValue(row.model.mean)}
                </text>
              )}

              {showDeviations && (
                <g data-testid="primary-variance-deviation-row" data-case={row.id}>
                  <text x="24" y={top + 91} className="primary-svg-small">xᵢ−μ</text>
                  {row.model.deviations.map((value, index) => {
                    const x = 112 + index * 140;
                    return (
                      <g key={`${row.id}-deviation-${index}`} data-testid="primary-variance-deviation" data-case={row.id} data-index={index + 1} data-value={value}>
                        <rect x={x} y={top + 70} width="118" height="32" rx="6" className="primary-variance-deviation-box" />
                        <text x={x + 59} y={top + 91} textAnchor="middle" className="primary-svg-label">{formatValue(value)}</text>
                      </g>
                    );
                  })}
                </g>
              )}

              {showSquares && (
                <g data-testid="primary-variance-square-row" data-case={row.id}>
                  <text x="24" y={top + 127} className="primary-svg-small">(xᵢ−μ)²</text>
                  {row.model.squaredDeviations.map((value, index) => {
                    const x = 112 + index * 140;
                    return (
                      <g key={`${row.id}-square-${index}`} data-testid="primary-variance-square" data-case={row.id} data-index={index + 1} data-value={value}>
                        <rect x={x} y={top + 106} width="118" height="32" rx="6" className="primary-variance-square-box" />
                        <text x={x + 59} y={top + 127} textAnchor="middle" className="primary-svg-label">{formatValue(value)}</text>
                      </g>
                    );
                  })}
                </g>
              )}

              {showResults && (
                <g data-testid="primary-variance-result" data-case={row.id} data-variance={row.model.populationVariance} data-standard-deviation={row.model.populationStandardDeviation}>
                  <rect x="112" y={top + 145} width="616" height="42" rx="7" className="primary-variance-result-box" />
                  <text x="126" y={top + 162} className="primary-svg-small">
                    σ² = ({row.model.squaredDeviations.map(formatValue).join(' + ')}) ÷ {row.model.count} = {formatValue(row.model.populationVariance)}
                  </text>
                  <text x="126" y={top + 180} className="primary-svg-small">
                    σ = √{formatValue(row.model.populationVariance)} = {formatValue(row.model.populationStandardDeviation)}
                  </text>
                </g>
              )}
            </g>
          );
        })}
        <text x="24" y="714" className="primary-svg-small">方差单位是原单位的平方；标准差开平方后回到原记录单位</text>
      </svg>
      <p className="primary-animation-note primary-variance-note">步骤顺序：求整体均值 μ → 逐条计算 xᵢ−μ → 平方并求平均得到总体方差 σ² → 开平方得到标准差 σ。仅描述固定记录本身，不用样本 n−1 公式，也不作总体推断。</p>
      <span className="sr-only" data-testid="primary-variance-progress" aria-live="polite">
        当前步骤：{stage}。{showMean ? '三组记录的平均数都是 2。' : '展示三组各四条固定整数记录。'}{showDeviations ? '逐项偏差依次为负一、负一、正一、正一；负二、负二、正二、正二；以及四个零。' : ''}{showSquares ? '平均平方偏差，也就是方差，依次为 1、4、0。' : ''}{showResults ? '开平方后标准差依次为 1、2、0。' : '把平方偏差总和除以 N，再对方差开平方。'}
      </span>
    </div>
  );
}
