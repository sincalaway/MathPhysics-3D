import {
  PRIMARY_MODE_CASES,
  PRIMARY_MODE_MODELS,
} from '../lib/primaryMode';
import type { AnimationProps } from './types';

function clamp01(value: number): number {
  return Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));
}

export default function PrimaryModeAnimation({ progress }: AnimationProps) {
  const currentProgress = clamp01(progress);
  const showSorted = currentProgress >= 0.25;
  const showFrequencies = currentProgress >= 0.5;
  const showResult = currentProgress >= 0.75;
  const stage = currentProgress < 0.25
    ? '第 1 步：先看三组固定记录'
    : currentProgress < 0.5
      ? '第 2 步：整理记录顺序'
      : currentProgress < 0.75
        ? '第 3 步：逐值统计频数'
        : '第 4 步：找最高频数与众数';
  const rows = [
    { id: 'unique', label: '单一众数（7 条）', model: PRIMARY_MODE_MODELS.unique, raw: PRIMARY_MODE_CASES.unique },
    { id: 'multiple', label: '并列众数（6 条）', model: PRIMARY_MODE_MODELS.multiple, raw: PRIMARY_MODE_CASES.multiple },
    { id: 'none', label: '无众数（4 条）', model: PRIMARY_MODE_MODELS.none, raw: PRIMARY_MODE_CASES.none },
  ] as const;
  const imageLabel = `固定虚构整数记录的众数示例。${showSorted ? '已整理三组记录。' : '展示三组原始记录。'}${showFrequencies ? '逐值频数已显示。' : ''}${showResult ? '唯一众数为 6；并列众数为 1 和 2；最后一组无众数。' : ''}`;

  return (
    <div
      className="primary-animation-stage primary-mode-stage"
      role="region"
      aria-label="众数舞台，可横向滚动查看；聚焦后使用左右方向键"
      tabIndex={0}
      data-testid="primary-mode-stage"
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
      <svg className="primary-svg primary-mode-svg" viewBox="0 0 720 560" role="img" aria-label={imageLabel}>
        <text x="24" y="28" className="primary-svg-kicker">众数 · 统计频数并找最常出现的值</text>
        <text x="24" y="51" className="primary-svg-small">固定虚构整数记录；每条记录都计一次，重复值保留</text>
        <text x="24" y="79" className="primary-svg-label" data-testid="primary-mode-step">{stage}</text>

        {rows.map((row, rowIndex) => {
          const top = 105 + rowIndex * 143;
          const values = showSorted ? row.model.sortedObservations : row.raw;
          const resultLabel = row.model.hasMode
            ? `众数：${row.model.modes.join('、')}（最高频数 ${row.model.maximumFrequency}）`
            : `无众数（四个不同值各出现 ${row.model.maximumFrequency} 次）`;
          return (
            <g key={row.id} data-testid="primary-mode-case" data-case={row.id}>
              <text x="24" y={top + 17} className="primary-svg-small">{row.label}</text>
              <text x="24" y={top + 44} className="primary-svg-small">{showSorted ? '整理后' : '原记录'}</text>
              {values.map((value, index) => {
                const isMode = showResult && row.model.modes.includes(value);
                const x = 204 + index * 46;
                return (
                  <g key={`${row.id}-${index}`} data-testid="primary-mode-value" data-case={row.id} data-value={value}>
                    <rect
                      x={x}
                      y={top + 25}
                      width="38"
                      height="28"
                      rx="5"
                      className={`primary-mode-value${isMode ? ' primary-mode-value--mode' : ''}`}
                      data-testid={isMode ? 'primary-mode-highlight' : undefined}
                    />
                    <text x={x + 19} y={top + 44} textAnchor="middle" className="primary-svg-label">{value}</text>
                  </g>
                );
              })}
              {showFrequencies && (
                <g data-testid="primary-mode-frequency-row" data-case={row.id}>
                  <text x="24" y={top + 83} className="primary-svg-small">逐值频数</text>
                  {row.model.frequencies.map((item, index) => {
                    const isMaximum = item.frequency === row.model.maximumFrequency;
                    const x = 204 + index * 108;
                    return (
                      <g key={`${row.id}-frequency-${item.value}`} data-testid="primary-mode-frequency" data-case={row.id} data-value={item.value} data-frequency={item.frequency}>
                        <rect
                          x={x}
                          y={top + 64}
                          width="98"
                          height="28"
                          rx="5"
                          className={`primary-mode-frequency-box${isMaximum ? ' primary-mode-frequency-box--maximum' : ''}`}
                        />
                        <text x={x + 49} y={top + 83} textAnchor="middle" className="primary-svg-small">{item.value} → {item.frequency} 次</text>
                      </g>
                    );
                  })}
                </g>
              )}
              {showResult && (
                <g data-testid="primary-mode-result" data-case={row.id} data-mode={row.model.hasMode ? row.model.modes.join(',') : 'none'} data-maximum-frequency={row.model.maximumFrequency}>
                  <rect x="204" y={top + 101} width="458" height="29" rx="6" className="primary-mode-result-box" />
                  <text x="218" y={top + 121} className="primary-svg-label">{resultLabel}</text>
                </g>
              )}
            </g>
          );
        })}
        <text x="24" y="542" className="primary-svg-small">并列最高频数的值都是众数；若每个不同值同频且无人更常出现，则无众数</text>
      </svg>
      <p className="primary-animation-note primary-mode-note">先为每个不同数值计数，再比较频数。最高频数若由多个值共同达到，它们都是众数；本例四个不同值各出现一次，因此没有值比其他值更常出现，按本专题采用的教材约定说明无众数。三组数据固定，不开放输入。</p>
      <span className="sr-only" data-testid="primary-mode-progress" aria-live="polite">
        当前步骤：{stage}。{showSorted
          ? '唯一众数示例排序后为 3、3、4、5、6、6、6；并列示例为 1、1、2、2、3、4；无众数示例为 2、5、7、9。'
          : '展示三组固定整数记录。'}{showFrequencies ? '逐值频数已列出。' : ''}{showResult ? '众数分别为 6、1 和 2；最后一组无众数。' : ''}
      </span>
    </div>
  );
}
