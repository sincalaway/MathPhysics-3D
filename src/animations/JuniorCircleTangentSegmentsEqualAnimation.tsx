import { computeJuniorCircleTangentSegmentsEqual } from '../lib/juniorCircleTangentSegmentsEqual';
import type { AnimationProps } from './types';

const DEFAULT_RADIUS = 3;
const DEFAULT_CLEARANCE = 2;
const RADIUS_MIN = 2;
const RADIUS_MAX = 6;
const CLEARANCE_MIN = 1;
const CLEARANCE_MAX = 4;
const CX = 190;
const CY = 220;
const SCALE = 23;
const SVG_WIDTH = 820;
const SVG_HEIGHT = 440;

function validParameter(value: number, min: number, max: number, fallback: number): number {
  return Number.isFinite(value) && value >= min && value <= max ? value : fallback;
}

function formatNumber(value: number, decimals = 2): string {
  return value.toFixed(decimals).replace(/\.?0+$/, '');
}

function screenPoint(point: { x: number; y: number }) {
  return { x: CX + point.x * SCALE, y: CY - point.y * SCALE };
}

function unitVector(from: { x: number; y: number }, to: { x: number; y: number }) {
  const dx = to.x - from.x;
  const dy = to.y - from.y;
  const length = Math.hypot(dx, dy);
  return { x: dx / length, y: dy / length };
}

function rightAnglePath(
  vertex: { x: number; y: number },
  towardCenter: { x: number; y: number },
  towardExternal: { x: number; y: number },
  size: number,
): string {
  const first = unitVector(vertex, towardCenter);
  const second = unitVector(vertex, towardExternal);
  const p1 = { x: vertex.x + first.x * size, y: vertex.y + first.y * size };
  const p2 = { x: p1.x + second.x * size, y: p1.y + second.y * size };
  const p3 = { x: vertex.x + second.x * size, y: vertex.y + second.y * size };
  return `M ${p1.x} ${p1.y} L ${p2.x} ${p2.y} L ${p3.x} ${p3.y}`;
}

function equalityTick(from: { x: number; y: number }, to: { x: number; y: number }): string {
  const midpoint = { x: (from.x + to.x) / 2, y: (from.y + to.y) / 2 };
  const direction = unitVector(from, to);
  const perpendicular = { x: -direction.y, y: direction.x };
  const half = 7;
  return `M ${midpoint.x - perpendicular.x * half} ${midpoint.y - perpendicular.y * half} L ${midpoint.x + perpendicular.x * half} ${midpoint.y + perpendicular.y * half}`;
}

