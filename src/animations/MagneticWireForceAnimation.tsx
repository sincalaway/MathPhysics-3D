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
  const stage = p < 1 / 3 ? 'vectors' : p < 2 / 3 ? 'angle-force' : 'result';
  const stageText = stage === 'vectors'
    ? '第 1 阶段：先辨认有向电流 I 与平面内磁场 B。'
    : stage === 'angle-force'
      ? '第 2 阶段：再观察实际夹角 θ 与叉积 ℓ⃗×B⃗。'
      : state.forceDirection === 'none' ? '第 3 阶段：得到零力结果，因此不绘制力方向符号。' : '第 3 阶段：由右手叉积确定安培力 F 的出屏或入屏方向。';
  const wireX1 = 160;
  const wireX2 = 520;
  const wireY = 205;
  const arrowX = (wireX1 + wireX2) / 2;
  const fieldUnitX = Math.cos(state.angleRad);
  const fieldUnitY = -Math.sin(state.angleRad);
  const currentUnitX = currentDirection;
  const hasCurrentDirection = currentA !== 0;
  const hasFieldDirection = magneticFieldT !== 0;
  const hasActualAngle = state.actualAngleDeg !== null;
  const actualAngle = state.actualAngleDeg;
  const forceLabel = state.forceDirection === 'none' ? '无方向（力为零）' : state.forceDirection === 'out-of-screen' ? '垂直纸面向外 ⊙' : '垂直纸面向内 ⊗';
  const angleLabel = actualAngle === null ? '方向/夹角未定义' : `${fmt(actualAngle, 0)}°`;
  const forceResultLabel = hasActualAngle ? `|F| = IℓB sinθ = ${fmt(state.forceMagnitudeN, 3)} N` : `|F| = 0 N（${currentA === 0 ? 'I=0' : 'B=0'}；θ 未定义，不能代入角度形式）`;
  const aria = `匀强磁场中直导线安培力示意（静态）：${hasCurrentDirection ? `电流 I 为 ${currentDirection === 1 ? '正向（+x）' : '反向（−x）'}传统电流，大小 ${fmt(currentA, 2)} A` : '电流 I=0，实际电流方向未定义'}；${hasFieldDirection ? `磁场 B 在纸面内，方向从 +x 逆时针 α=${fmt(angleDeg, 0)}°，大小 ${fmt(magneticFieldT, 2)} T` : `磁场 B=0，α=${fmt(angleDeg, 0)}° 仅为设置参考，不代表实际磁场方向`}；${hasActualAngle ? `实际夹角 θ=${angleLabel}` : '方向/夹角未定义'}；安培力大小 ${fmt(state.forceMagnitudeN, 3)} N，方向${forceLabel}。${forceResultLabel}。平面内箭头仅示方向，不按长度缩放；静态示意不模拟运动。${stageText}`;
  const arcStartX = arrowX + 30 * currentUnitX;
  const arcStartY = wireY;
  const arcEndX = arrowX + 30 * fieldUnitX;
  const arcEndY = wireY + 30 * fieldUnitY;
  const arcSweep = currentDirection * Math.sin(state.angleRad) > 0 ? 0 : 1;

  return <div className="senior-physics-stage magnetic-wire-force-stage" role="region" aria-label="匀强磁场中直导线安培力静态示意；可调参数并用滑块选择讲解阶段" tabIndex={0} data-testid="magnetic-wire-force-stage" data-force-direction={state.forceDirection} data-force-n={state.forceMagnitudeN.toFixed(6)} data-actual-angle={actualAngle === null ? 'undefined' : actualAngle.toFixed(6)} data-explanation-stage={stage}>
    <svg className="senior-physics-svg" viewBox={`0 0 ${WIDTH} ${HEIGHT}`} role="img" aria-label={aria}>
      <defs>
        <marker id="magnetic-wire-current-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#70d8c0" /></marker>
        <marker id="magnetic-wire-field-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#73c8ff" /></marker>
      </defs>
      <text x="24" y="27" className="senior-physics-title">匀强磁场中的直导线 · 安培力</text>
      <text x="24" y="49" className="senior-physics-small">F⃗ = Iℓ⃗ × B⃗　·　α={fmt(angleDeg, 0)}°　·　θ={angleLabel}　·　{stageText}</text>
      {[105, 205, 305, 405, 505, 605].map((x) => <g key={x}>{hasFieldDirection && <line x1={x - 10 * fieldUnitX} y1={105 - 10 * fieldUnitY} x2={x + 17 * fieldUnitX} y2={105 + 17 * fieldUnitY} className={`magnetic-field-arrow${stage === 'vectors' ? ' is-highlighted' : ''}`} markerEnd="url(#magnetic-wire-field-arrow)" />}</g>)}
      <text x="28" y="111" className="senior-physics-small">B⃗</text><text x="554" y="111" className="senior-physics-caption">{hasFieldDirection ? '恒定、均匀 B（平面内方向随 α）' : 'B=0（无实际方向）'}</text>
      <line x1={wireX1} y1={wireY} x2={wireX2} y2={wireY} className="magnetic-wire" />
      {hasCurrentDirection && <line x1={arrowX - 42 * currentUnitX} y1={wireY} x2={arrowX + 42 * currentUnitX} y2={wireY} className={`magnetic-current${stage === 'vectors' ? ' is-highlighted' : ''}`} markerEnd="url(#magnetic-wire-current-arrow)" />}
      <text x={currentDirection === 1 ? wireX1 + 35 : wireX2 - 135} y={wireY - 32} className="senior-physics-small">{hasCurrentDirection ? `I⃗（${currentDirection === 1 ? '正向' : '反向'}传统电流）` : 'I=0（无实际方向）'}</text>
      {hasFieldDirection && <line x1={arrowX} y1={wireY} x2={arrowX + 78 * fieldUnitX} y2={wireY + 78 * fieldUnitY} className={`magnetic-wire-field-component${stage === 'vectors' ? ' is-highlighted' : ''}`} markerEnd="url(#magnetic-wire-field-arrow)" />}
      {hasActualAngle && <path d={`M ${arcStartX} ${arcStartY} A 30 30 0 0 ${arcSweep} ${arcEndX} ${arcEndY}`} className={`magnetic-angle-arc${stage === 'angle-force' ? ' is-highlighted' : ''}`} data-arc-sweep={arcSweep} />}
      <text x={arrowX + 35} y={wireY - 10} className="senior-physics-small">θ={angleLabel}</text>
      <text x="170" y="253" className="senior-physics-caption">ℓ = {fmt(wireLengthM, 2)} m（仅取完全处于场内的直线段；箭头仅示方向，不按长度缩放）</text>
      {state.forceDirection === 'out-of-screen' && <g className={`magnetic-force-vector magnetic-force-out${stage === 'result' ? ' is-highlighted' : ''}`}><circle cx={arrowX} cy="300" r="18" /><circle cx={arrowX} cy="300" r="5" fill="#edc879" /></g>}
      {state.forceDirection === 'into-screen' && <g className={`magnetic-force-vector magnetic-force-into${stage === 'result' ? ' is-highlighted' : ''}`}><circle cx={arrowX} cy="300" r="18" /><path d={`M ${arrowX - 6} 294 L ${arrowX + 6} 306 M ${arrowX + 6} 294 L ${arrowX - 6} 306`} className="magnetic-force-cross" /></g>}
      <text x="30" y="320" className="senior-physics-small">F⃗ = Iℓ⃗×B⃗：{forceLabel}</text><text x="445" y="320" className="senior-physics-small">{forceResultLabel}</text>
    </svg>
    <div className="senior-physics-readouts magnetic-wire-readouts" data-testid="magnetic-wire-readouts" aria-live="polite" aria-atomic="true"><div><span>磁场几何角 α（B 与 +x）</span><strong>{fmt(angleDeg, 0)}°</strong></div><div><span>实际夹角 θ（I⃗ 与 B⃗）</span><strong>{angleLabel}</strong></div><div><span>安培力大小 |F|</span><strong>{fmt(state.forceMagnitudeN, 3)} N</strong></div><div><span>方向（右手叉积）</span><strong>{forceLabel}</strong></div></div>
    <p className="senior-physics-note">{stageText} 讲解进度不代表时间或运动；完整读数始终保留。α 是用户设定的几何方向参考，B=0 时仅为设置而非实际 B 方向。I=0 或 B=0 时方向/夹角未定义，不绘制方向符号或角弧；此时直接报告 |F|=0，不能代入含 θ 的角度形式。模型不扩展为力学运动模拟、线圈或电磁感应。</p>
  </div>;
}
