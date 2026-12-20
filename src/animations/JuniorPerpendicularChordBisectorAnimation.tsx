import { computeJuniorPerpendicularChordBisector } from '../lib/juniorPerpendicularChordBisector';
import type { AnimationProps } from './types';

const DEFAULT_RADIUS = 5;
const DEFAULT_DISTANCE_RATIO = 0.6;
const CX = 210;
const CY = 210;
const SCALE = 30;
const SVG_WIDTH = 820;
const SVG_HEIGHT = 430;

function validParameter(value: number, min: number, max: number, fallback: number): number {
  return Number.isFinite(value) && value >= min && value <= max ? value : fallback;
}

function formatLength(value: number): string {
  return value.toFixed(2).replace(/\.?0+$/, '');
}

function svgPoint(point: { x: number; y: number }) {
  return { x: CX + point.x * SCALE, y: CY - point.y * SCALE };
}

export default function JuniorPerpendicularChordBisectorAnimation({ params, progress }: AnimationProps) {
  const radius = validParameter(params.radius, 3, 6, DEFAULT_RADIUS);
  const distanceRatio = validParameter(params.distanceRatio, 0.1, 0.8, DEFAULT_DISTANCE_RATIO);
  const state = computeJuniorPerpendicularChordBisector(radius, distanceRatio);
  const center = svgPoint(state.center);
  const foot = svgPoint(state.foot);
  const pointA = svgPoint(state.pointA);
  const pointB = svgPoint(state.pointB);
  const radiusPx = radius * SCALE;
  const safeProgress = Number.isFinite(progress) ? Math.max(0, Math.min(1, progress)) : 0;
  const step = safeProgress < 1 / 3 ? 1 : safeProgress < 2 / 3 ? 2 : 3;
  const stepText = step === 1
    ? '第 1 步：直径 OM 过圆心 O，且垂直弦 AB 于 M。'
    : step === 2
      ? '第 2 步：OA=OB=r，OM 为公共边；△OMA、△OMB 都是直角三角形。'
      : '第 3 步：由 RHS 得 △OMA≅△OMB，因此 AM=MB；再用勾股定理求弦长。';
  const imageLabel = `圆 O 的半径 r=${formatLength(radius)} cm；弦 AB 与过圆心的直径 OM 垂直于 M。弦心距 d=OM=${formatLength(state.distance)} cm，半弦长 AM=MB=${formatLength(state.halfChord)} cm，整弦 AB=${formatLength(state.chordLength)} cm；ρ=d/r=${distanceRatio.toFixed(1)}。垂径平分弦，且 AM²+d²=r²。`;
  const marker = 12;

  return (
    <div
      className="junior-animation-stage junior-perpendicular-chord-bisector-stage"
      data-testid="junior-perpendicular-chord-bisector-stage"
      role="region"
      aria-label="垂径定理演示区，可横向滚动查看；聚焦后可使用方向键"
      tabIndex={0}
      style={{ width: '100%', minWidth: 0, overflowX: 'auto', overscrollBehaviorInline: 'contain' }}
    >
      <svg
        className="junior-svg junior-perpendicular-chord-bisector-svg"
        viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
        role="img"
        aria-label={imageLabel}
        style={{ display: 'block', minWidth: SVG_WIDTH }}
      >
        <title>{imageLabel}</title>
        <text x="28" y="28" className="junior-svg-kicker">垂径定理 · 圆心垂线平分弦</text>
        <text x="28" y="51" className="junior-svg-small">单圆、单条非直径弦；ρ=d/r 仅为有限演示参数</text>
        <circle cx={center.x} cy={center.y} r={radiusPx} fill="rgba(96,165,250,.05)" stroke="#d8e9f3" strokeWidth="2.5" />
        <line x1={center.x} y1={CY - radiusPx} x2={center.x} y2={CY + radiusPx} stroke="rgba(216,233,243,.55)" strokeWidth="1.7" strokeDasharray="6 5" />
        <line x1={center.x} y1={center.y} x2={pointA.x} y2={pointA.y} stroke="#a299ff" strokeWidth="2.5" />
        <line x1={center.x} y1={center.y} x2={pointB.x} y2={pointB.y} stroke="#a299ff" strokeWidth="2.5" />
        <line x1={pointA.x} y1={pointA.y} x2={pointB.x} y2={pointB.y} stroke="#f0c66f" strokeWidth="4" strokeLinecap="round" />
        <line x1={center.x} y1={center.y} x2={foot.x} y2={foot.y} stroke="#70d8c0" strokeWidth="3.5" />
        <path d={`M ${foot.x} ${foot.y + marker} L ${foot.x + marker} ${foot.y + marker} L ${foot.x + marker} ${foot.y} L ${foot.x} ${foot.y}`} fill="none" stroke="#70d8c0" strokeWidth="2" />
        <circle cx={center.x} cy={center.y} r="5" fill="#70d8c0" />
        <circle cx={foot.x} cy={foot.y} r="5" fill="#70d8c0" stroke="#111d2c" strokeWidth="1.5" />
        <circle cx={pointA.x} cy={pointA.y} r="6" fill="#f0c66f" stroke="#111d2c" strokeWidth="2" />
        <circle cx={pointB.x} cy={pointB.y} r="6" fill="#f0c66f" stroke="#111d2c" strokeWidth="2" />
        <text x={center.x + 9} y={center.y + 22} className="junior-svg-label">O</text>
        <text x={foot.x + 10} y={foot.y + 21} className="junior-svg-label">M</text>
        <text x={pointA.x - 21} y={pointA.y - 11} className="junior-svg-label">A</text>
        <text x={pointB.x + 10} y={pointB.y - 11} className="junior-svg-label">B</text>
        <text x={(center.x + pointA.x) / 2 - 12} y={(center.y + pointA.y) / 2 - 7} className="junior-svg-small">r</text>
        <text x={center.x + 12} y={(center.y + foot.y) / 2} className="junior-svg-small">d</text>
        <text x={(pointA.x + foot.x) / 2 - 7} y={pointA.y - 12} className="junior-svg-small">h</text>
        <text x={(foot.x + pointB.x) / 2 - 7} y={pointB.y - 12} className="junior-svg-small">h</text>
        <text x="465" y="108" className="junior-svg-caption">当前几何关系</text>
        <text x="465" y="145" className="junior-svg-equation">OA = OB = r = {formatLength(radius)} cm</text>
        <text x="465" y="179" className="junior-svg-equation">OM = d = {formatLength(state.distance)} cm</text>
        <text x="465" y="213" className="junior-svg-equation">AM = MB = h = {formatLength(state.halfChord)} cm</text>
        <text x="465" y="247" className="junior-svg-equation">AB = 2h = {formatLength(state.chordLength)} cm</text>
        <line x1="465" y1="268" x2="785" y2="268" stroke="rgba(190,213,239,.18)" />
        <text x="465" y="299" className="junior-svg-small">OM ⟂ AB 于 M</text>
        <text x="465" y="326" className="junior-svg-small">△OMA ≅ △OMB（RHS）⇒ AM = MB</text>
        <text x="465" y="353" className="junior-svg-small">h² + d² = r²，取 h = √(r²−d²) ≥ 0</text>
        <text x="410" y="405" textAnchor="middle" className="junior-svg-small">{stepText}</text>
      </svg>
      <div className="junior-animation-readout" data-testid="junior-perpendicular-chord-bisector-readout">
        <span>圆半径 r<strong>{formatLength(radius)} cm</strong></span>
        <span>弦心距 OM=d<strong>{formatLength(state.distance)} cm</strong></span>
        <span>半弦 AM=MB<strong>{formatLength(state.halfChord)} cm</strong></span>
        <span>整弦 AB<strong>{formatLength(state.chordLength)} cm</strong></span>
        <span>弦心距比例 ρ=d/r<strong>{distanceRatio.toFixed(1)}</strong></span>
      </div>
      <p className="junior-animation-note" data-testid="junior-perpendicular-chord-bisector-step">{stepText}</p>
      <p className="junior-animation-note">交互范围 r=3–6 cm、ρ=0.1–0.8，保证弦为非直径且不退化；它只是有限演示，不限制定理的一般条件。本专题只讲圆心垂线平分弦及半弦长关系，不展开弧平分、逆命题、切线或圆内其他线段。进度只切换讲解步骤，不表示真实时间。</p>
    </div>
  );
}