export default function JuniorCircleTangentSegmentsEqualAnimation({ params, progress }: AnimationProps) {
  const radius = validParameter(params.radius, RADIUS_MIN, RADIUS_MAX, DEFAULT_RADIUS);
  const clearance = validParameter(params.clearance, CLEARANCE_MIN, CLEARANCE_MAX, DEFAULT_CLEARANCE);
  const state = computeJuniorCircleTangentSegmentsEqual(radius, clearance);
  const center = screenPoint(state.center);
  const externalPoint = screenPoint(state.externalPoint);
  const upperTangentPoint = screenPoint(state.upperTangentPoint);
  const lowerTangentPoint = screenPoint(state.lowerTangentPoint);
  const radiusPx = radius * SCALE;
  const safeProgress = Number.isFinite(progress) ? Math.max(0, Math.min(1, progress)) : 0;
  const step = safeProgress < 1 / 3 ? 1 : safeProgress < 2 / 3 ? 2 : 3;
  const showConstruction = step >= 2;
  const showProof = step === 3;
  const tangentText = `PA=PB=${formatNumber(state.upperTangentLength)} cm`;
  const stepText = step === 1
    ? '第 1 步：取圆 O 与圆外一点 P，OP>r。'
    : step === 2
      ? '第 2 步：分别在 A、B 作切线；OA⊥PA、OB⊥PB，且 OA=OB=r。'
      : '第 3 步：△OAP 与 △OBP 由斜边和一条直角边（HL/RHS）全等，所以 PA=PB。';
  const imageLabel = `同一圆 O，半径 r=${formatNumber(radius)} cm；圆外点 P 满足 OP=${formatNumber(state.centerDistance)} cm 且 OP>r。两条切线在 A、B 相切，OA⊥PA、OB⊥PB；△OAP≅△OBP（HL/RHS），所以 PA=PB=${formatNumber(state.upperTangentLength)} cm。当前第 ${step} 步。`;

  return (
    <div
      className="junior-animation-stage junior-circle-tangent-segments-equal-stage"
      data-testid="junior-circle-tangent-segments-equal-stage"
      role="region"
      aria-label="圆外一点引两条切线的演示区，可横向滚动查看；聚焦后可使用方向键"
      tabIndex={0}
      onKeyDown={(event) => {
        const scrollAmount = event.key === 'ArrowRight' ? 48 : event.key === 'ArrowLeft' ? -48 : 0;
        if (scrollAmount !== 0) {
          event.preventDefault();
          event.currentTarget.scrollLeft += scrollAmount;
        }
      }}
      style={{ width: '100%', minWidth: 0, overflowX: 'auto', overscrollBehaviorInline: 'contain' }}
    >
      <svg
        className="junior-svg junior-circle-tangent-segments-equal-svg"
        viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
        role="img"
        aria-label={imageLabel}
        style={{ display: 'block', minWidth: SVG_WIDTH }}
      >
        <title>{imageLabel}</title>
        <text x="24" y="27" className="junior-svg-kicker">圆的切线性质 · 圆外一点引两条切线段相等</text>
        <text x="24" y="49" className="junior-svg-small">同一个圆与同一个外点；r、δ 取有限交互示例</text>
        {showProof && <path d={`M ${center.x} ${center.y} L ${upperTangentPoint.x} ${upperTangentPoint.y} L ${externalPoint.x} ${externalPoint.y} Z`} fill="rgba(112,216,192,.10)" stroke="none" />}
        {showProof && <path d={`M ${center.x} ${center.y} L ${lowerTangentPoint.x} ${lowerTangentPoint.y} L ${externalPoint.x} ${externalPoint.y} Z`} fill="rgba(162,153,255,.10)" stroke="none" />}
        <circle cx={center.x} cy={center.y} r={radiusPx} fill="rgba(96,165,250,.045)" stroke="#d8e9f3" strokeWidth="2.5" />
        <line x1={center.x} y1={center.y} x2={externalPoint.x} y2={externalPoint.y} stroke="#9aabba" strokeWidth="1.8" strokeDasharray="7 6" />
        {showConstruction && <>
          <line x1={center.x} y1={center.y} x2={upperTangentPoint.x} y2={upperTangentPoint.y} stroke="#70d8c0" strokeWidth="3" />
          <line x1={center.x} y1={center.y} x2={lowerTangentPoint.x} y2={lowerTangentPoint.y} stroke="#70d8c0" strokeWidth="3" />
          <line x1={upperTangentPoint.x} y1={upperTangentPoint.y} x2={externalPoint.x} y2={externalPoint.y} stroke="#f0c66f" strokeWidth="3.5" strokeLinecap="round" />
          <line x1={lowerTangentPoint.x} y1={lowerTangentPoint.y} x2={externalPoint.x} y2={externalPoint.y} stroke="#a299ff" strokeWidth="3.5" strokeLinecap="round" />
          <path d={rightAnglePath(upperTangentPoint, center, externalPoint, 12)} fill="none" stroke="#ffaaaa" strokeWidth="2" />
          <path d={rightAnglePath(lowerTangentPoint, center, externalPoint, 12)} fill="none" stroke="#ffaaaa" strokeWidth="2" />
        </>}
        {showProof && <>
          <path d={equalityTick(upperTangentPoint, externalPoint)} fill="none" stroke="#fff0bd" strokeWidth="2.2" />
          <path d={equalityTick(lowerTangentPoint, externalPoint)} fill="none" stroke="#e3dfff" strokeWidth="2.2" />
        </>}
        <circle cx={center.x} cy={center.y} r="5" fill="#70d8c0" />
        <circle cx={externalPoint.x} cy={externalPoint.y} r="6" fill="#ffaaaa" stroke="#111d2c" strokeWidth="2" />
        {showConstruction && <>
          <circle cx={upperTangentPoint.x} cy={upperTangentPoint.y} r="5.5" fill="#f0c66f" stroke="#111d2c" strokeWidth="1.8" />
          <circle cx={lowerTangentPoint.x} cy={lowerTangentPoint.y} r="5.5" fill="#a299ff" stroke="#111d2c" strokeWidth="1.8" />
        </>}
        <text x={center.x - 18} y={center.y + 22} className="junior-svg-label">O</text>
        <text x={externalPoint.x + 9} y={externalPoint.y + 5} className="junior-svg-label">P</text>
        {showConstruction && <>
          <text x={upperTangentPoint.x - 17} y={upperTangentPoint.y - 10} className="junior-svg-label">A</text>
          <text x={lowerTangentPoint.x - 17} y={lowerTangentPoint.y + 18} className="junior-svg-label">B</text>
          <text x={(center.x + upperTangentPoint.x) / 2 - 12} y={(center.y + upperTangentPoint.y) / 2 - 8} className="junior-svg-small">r</text>
          <text x={(center.x + lowerTangentPoint.x) / 2 - 12} y={(center.y + lowerTangentPoint.y) / 2 + 12} className="junior-svg-small">r</text>
          <text x={(upperTangentPoint.x + externalPoint.x) / 2 - 10} y={(upperTangentPoint.y + externalPoint.y) / 2 - 9} className="junior-svg-small">PA</text>
          <text x={(lowerTangentPoint.x + externalPoint.x) / 2 - 10} y={(lowerTangentPoint.y + externalPoint.y) / 2 + 18} className="junior-svg-small">PB</text>
        </>}
        <text x={(center.x + externalPoint.x) / 2 - 8} y={center.y + 22} className="junior-svg-small">OP</text>
        <text x="480" y="91" className="junior-svg-caption">当前几何关系</text>
        <text x="480" y="124" className="junior-svg-equation">OA = OB = r = {formatNumber(radius)} cm</text>
        <text x="480" y="155" className="junior-svg-equation">OP = r + δ = {formatNumber(state.centerDistance)} cm</text>
        <text x="480" y="186" className="junior-svg-equation">δ = OP − r = {formatNumber(clearance)} cm</text>
        <line x1="480" y1="205" x2="790" y2="205" stroke="rgba(190,213,239,.18)" />
        <text x="480" y="237" className="junior-svg-small">OA ⟂ PA，OB ⟂ PB</text>
        <text x="480" y="266" className="junior-svg-small">OP 是两个直角三角形的公共斜边</text>
        <text x="480" y="295" className="junior-svg-small">△OAP ≅ △OBP（HL / RHS）</text>
        <text x="480" y="330" className="junior-svg-equation">{showProof ? tangentText : 'PA = PB'}</text>
        <text x="410" y="405" textAnchor="middle" className="junior-svg-step">{stepText}</text>
      </svg>
      <div className="junior-animation-readout" data-testid="junior-circle-tangent-segments-equal-readout">
        <span>圆半径 r<strong>{formatNumber(radius)} cm</strong></span>
        <span>外点间隙 δ<strong>{formatNumber(clearance)} cm</strong></span>
        <span>中心距 OP<strong>{formatNumber(state.centerDistance)} cm</strong></span>
        <span>上方切线 PA<strong>{formatNumber(state.upperTangentLength)} cm</strong></span>
        <span>下方切线 PB<strong>{formatNumber(state.lowerTangentLength)} cm</strong></span>
      </div>
      <p className="junior-animation-note" data-testid="junior-circle-tangent-segments-equal-step">{stepText}</p>
      <p className="junior-animation-note">模型用 δ=OP−r&gt;0 表示 P 到圆周的中心线间隙；r=2–6 cm、δ=1–4 cm 只是有限示例。只讨论同一圆外一点引出的两条切线段，不含逆命题、割线、幂定理或两圆情形；进度只切换讲解步骤，不表示真实时间。</p>
    </div>
  );
}
