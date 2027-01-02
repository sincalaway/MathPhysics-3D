import {
  PRIMARY_MAD_CASES,
  PRIMARY_MAD_MODELS,
} from '../lib/primaryMeanAbsoluteDeviation';
import type { AnimationProps } from './types';

function clamp01(value: number): number {
  return Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));
}

function formatValue(value: number): string {
  return String(value);
}

export default function PrimaryMeanAbsoluteDeviationAnimation({ progress }: AnimationProps) {
  const currentProgress = clamp01(progress);
  const showMean = currentProgress >= 0.25;
  const showDeviations = currentProgress >= 0.5;
  const showResult = currentProgress >= 0.75;
  const stage = currentProgress < 0.25
    ? '第 1 步：观察固定整数记录'
    : currentProgress < 0.5
      ? '第 2 步：先求记录的算术平均数'
      : currentProgress < 0.75
        ? '第 3 步：求每条记录到平均数的绝对偏差'
        : '第 4 步：把绝对偏差取平均';
  const rows = [
    { id: 'even-around-mean', label: '记录 A：平均数两侧的固定值', model: PRIMARY_MAD_MODELS.evenAroundMean, raw: PRIMARY_MAD_CASES.evenAroundMean },
    { id: 'symmetric-spread', label: '记录 B：另一组固定值', model: PRIMARY_MAD_MODELS.symmetricSpread, raw: PRIMARY_MAD_CASES.symmetricSpread },
  ] as const;
  const imageLabel = `关于算术平均数的平均绝对偏差示例。${showMean ? '两组记录的算术平均数都是 4。' : '展示两组各四条固定整数记录。'}${showDeviations ? '第一组绝对偏差为 2、0、0、2；第二组为 3、1、1、3。' : ''}${showResult ? '两组平均绝对偏差分别为 1 和 2。' : ''}`;

  return (
    <div
      className="primary-animation-stage primary-mad-stage"
      role="region"
      aria-label="平均绝对偏差舞台，可横向滚动查看；聚焦后使用左右方向键"
      tabIndex={0}
      data-testid="primary-mad-stage"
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
      <svg className="primary-svg primary-mad-svg" viewBox="0 0 760 540" role="img" aria-label={imageLabel}>
        <text x="24" y="28" className="primary-svg-kicker">平均绝对偏差 · 以算术平均数为中心</text>
        <text x="24" y="50" className="primary-svg-small">两组各四条固定虚构整数记录；每一项都保留</text>
        <text x="24" y="78" className="primary-svg-label" data-testid="primary-mad-step">{stage}</text>

        {rows.map((row, rowIndex) => {
          const top = rowIndex === 0 ? 130 : 316;
          const values = row.model.observations;
          return (
            <g key={row.id} data-testid="primary-mad-case" data-case={row.id}>
              <text x="24" y={top - 21} className="primary-svg-small">{row.label}</text>
              {values.map((value, index) => {
                const x = 108 + index * 148;
                return (
                  <g key={`${row.id}-${index}`} data-testid="primary-mad-record" data-case={row.id} data-index={index + 1} data-value={value}>
                    <rect x={x} y={top} width="118" height="38" rx="6" className="primary-mad-record" />
                    <text x={x + 59} y={top + 25} textAnchor="middle" className="primary-svg-label">x{index + 1} = {value}</text>
                  </g>
                );
              })}

              {showMean && (
                <text
                  x="108"
                  y={top + 61}
                  className="primary-svg-label primary-mad-mean"
                  data-testid="primary-mad-mean"
                  data-case={row.id}
                  data-value={row.model.mean}
                >x̄ = ({row.model.observations.join(' + ')}) ÷ {row.model.count} = {formatValue(row.model.mean)}</text>
              )}

              {showDeviations && (
                <g data-testid="primary-mad-deviation-row" data-case={row.id}>
                  <text x="24" y={top + 92} className="primary-svg-small">|xᵢ−x̄|</text>
                  {row.model.deviations.map((deviation, index) => {
                    const x = 108 + index * 148;
                    return (
                      <g key={`${row.id}-deviation-${index}`} data-testid="primary-mad-deviation" data-case={row.id} data-index={index + 1} data-value={deviation}>
                        <rect x={x} y={top + 74} width="118" height="34" rx="6" className="primary-mad-deviation-box" />
                        <text x={x + 59} y={top + 96} textAnchor="middle" className="primary-svg-label">{formatValue(deviation)}</text>
                      </g>
                    );
                  })}
                </g>
              )}

              {showResult && (
                <g data-testid="primary-mad-result" data-case={row.id} data-mean={row.model.mean} data-mad={row.model.meanAbsoluteDeviation}>
                  <rect x="108" y={top + 120} width="562" height="38" rx="7" className="primary-mad-result-box" />
                  <text x="124" y={top + 145} className="primary-svg-label">
                    MAD = ({row.model.deviations.map(formatValue).join(' + ')}) ÷ {row.model.count} = {formatValue(row.model.meanAbsoluteDeviation)}
                  </text>
                </g>
              )}
            </g>
          );
        })}
        <text x="24" y="520" className="primary-svg-small">MAD 表示各记录到算术平均数的距离的平均值；它不是中位绝对偏差</text>
      </svg>
      <p className="primary-animation-note primary-mad-note">步骤顺序：先求算术平均数 x̄，再计算每项 |xᵢ−x̄|，最后求这些距离的平均值。本页只演示固定记录，不扩展到中位绝对偏差、极差、四分位距或其他统计量。</p>
      <span className="sr-only" data-testid="primary-mad-progress" aria-live="polite">
        当前步骤：{stage}。{showMean ? '两组记录的算术平均数都是 4。' : '显示两组各四条固定虚构整数记录。'}{showDeviations ? '第一组绝对偏差为 2、0、0、2；第二组为 3、1、1、3。' : ''}{showResult ? '以算术平均数为中心的平均绝对偏差分别为 1 和 2。' : '最后将各绝对偏差相加并除以记录条数。'}
      </span>
    </div>
  );
}
