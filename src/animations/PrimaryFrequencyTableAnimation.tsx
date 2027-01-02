import {
  PRIMARY_FREQUENCY_TABLE_MODEL,
  PRIMARY_FREQUENCY_TABLE_RECORDS,
} from '../lib/primaryFrequencyTable';
import type { AnimationProps } from './types';

function clamp01(value: number): number {
  return Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));
}

export default function PrimaryFrequencyTableAnimation({ progress }: AnimationProps) {
  const currentProgress = clamp01(progress);
  const showDistinctValues = currentProgress >= 0.25;
  const showFrequencyTable = currentProgress >= 0.5;
  const showTotal = currentProgress >= 0.75;
  const stage = currentProgress < 0.25
    ? '第 1 步：逐条查看固定记录'
    : currentProgress < 0.5
      ? '第 2 步：找出不同整数并按升序排列'
      : currentProgress < 0.75
        ? '第 3 步：为每个数值逐条计数'
        : '第 4 步：核对频数合计与记录条数';
  const frequencyExpression = PRIMARY_FREQUENCY_TABLE_MODEL.rows
    .map((row) => row.frequency)
    .join(' + ');
  const imageLabel = `固定整数频数表。${showDistinctValues ? '不同数值按升序排列为 1、2、3、4、5。' : '展示 15 条原始记录。'}${showFrequencyTable ? '频数依次为 3、4、3、3、2。' : ''}${showTotal ? '频数合计 15，与原记录条数相等。' : ''}`;

  return (
    <div
      className="primary-animation-stage primary-frequency-table-stage"
      role="region"
      aria-label="固定整数频数表舞台，可横向滚动查看；聚焦后使用左右方向键"
      tabIndex={0}
      data-testid="primary-frequency-table-stage"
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
      <svg className="primary-svg primary-frequency-table-svg" viewBox="0 0 720 640" role="img" aria-label={imageLabel}>
        <text x="24" y="29" className="primary-svg-kicker">频数表 · 按整数值逐项计数</text>
        <text x="24" y="53" className="primary-svg-small">固定虚构记录；每条记录各计一次，重复值保留</text>
        <text x="24" y="82" className="primary-svg-label" data-testid="primary-frequency-table-step">{stage}</text>

        <text x="30" y="111" className="primary-svg-small">原始记录（共 {PRIMARY_FREQUENCY_TABLE_MODEL.recordCount} 条）</text>
        {PRIMARY_FREQUENCY_TABLE_RECORDS.map((value, index) => {
          const column = index % 5;
          const row = Math.floor(index / 5);
          const x = 34 + column * 132;
          const y = 123 + row * 40;
          return (
            <g key={`record-${index}`} data-testid="primary-frequency-record" data-index={index + 1} data-value={value}>
              <rect x={x} y={y} width="120" height="31" rx="5" className="primary-frequency-record" />
              <text x={x + 60} y={y + 21} textAnchor="middle" className="primary-svg-label">第 {index + 1} 条：{value}</text>
            </g>
          );
        })}

        {showDistinctValues && (
          <g data-testid="primary-frequency-distinct-values">
            <text x="30" y="278" className="primary-svg-small">不同整数值（从小到大）</text>
            {PRIMARY_FREQUENCY_TABLE_MODEL.rows.map((item, index) => {
              const x = 270 + index * 76;
              return (
                <g key={`distinct-${item.value}`} data-testid="primary-frequency-distinct-value" data-value={item.value}>
                  <rect x={x} y="289" width="52" height="31" rx="5" className="primary-frequency-distinct-box" />
                  <text x={x + 26} y="310" textAnchor="middle" className="primary-svg-label">{item.value}</text>
                </g>
              );
            })}
          </g>
        )}

        {showFrequencyTable && (
          <g data-testid="primary-frequency-table">
            <text x="30" y="353" className="primary-svg-small">逐值频数表</text>
            <text x="64" y="379" className="primary-svg-caption">整数值</text>
            <text x="250" y="379" className="primary-svg-caption">计数记号</text>
            <text x="570" y="379" className="primary-svg-caption">频数 f(v)</text>
            {PRIMARY_FREQUENCY_TABLE_MODEL.rows.map((item, index) => {
              const y = 388 + index * 34;
              return (
                <g key={`frequency-${item.value}`} data-testid="primary-frequency-row" data-value={item.value} data-frequency={item.frequency}>
                  <rect x="30" y={y} width="660" height="30" rx="4" className="primary-frequency-row-box" />
                  <text x="78" y={y + 20} textAnchor="middle" className="primary-svg-label">{item.value}</text>
                  {Array.from({ length: item.frequency }, (_, tallyIndex) => {
                    const x = 242 + tallyIndex * 26;
                    return (
                      <line
                        key={`tally-${item.value}-${tallyIndex}`}
                        x1={x}
                        y1={y + 7}
                        x2={x}
                        y2={y + 23}
                        className="primary-frequency-tally"
                        data-testid="primary-frequency-tally"
                        data-value={item.value}
                      />
                    );
                  })}
                  <text x="590" y={y + 20} textAnchor="middle" className="primary-svg-label">{item.frequency}</text>
                </g>
              );
            })}
          </g>
        )}

        {showTotal && (
          <g data-testid="primary-frequency-total" data-total={PRIMARY_FREQUENCY_TABLE_MODEL.frequencyTotal} data-record-count={PRIMARY_FREQUENCY_TABLE_MODEL.recordCount}>
            <rect x="30" y="571" width="660" height="48" rx="6" className="primary-frequency-total-box" />
            <text x="46" y="591" className="primary-svg-label">频数合计：{frequencyExpression} = {PRIMARY_FREQUENCY_TABLE_MODEL.frequencyTotal}</text>
            <text x="46" y="609" className="primary-svg-small">原记录条数：{PRIMARY_FREQUENCY_TABLE_MODEL.recordCount}；两者相等</text>
          </g>
        )}
      </svg>
      <p className="primary-animation-note primary-frequency-table-note">频数表示某个整数值出现的次数。表中的每条记录只计一次；本例逐值列出频数，并用“频数合计 = 记录条数”检查是否漏计或重计。不比较众数、不换算相对频率，也不做区间分组或图表推断。</p>
      <span className="sr-only" data-testid="primary-frequency-table-progress" aria-live="polite">
        当前步骤：{stage}。共 {PRIMARY_FREQUENCY_TABLE_MODEL.recordCount} 条固定记录。{showDistinctValues
          ? '不同数值按升序为 1、2、3、4、5。'
          : '展示原始记录。'}{showFrequencyTable ? '频数依次为 3、4、3、3、2。' : ''}{showTotal
          ? `频数合计为 ${PRIMARY_FREQUENCY_TABLE_MODEL.frequencyTotal}，等于记录条数 ${PRIMARY_FREQUENCY_TABLE_MODEL.recordCount}。`
          : ''}
      </span>
    </div>
  );
}
