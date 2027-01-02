import {
  PRIMARY_STEM_AND_LEAF_MODEL,
  PRIMARY_STEM_AND_LEAF_OBSERVATIONS,
} from '../lib/primaryStemAndLeaf';
import type { AnimationProps } from './types';

function clamp01(value: number): number {
  return Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));
}

export default function PrimaryStemAndLeafAnimation({ progress }: AnimationProps) {
  const currentProgress = clamp01(progress);
  const showGroupedRows = currentProgress >= 0.25;
  const showSortedLeaves = currentProgress >= 0.5;
  const showKey = currentProgress >= 0.75;
  const stage = currentProgress < 0.25
    ? '第 1 步：把每条两位整数拆成十位和个位'
    : currentProgress < 0.5
      ? '第 2 步：按十位分组，茎从小到大排列'
      : currentProgress < 0.75
        ? '第 3 步：把同一茎的叶按从小到大排列'
        : '第 4 步：用键把茎和叶还原为整数';
  const groupedText = PRIMARY_STEM_AND_LEAF_MODEL.rows
    .map((row) => `${row.stem} | ${row.sortedLeaves.join(' ')}`)
    .join('；');
  const imageLabel = `固定20条虚构两位整数记录：${PRIMARY_STEM_AND_LEAF_OBSERVATIONS.join('、')}。十位是茎、个位是叶。${showGroupedRows ? `按茎分组后：${PRIMARY_STEM_AND_LEAF_MODEL.rows.map((row) => `${row.stem} | ${(showSortedLeaves ? row.sortedLeaves : row.leavesInRecordOrder).join(' ')}`).join('；')}。` : ''}${showSortedLeaves ? '每行叶已从小到大排列，重复叶保留。' : ''}${showKey ? '键：茎2表示20，叶3表示3，所以2竖线3表示23。' : ''}`;

  return (
    <div
      className="primary-animation-stage primary-stem-and-leaf-stage"
      role="region"
      aria-label="茎叶图舞台，可横向滚动查看；聚焦后使用左右方向键"
      tabIndex={0}
      data-testid="primary-stem-and-leaf-stage"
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
      <svg className="primary-svg primary-stem-and-leaf-svg" viewBox="0 0 640 452" role="img" aria-label={imageLabel}>
        <text x="28" y="29" className="primary-svg-kicker">茎叶图 · 十位作茎，个位作叶</text>
        <text x="28" y="52" className="primary-svg-small">固定 20 条虚构两位整数记录，不代表真实调查数据</text>
        <text x="28" y="80" className="primary-svg-label" data-testid="primary-stem-and-leaf-step">{stage}</text>

        <text x="36" y="111" className="primary-svg-small">原始记录</text>
        {PRIMARY_STEM_AND_LEAF_OBSERVATIONS.map((value, index) => {
          const row = Math.floor(index / 5);
          const column = index % 5;
          const x = 94 + column * 94;
          const y = 96 + row * 37;
          return (
            <g key={`record-${index}`} data-testid="primary-stem-and-leaf-record" data-value={value}>
              <rect x={x} y={y} width="66" height="28" rx="5" className="primary-stem-and-leaf-record" />
              <text x={x + 33} y={y + 19} textAnchor="middle" className="primary-svg-label">{value}</text>
            </g>
          );
        })}

        <text x="95" y="264" className="primary-svg-small">茎</text>
        <text x="136" y="264" className="primary-svg-small">叶（每个叶对应一条记录）</text>
        <line x1="126" y1="271" x2="126" y2="415" className="primary-stem-and-leaf-divider" />
        {showGroupedRows && PRIMARY_STEM_AND_LEAF_MODEL.rows.map((row, rowIndex) => {
          const y = 294 + rowIndex * 34;
          const leaves = showSortedLeaves ? row.sortedLeaves : row.leavesInRecordOrder;
          return (
            <g key={`stem-${row.stem}`} data-testid="primary-stem-and-leaf-row" data-stem={row.stem} data-leaves={leaves.join(',')}>
              <text x="108" y={y} textAnchor="middle" className="primary-svg-label">{row.stem}</text>
              {leaves.map((leaf, leafIndex) => (
                <text
                  key={`leaf-${row.stem}-${leafIndex}`}
                  x={153 + leafIndex * 40}
                  y={y}
                  textAnchor="middle"
                  className="primary-svg-label primary-stem-and-leaf-leaf"
                  data-testid="primary-stem-and-leaf-leaf"
                  data-leaf={leaf}
                >
                  {leaf}
                </text>
              ))}
            </g>
          );
        })}

        {showKey && (
          <g data-testid="primary-stem-and-leaf-key">
            <rect x="406" y="285" width="198" height="91" rx="8" className="primary-stem-and-leaf-key-box" />
            <text x="425" y="310" className="primary-svg-small">键：茎表示几十，叶表示个位</text>
            <text x="425" y="340" className="primary-svg-label">2 | 3 = 23</text>
            <text x="425" y="361" className="primary-svg-small">2 个十 + 3 个一</text>
          </g>
        )}
        <text x="320" y="438" textAnchor="middle" className="primary-svg-small">重复的叶要重复写；每一行的叶从小到大排列</text>
      </svg>

      <p className="primary-animation-note primary-stem-and-leaf-note">本例只整理固定的 20 条两位整数记录：十位数字作茎、个位数字作叶，同一茎的叶按升序排列并保留重复项。键“2 | 3 = 23”表示 2 个十和 3 个一；不做并列茎叶图、异常值规则或总体推断。</p>
      <span className="sr-only" data-testid="primary-stem-and-leaf-progress" aria-live="polite">
        当前步骤：{stage}。固定 {PRIMARY_STEM_AND_LEAF_MODEL.recordCount} 条记录。{showGroupedRows ? `分组结果：${groupedText}。` : '目前显示固定原始记录。'}{showSortedLeaves ? '每行叶已排序且重复记录保留。' : ''}{showKey ? '键：2 | 3 = 23。' : '讲解进度只切换步骤，不表示时间。'}
      </span>
    </div>
  );
}
