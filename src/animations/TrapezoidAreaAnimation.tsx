import { getTrapezoidAreaBreakdown } from '../data/primary-math/trapezoid-area.model';
import type { AnimationProps } from './types';

function boundedInteger(value: number | undefined, fallback: number, min: number, max: number): number {
  const rounded = Number.isFinite(value) ? Math.round(value!) : fallback;
  return Math.max(min, Math.min(max, rounded));
}

function formatArea(value: number): string {
  return Number.isInteger(value) ? String(value) : value.toFixed(1);
}

function getStage(progress: number): { index: number; title: string } {
  if (progress < 0.34) return { index: 1, title: '标出两条平行底边与它们之间的垂直高' };
  if (progress < 0.67) return { index: 2, title: '沿对角线分成两个高均为 h 的三角形' };
  return { index: 3, title: '相加两块面积，得到梯形面积公式' };
}

export function TrapezoidAreaAnimation({ params, progress }: AnimationProps) {
  const baseA = boundedInteger(params.baseA, 4, 3, 7);
  const baseB = boundedInteger(params.baseB, 8, 8, 12);
  const height = boundedInteger(params.height, 3, 2, 6);
  const breakdown = getTrapezoidAreaBreakdown(baseA, baseB, height)!;
  const stage = getStage(Math.max(0, Math.min(1, Number.isFinite(progress) ? progress : 0)));

  const centerX = 350;
  const bottomY = 235;
  const topWidth = baseA * 18;
  const bottomWidth = baseB * 18;
  const visualHeight = 70 + (height - 2) * 18;
  const topY = bottomY - visualHeight;
  const topLeft = centerX - topWidth / 2;
  const topRight = centerX + topWidth / 2;
  const bottomLeft = centerX - bottomWidth / 2;
  const bottomRight = centerX + bottomWidth / 2;
  const heightX = topLeft + topWidth * 0.32;
  const visibleAreas = stage.index >= 2;
  const visibleFormula = stage.index >= 3;
  const totalArea = formatArea(breakdown.totalArea);
  const triangleA = formatArea(breakdown.triangleFromBaseA);
  const triangleB = formatArea(breakdown.triangleFromBaseB);
  const stageLabel = `第 ${stage.index} 步：${stage.title}`;
  const accessibleName = `梯形面积图。短底边 a=${baseA} 厘米，长底边 b=${baseB} 厘米，两底之间的垂直高 h=${height} 厘米。${visibleAreas ? `沿对角线分成面积分别为 ${triangleA} 和 ${triangleB} 平方厘米的两个三角形。` : ''}${visibleFormula ? `梯形面积 S=½(a+b)h=${totalArea} 平方厘米。` : ''}${stageLabel}。`;

  return (
    <div
      className="primary-animation-stage trapezoid-area-stage"
      role="group"
      aria-label="梯形面积示意图；窄屏可用左右方向键查看"
      tabIndex={0}
      data-testid="trapezoid-area-scroll"
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault();
          event.currentTarget.scrollBy({ left: event.key === 'ArrowLeft' ? -110 : 110, behavior: 'smooth' });
        }
      }}
    >
      <p className="trapezoid-area-step" data-testid="trapezoid-area-stage">{stageLabel}</p>
      <svg className="primary-svg trapezoid-area-svg" viewBox="0 0 700 350" role="img" aria-label={accessibleName}>
        <text x="24" y="30" className="primary-svg-kicker">梯形的两条平行底边与垂直高</text>
        <text x="24" y="55" className="primary-svg-small">沿一条对角线分成两个三角形，面积相加</text>

        <polygon
          points={`${topLeft},${topY} ${topRight},${topY} ${bottomRight},${bottomY} ${bottomLeft},${bottomY}`}
          fill={visibleAreas ? 'rgba(112,216,192,.13)' : 'rgba(112,216,192,.55)'}
          stroke="#c9fff1"
          strokeWidth="2"
          data-testid="trapezoid-area-shape"
        />
        {visibleAreas && (
          <>
            <polygon points={`${topLeft},${topY} ${topRight},${topY} ${bottomRight},${bottomY}`} fill="rgba(112,216,192,.48)" stroke="#c9fff1" strokeWidth="1.5" data-testid="trapezoid-area-triangle-a" />
            <polygon points={`${topLeft},${topY} ${bottomLeft},${bottomY} ${bottomRight},${bottomY}`} fill="rgba(162,153,255,.48)" stroke="#dfdbff" strokeWidth="1.5" data-testid="trapezoid-area-triangle-b" />
            <line x1={topLeft} y1={topY} x2={bottomRight} y2={bottomY} stroke="#f0c66f" strokeWidth="2" strokeDasharray="7 5" data-testid="trapezoid-area-diagonal" />
            <text x={topLeft + topWidth * 0.28} y={topY + visualHeight * 0.48} className="primary-svg-label trapezoid-area-piece-label">½ah = {triangleA} cm²</text>
            <text x={bottomLeft + bottomWidth * 0.29} y={bottomY - visualHeight * 0.28} className="primary-svg-label trapezoid-area-piece-label">½bh = {triangleB} cm²</text>
          </>
        )}

        <line x1={topLeft} y1={topY - 14} x2={topRight} y2={topY - 14} className="primary-dimension-line" />
        <text x={centerX} y={topY - 22} textAnchor="middle" className="primary-svg-label">短底边 a = {baseA} cm</text>
        <line x1={bottomLeft} y1={bottomY + 15} x2={bottomRight} y2={bottomY + 15} className="primary-dimension-line" />
        <text x={centerX} y={bottomY + 34} textAnchor="middle" className="primary-svg-label">长底边 b = {baseB} cm</text>
        <line x1={heightX} y1={topY} x2={heightX} y2={bottomY} className="primary-height-line" />
        <path d={`M ${heightX} ${bottomY - 9} v 9 h 9`} fill="none" stroke="#f0c66f" strokeWidth="1.5" />
        <text x={heightX + 12} y={(topY + bottomY) / 2} className="primary-svg-label">h = {height} cm</text>
        <text x={centerX} y="322" textAnchor="middle" className="primary-svg-caption" data-testid="trapezoid-area-formula">
          {visibleFormula ? `S = ½(a+b)h = ½(${baseA}+${baseB})×${height} = ${totalArea} cm²` : visibleAreas ? `S = ½ah + ½bh = ${triangleA} + ${triangleB} cm²` : 'h 是两条平行底边之间的垂直距离，不是斜边'}
        </text>
      </svg>

      <div className="primary-animation-readout trapezoid-area-readout" aria-live="polite">
        {visibleAreas ? (
          <>
            <span><small>以短底边 a 为底的三角形</small><strong>½ × {baseA} × {height} = {triangleA} cm²</strong></span>
            <span><small>以长底边 b 为底的三角形</small><strong>½ × {baseB} × {height} = {triangleB} cm²</strong></span>
            <span><small>梯形总面积</small><strong>{triangleA} + {triangleB} = {totalArea} cm²</strong></span>
          </>
        ) : (
          <>
            <span><small>两条平行底边</small><strong>a = {baseA} cm，b = {baseB} cm</strong></span>
            <span><small>两底之间的垂直高</small><strong>h = {height} cm</strong></span>
            <span><small>面积</small><strong>S = ½(a+b)h = {totalArea} cm²</strong></span>
          </>
        )}
      </div>
      <p className="primary-animation-note trapezoid-area-note">斜边不是高；h 是两条平行底边之间的垂直距离。面积单位是平方单位。</p>
      <span className="sr-only" data-testid="trapezoid-area-progress">{stageLabel}；动画进度只切换讲解内容。</span>
    </div>
  );
}
