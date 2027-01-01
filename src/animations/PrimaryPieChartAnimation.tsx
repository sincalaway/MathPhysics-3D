import {
  calculatePrimaryPieChart,
  PRIMARY_PIE_CHART_TOTAL,
  type PrimaryPieChartCategory,
} from '../lib/primaryPieChart';
import type { AnimationProps } from './types';

const CENTER_X = 176;
const CENTER_Y = 208;
const RADIUS = 106;
const SEGMENT_COLORS: Record<PrimaryPieChartCategory['key'], string> = {
  reading: 'primary-pie-chart-sector-reading',
  soccer: 'primary-pie-chart-sector-soccer',
  art: 'primary-pie-chart-sector-art',
  music: 'primary-pie-chart-sector-music',
};

function clamp01(value: number): number {
  return Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));
}

function polarPoint(angleDegrees: number): { x: number; y: number } {
  const radians = (angleDegrees * Math.PI) / 180;
  return {
    x: CENTER_X + RADIUS * Math.cos(radians),
    y: CENTER_Y + RADIUS * Math.sin(radians),
  };
}

function sectorPath(category: PrimaryPieChartCategory): string {
  const start = polarPoint(category.startAngleDegrees);
  const end = polarPoint(category.endAngleDegrees);
  const largeArcFlag = category.angleDegrees > 180 ? 1 : 0;
  return `M ${CENTER_X} ${CENTER_Y} L ${start.x} ${start.y} A ${RADIUS} ${RADIUS} 0 ${largeArcFlag} 1 ${end.x} ${end.y} Z`;
}

export default function PrimaryPieChartAnimation({ progress }: AnimationProps) {
  const currentProgress = clamp01(progress);
  const categories = calculatePrimaryPieChart();
  const showShares = currentProgress >= 0.45;
  const showAngles = currentProgress >= 1;
  const visibleSectorCount = currentProgress < 0.72
    ? 0
    : currentProgress >= 1
      ? categories.length
      : Math.floor(((currentProgress - 0.72) / 0.28) * categories.length);
  const visibleCategories = categories.slice(0, visibleSectorCount);
  const stage = currentProgress < 0.2
    ? '第 1 步：整圆代表这 16 名学生组成的整体'
    : currentProgress < 0.45
      ? '第 2 步：先核对四类人数合计为 16 人'
      : currentProgress < 0.72
        ? '第 3 步：用类别人数除以总人数，得到整体份额'
        : '第 4 步：将份额对应到整圆的 360°，逐个显示扇形';
  const chartLabel = `固定分类数据扇形图。整圆代表 ${PRIMARY_PIE_CHART_TOTAL} 名学生；每人恰好选一种活动，四类互斥且完整，数据为虚构示例。当前显示 ${visibleSectorCount} 个扇形。${categories.map(({ label, frequency, shareNumerator, shareDenominator, angleDegrees }) => `${label} ${frequency} 人，占整体 ${shareNumerator}/${shareDenominator}，圆心角 ${angleDegrees} 度`).join('；')}。`;

  return (
    <div
      className="primary-animation-stage primary-pie-chart-stage"
      role="region"
      aria-label="饼图舞台，可横向滚动查看；聚焦后使用左右方向键"
      tabIndex={0}
      data-testid="primary-pie-chart-stage"
      onKeyDown={(event) => {
        if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
        const stageElement = event.currentTarget;
        const maxScrollLeft = stageElement.scrollWidth - stageElement.clientWidth;
        if (maxScrollLeft <= 0) return;
        const direction = event.key === 'ArrowRight' ? 1 : -1;
        const nextScrollLeft = Math.max(0, Math.min(maxScrollLeft, stageElement.scrollLeft + direction * 48));
        if (nextScrollLeft === stageElement.scrollLeft) return;
        event.preventDefault();
        stageElement.scrollLeft = nextScrollLeft;
      }}
    >
      <svg className="primary-svg primary-pie-chart-svg" viewBox="0 0 560 380" role="img" aria-label={chartLabel}>
        <text x="28" y="29" className="primary-svg-kicker">扇形统计图（饼图）· 看类别占整体的份额</text>
        <text x="28" y="53" className="primary-svg-small">固定虚构示例：16 名学生各选一种课余活动</text>
        <text x="28" y="82" className="primary-svg-label" data-testid="primary-pie-chart-step">{stage}</text>

        <circle cx={CENTER_X} cy={CENTER_Y} r={RADIUS} className="primary-pie-chart-outline" />
        {visibleCategories.map((category) => (
          <path
            key={category.key}
            d={sectorPath(category)}
            className={SEGMENT_COLORS[category.key]}
            data-testid="primary-pie-chart-sector"
            data-category={category.key}
            data-angle={category.angleDegrees}
            data-share={`${category.shareNumerator}/${category.shareDenominator}`}
          />
        ))}

        <text x="326" y="130" className="primary-svg-label">类别与人数</text>
        {categories.map((category, index) => {
          const y = 164 + index * 48;
          return (
            <g key={category.key} data-testid="primary-pie-chart-legend-item" data-category={category.key}>
              <rect x="328" y={y - 13} width="17" height="17" rx="3" className={SEGMENT_COLORS[category.key]} />
              <text x="354" y={y} className="primary-svg-label">{category.label}：{category.frequency} 人</text>
            </g>
          );
        })}
        <text x="326" y="355" className="primary-svg-small">图例将颜色与类别名称对应</text>
      </svg>

      <div className="primary-animation-readout primary-pie-chart-readout" data-testid="primary-pie-chart-readout" aria-live="polite">
        {categories.map((category) => (
          <span
            key={category.key}
            data-testid="primary-pie-chart-category"
            data-category={category.key}
            data-frequency={category.frequency}
            data-share={showShares ? `${category.shareNumerator}/${category.shareDenominator}` : ''}
            data-angle={showAngles ? category.angleDegrees : ''}
          >
            <small>{category.label} · {category.frequency} 人</small>
            <strong>{showShares ? `整体的 ${category.shareNumerator}/${category.shareDenominator}` : '份额待读'}</strong>
            {showAngles && <em>{category.angleDegrees}°</em>}
          </span>
        ))}
      </div>
      <p className="primary-animation-note primary-pie-chart-note">把整圆看作全部 16 人，类别扇形表示该类人数占整体的份额；中心角由 360° × 份额推得。每人只选一种，类别互斥且覆盖完整。数据是虚构示例；颜色和扇形排列顺序仅作区分，不含额外含义。只练份额与扇形对应，不做百分率、随机概率、总体推断或数据编辑。</p>
      <span className="sr-only" data-testid="primary-pie-chart-progress">当前步骤：{stage}；整圆代表 {PRIMARY_PIE_CHART_TOTAL} 人；已显示 {visibleSectorCount} 个扇形。{showShares ? `类别份额：${categories.map(({ label, shareNumerator, shareDenominator }) => `${label} ${shareNumerator}/${shareDenominator}`).join('、')}。` : ''}{showAngles ? `圆心角：${categories.map(({ label, angleDegrees }) => `${label} ${angleDegrees}°`).join('、')}。` : ''}</span>
    </div>
  );
}
