import { computeJuniorCircleTangentRadiusPerpendicular } from '../lib/juniorCircleTangentRadiusPerpendicular';
import type { AnimationProps } from './types';

const DEFAULT_RADIUS = 5;
const DEFAULT_ANGLE_DEG = 60;
const RADIUS_MIN = 3;
const RADIUS_MAX = 6;
const ANGLE_MIN_DEG = 30;
const ANGLE_MAX_DEG = 150;
const CX = 250;
const CY = 215;
const SCALE = 23;
const LINE_HALF_LENGTH = 150;
const SVG_WIDTH = 820;
const SVG_HEIGHT = 430;

function validParameter(value: number, min: number, max: number, fallback: number): number {
  return Number.isFinite(value) && value >= min && value <= max ? value : fallback;
}

function formatNumber(value: number, decimals = 2): string {
  return value.toFixed(decimals).replace(/\.?0+$/, '');
}

function screenPoint(point: { x: number; y: number }) {
  return { x: CX + point.x * SCALE, y: CY - point.y * SCALE };
}

export default function JuniorCircleTangentRadiusPerpendicularAnimation({ params, progress }: AnimationProps) {
  const radius = validParameter(params.radius, RADIUS_MIN, RADIUS_MAX, DEFAULT_RADIUS);
  const angleDeg = validParameter(params.angleDeg, ANGLE_MIN_DEG, ANGLE_MAX_DEG, DEFAULT_ANGLE_DEG);
  const state = computeJuniorCircleTangentRadiusPerpendicular(radius, angleDeg);
  const center = screenPoint(state.center);
  const tangentPoint = screenPoint(state.tangentPoint);
  const tangentDirection = { x: state.unitTangent.x, y: -state.unitTangent.y };
  const tangentStart = {
    x: tangentPoint.x - tangentDirection.x * LINE_HALF_LENGTH,
    y: tangentPoint.y - tangentDirection.y * LINE_HALF_LENGTH,
  };
  const tangentEnd = {
    x: tangentPoint.x + tangentDirection.x * LINE_HALF_LENGTH,
    y: tangentPoint.y + tangentDirection.y * LINE_HALF_LENGTH,
  };
  const inwardRadius = {
    x: (center.x - tangentPoint.x) / (radius * SCALE),
    y: (center.y - tangentPoint.y) / (radius * SCALE),
  };
  const markerSize = 18;
  const markerInner = { x: tangentPoint.x + inwardRadius.x * markerSize, y: tangentPoint.y + inwardRadius.y * markerSize };
  const markerCorner = { x: markerInner.x + tangentDirection.x * markerSize, y: markerInner.y + tangentDirection.y * markerSize };
  const markerOuter = { x: tangentPoint.x + tangentDirection.x * markerSize, y: tangentPoint.y + tangentDirection.y * markerSize };
  const radiusPx = radius * SCALE;
  const safeProgress = Number.isFinite(progress) ? Math.max(0, Math.min(1, progress)) : 0;
  const step = safeProgress < 1 / 3 ? 1 : safeProgress < 2 / 3 ? 2 : 3;
  const stepText = step === 1
    ? '第 1 步：在圆 O 上取切点 T，圆半径为 r。'
    : step === 2
      ? '第 2 步：过 T 作切线 ℓ，并连接圆心 O 与切点 T。'
      : '第 3 步：切线在切点处与半径垂直，OT ⟂ ℓ，夹角为 90°。';
  const dotProductText = Math.abs(state.dotProduct) < 1e-10 ? '0' : formatNumber(state.dotProduct, 10);
  const imageLabel = `圆 O 的半径 r=${formatNumber(radius)} cm，切点 T 的极角 θ=${angleDeg}°；直线 ℓ 在 T 处切圆，半径 OT 与切线 ℓ 垂直，∠(OT,ℓ)=90°。单位切向量 uℓ=(-sin θ, cos θ)，OT·uℓ=${dotProductText} cm。`;

  return (
    <div
      className="junior-animation-stage junior-circle-tangent-radius-perpendicular-stage"
      data-testid="junior-circle-tangent-radius-perpendicular-stage"
      role="region"
      aria-label="圆的切线性质演示区，可横向滚动查看；聚焦后可使用方向键"
      tabIndex={0}
      style={{ width: '100%', minWidth: 0, overflowX: 'auto', overscrollBehaviorInline: 'contain' }}
    >
      <svg
        className="junior-svg junior-circle-tangent-radius-perpendicular-svg"
        viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
        role="img"
        aria-label={imageLabel}
        style={{ display: 'block', minWidth: SVG_WIDTH }}
      >
        <title>{imageLabel}</title>
        <text x="28" y="28" className="junior-svg-kicker">圆的切线性质 · 切线垂直于切点半径</text>
        <text x="28" y="51" className="junior-svg-small">单圆、单切点；角度与半径范围仅为有限交互示例</text>
        <circle cx={center.x} cy={center.y} r={radiusPx} fill="rgba(96,165,250,.05)" stroke="#d8e9f3" strokeWidth="2.5" />
        <line x1={center.x} y1={center.y} x2={tangentPoint.x} y2={tangentPoint.y} stroke="#70d8c0" strokeWidth="3.5" />
        <line x1={tangentStart.x} y1={tangentStart.y} x2={tangentEnd.x} y2={tangentEnd.y} stroke="#f0c66f" strokeWidth="3.5" strokeLinecap="round" />
        <path d={`M ${tangentPoint.x} ${tangentPoint.y} L ${markerInner.x} ${markerInner.y} L ${markerCorner.x} ${markerCorner.y} L ${markerOuter.x} ${markerOuter.y}`} fill="none" stroke="#ffaaaa" strokeWidth="2.5" />
        <circle cx={center.x} cy={center.y} r="5" fill="#70d8c0" />
        <circle cx={tangentPoint.x} cy={tangentPoint.y} r="6" fill="#f0c66f" stroke="#111d2c" strokeWidth="2" />
        <text x={center.x + 10} y={center.y + 23} className="junior-svg-label">O</text>
        <text x={tangentPoint.x + 10} y={tangentPoint.y - 12} className="junior-svg-label">T</text>
        <text x={tangentEnd.x + 8} y={tangentEnd.y - 5} className="junior-svg-label">ℓ</text>
        <text x={(center.x + tangentPoint.x) / 2 - 8} y={(center.y + tangentPoint.y) / 2 - 9} className="junior-svg-small">r</text>
        <text x="480" y="108" className="junior-svg-caption">当前几何关系</text>
        <text x="480" y="145" className="junior-svg-equation">OT = r = {formatNumber(radius)} cm</text>
        <text x="480" y="179" className="junior-svg-equation">切点位置 θ = {angleDeg}°</text>
        <text x="480" y="213" className="junior-svg-equation">OT ⟂ ℓ，∠(OT,ℓ) = 90°</text>
        <line x1="480" y1="236" x2="790" y2="236" stroke="rgba(190,213,239,.18)" />
        <text x="480" y="270" className="junior-svg-small">uℓ = (−sin θ, cos θ)</text>
        <text x="480" y="299" className="junior-svg-small">OT · uℓ = r cos θ(−sin θ)</text>
        <text x="480" y="323" className="junior-svg-small">　+ r sin θ cos θ = {dotProductText}</text>
        <text x="410" y="396" textAnchor="middle" className="junior-svg-step">{stepText}</text>
      </svg>
      <div className="junior-animation-readout" data-testid="junior-circle-tangent-radius-perpendicular-readout">
        <span>圆半径 OT<strong>{formatNumber(radius)} cm</strong></span>
        <span>切点位置 θ<strong>{angleDeg}°</strong></span>
        <span>切点 T<strong>({formatNumber(state.tangentPoint.x)}, {formatNumber(state.tangentPoint.y)}) cm</strong></span>
        <span>夹角<strong>90°</strong></span>
        <span>OT·uℓ<strong>{dotProductText}</strong></span>
      </div>
      <p className="junior-animation-note" data-testid="junior-circle-tangent-radius-perpendicular-step">{stepText}</p>
      <p className="junior-animation-note">交互范围 r=3–6 cm、θ=30°–150°仅为有限示例，不限制性质的一般条件。本专题只陈述切线在切点处垂直于半径的方向，不讨论逆命题、两条切线段关系或圆的其他性质；进度只切换讲解步骤，不表示真实时间。</p>
    </div>
  );
}
