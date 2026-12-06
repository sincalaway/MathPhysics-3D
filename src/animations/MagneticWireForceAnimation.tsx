import { magneticWireForceState } from '../lib/magneticWireForce';
import type { AnimationProps } from './types';
const WIDTH = 700;
const HEIGHT = 360;
function fmt(value: number, digits = 2): string { return value.toFixed(digits); }
export default function MagneticWireForceAnimation({ params, progress }: AnimationProps) {
  const currentA = params.currentA ?? 2;
  const wireLengthM = params.wireLengthM ?? 0.5;
  const magneticFieldT = params.magneticFieldT ?? 0.4;
  const angleDeg = params.angleDeg ?? 90;
  const currentDirection = (params.currentDirection ?? 1) === -1 ? -1 : 1;
  const state = magneticWireForceState(currentA, wireLengthM, magneticFieldT, angleDeg, currentDirection);
  const p = Math.max(0, Math.min(1, progress));
  const wireX1 = 160;
  const wireX2 = 520;
  const wireY = 205;
  const angleRad = state.angleRad;
  const bx = Math.cos(angleRad);
  const by = -Math.sin(angleRad);
  const arrowX = (wireX1 + wireX2) / 2;
  const forceLabel = state.forceDirection === 'none' ? '无方向（力为零）' : state.forceDirection === 'out-of-screen' ? '垂直纸面向外 ⊙' : '垂直纸面向内 ⊗';
  const aria = `匀强磁场中直导线安培力示意：电流方向与磁场方向夹角 θ=${fmt(angleDeg, 0)}°，电流 ${fmt(currentA, 2)} A，场内导线长度 ${fmt(wireLengthM, 2)} m，磁感应强度 ${fmt(magneticFieldT, 2)} T；安培力大小 ${fmt(state.forceMagnitudeN, 3)} N，方向${forceLabel}。仅显示直线场内导线段，不模拟运动。`;
  return <div className="senior-physics-stage magnetic-wire-force-stage" role="region" aria-label="匀强磁场中直导线安培力动画；聚焦后使用左右方向键" tabIndex={0} data-testid="magnetic-wire-force-stage" data-force-direction={state.forceDirection} data-force-n={state.forceMagnitudeN.toFixed(6)}>
    <svg className="senior-physics-svg" viewBox={`0 0 ${WIDTH} ${HEIGHT}`} role="img" aria-label={aria}>
      <defs>
        <marker id="magnetic-wire-current-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#70d8c0" /></marker>
        <marker id="magnetic-wire-field-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#73c8ff" /></marker>
      </defs>
      <text x="24" y="27" className="senior-physics-title">匀强磁场中的直导线 · 安培力</text>
      <text x="24" y="49" className="senior-physics-small">F⃗ = Iℓ⃗ × B⃗　·　θ={fmt(angleDeg, 0)}°　·　演示进度 {fmt(p * 100, 0)}%</text>
      {[105, 205, 305, 405, 505, 605].map((x) => <g key={x}><circle cx={x} cy="105" r="8" className="magnetic-field-dot" /><line x1={x - 2} y1="104" x2={x + 17} y2="104" className="magnetic-field-arrow" markerEnd="url(#magnetic-wire-field-arrow)" /></g>)}
      <text x="28" y="111" className="senior-physics-small">B⃗</text><text x="554" y="111" className="senior-physics-caption">恒定、均匀 B（箭头仅示方向）</text>
      <line x1={wireX1} y1={wireY} x2={wireX2} y2={wireY} className="magnetic-wire" />
      <line x1={wireX1 + 32} y1={wireY - 22} x2={wireX1 + 110} y2={wireY - 22} className="magnetic-current" markerEnd="url(#magnetic-wire-current-arrow)" />
      <text x={wireX1 + 35} y={wireY - 32} className="senior-physics-small">I⃗（传统电流）</text>
      <line x1={arrowX} y1={wireY} x2={arrowX + 78 * bx} y2={wireY + 78 * by} className="magnetic-wire-field-component" markerEnd="url(#magnetic-wire-field-arrow)" />
      <path d={`M ${arrowX + 28} ${wireY} A 28 28 0 0 ${angleDeg > 180 ? 1 : 0} ${arrowX + 28 * bx} ${wireY + 28 * by}`} className="magnetic-angle-arc" />
      <text x={arrowX + 35} y={wireY - 10} className="senior-physics-small">θ</text>
      <text x="170" y="253" className="senior-physics-caption">ℓ = {fmt(wireLengthM, 2)} m（仅取完全处于场内的直线段）</text>
      {state.forceDirection !== 'none' && <g className="magnetic-force-vector"><circle cx={arrowX} cy="300" r="18" /><line x1={arrowX - 8} y1="292" x2={arrowX + 8} y2="308" /><line x1={arrowX + 8} y1="292" x2={arrowX - 8} y2="308" /></g>}
      {state.forceDirection === 'out-of-screen' && <circle cx={arrowX} cy="300" r="6" fill="none" stroke="#edc879" strokeWidth="2" />}
      {state.forceDirection === 'into-screen' && <text x={arrowX - 6} y="306" className="magnetic-force-cross">×</text>}
      <text x="30" y="320" className="senior-physics-small">F⃗ = Iℓ⃗×B⃗：{forceLabel}</text><text x="445" y="320" className="senior-physics-small">|F| = IℓB sinθ = {fmt(state.forceMagnitudeN, 3)} N</text>
    </svg>
    <div className="senior-physics-readouts magnetic-wire-readouts" aria-live="polite"><div><span>夹角 θ（I⃗ 与 B⃗）</span><strong>{fmt(angleDeg, 0)}°</strong></div><div><span>安培力大小 |F|</span><strong>{fmt(state.forceMagnitudeN, 3)} N</strong></div><div><span>方向（右手叉积）</span><strong>{forceLabel}</strong></div></div>
    <p className="senior-physics-note">模型边界：仅恒定均匀磁场、恒定电流和直线场内导线段；不模拟导线受力运动，不扩展线圈或电磁感应。θ 是电流方向与磁场方向的夹角；θ=0°/180° 或 B=0 时力严格为零，不绘制方向箭头。</p>
  </div>;
}
