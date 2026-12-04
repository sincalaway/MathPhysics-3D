import { perfectlyInelasticCollisionState } from '../lib/physics';
import type { AnimationProps } from './types';

function format(value: number, digits = 2): string {
  const stable = Math.abs(value) < 0.0005 ? 0 : value;
  return stable.toFixed(digits);
}

function formatSigned(value: number, digits = 2): string {
  const stable = Math.abs(value) < 0.0005 ? 0 : value;
  return stable > 0 ? `+${stable.toFixed(digits)}` : stable.toFixed(digits);
}

function Cart({ x, colorClass, label, velocity, markerId }: {
  x: number;
  colorClass: string;
  label: string;
  velocity: number;
  markerId: string;
}) {
  const center = x + 35;
  const arrowLength = Math.min(48, Math.abs(velocity) * 4);
  const arrowEnd = center + Math.sign(velocity) * arrowLength;
  return (
    <g>
      <text x={center} y="102" textAnchor="middle" className="senior-physics-small">{label}</text>
      <rect x={x} y="145" width="70" height="42" rx="7" className={colorClass} />
      <circle cx={x + 15} cy="192" r="7" className="momentum-wheel" />
      <circle cx={x + 55} cy="192" r="7" className="momentum-wheel" />
      {velocity !== 0 && <>
        <line x1={center} y1="132" x2={arrowEnd} y2="132" className="momentum-velocity" markerEnd={`url(#${markerId})`} />
        <text x={(center + arrowEnd) / 2} y="122" textAnchor="middle" className="senior-physics-small">{format(velocity, 1)} m/s</text>
      </>}
      {velocity === 0 && <text x={center} y="132" textAnchor="middle" className="senior-physics-small">静止</text>}
    </g>
  );
}

export default function MomentumConservationAnimation({ params, progress }: AnimationProps) {
  const mass1Kg = params.mass1Kg ?? 2;
  const mass2Kg = params.mass2Kg ?? 3;
  const velocity1Before = params.velocity1Before ?? 6;
  const velocity2Before = params.velocity2Before ?? 1;
  const fraction = Math.max(0, Math.min(1, progress));
  const state = perfectlyInelasticCollisionState(mass1Kg, mass2Kg, velocity1Before, velocity2Before);
  const sameInitialVelocity = velocity1Before === velocity2Before;
  const centerX = 350;
  const approachProgress = sameInitialVelocity ? 0 : Math.min(1, fraction / 0.48);
  const gap = 210 * (1 - approachProgress);
  const mergedProgress = Math.max(0, (fraction - 0.48) / 0.52);
  const mergedCenter = centerX + Math.sign(state.finalVelocity) * 34 * mergedProgress;
  const showMergedState = !sameInitialVelocity && fraction >= 0.48;
  const phase = sameInitialVelocity
    ? '零相对速度边界（不表示真实碰撞）'
    : fraction < 0.48 ? '给定碰前状态' : fraction < 0.56 ? '模型切换：假设粘连' : '模型碰后状态：共同运动';
  const leftCartX = centerX - gap / 2 - 35;
  const rightCartX = centerX + gap / 2 - 35;
  const mergedX = mergedCenter - 48;
  const finalArrowLength = Math.min(52, Math.abs(state.finalVelocity) * 7);
  const finalArrowEnd = mergedCenter + Math.sign(state.finalVelocity) * finalArrowLength;
  const ariaLabel = `一维完全非弹性碰撞状态对照，${phase}；物体1碰前速度 ${format(velocity1Before, 1)} 米每秒，物体2碰前速度 ${format(velocity2Before, 1)} 米每秒；碰前总动量 ${format(state.totalMomentumBefore)} 千克米每秒，碰后总动量 ${format(state.totalMomentumAfter)} 千克米每秒；共同速度 ${format(state.finalVelocity)} 米每秒；物体1动量变化 ${formatSigned(state.momentumChange1)} 千克米每秒，物体2动量变化 ${formatSigned(state.momentumChange2)} 千克米每秒，系统动量变化 ${formatSigned(state.momentumChangeTotal)} 千克米每秒；碰前动能 ${format(state.initialKineticEnergy)} 焦耳，碰后动能 ${format(state.finalKineticEnergy)} 焦耳，平动动能减少量 ${format(state.kineticEnergyLoss)} 焦耳`;

  return (
    <div className="senior-physics-stage" role="region" aria-label="动量守恒碰撞图，可横向滚动查看；聚焦后使用左右方向键" tabIndex={0}>
      <svg className="senior-physics-svg" viewBox="0 0 700 260" role="img" aria-label={ariaLabel}>
        <defs>
          <marker id="momentum-arrow-one" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" fill="#70d8c0" /></marker>
          <marker id="momentum-arrow-two" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" fill="#a299ff" /></marker>
          <marker id="momentum-arrow-final" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" fill="#edc879" /></marker>
        </defs>
        <text x="28" y="28" className="senior-physics-title">一维完全非弹性碰撞 · 取 +x 向右</text>
        <text x="28" y="54" className="senior-physics-caption">{phase}</text>
        <line x1="75" y1="207" x2="625" y2="207" className="senior-physics-track" />
        <line x1="617" y1="198" x2="640" y2="198" className="senior-physics-axis" />
        <path d="M 640 198 L 632 194 L 632 202 Z" fill="#91a6b7" />
        <text x="644" y="202" className="senior-physics-small">+x</text>
        {!showMergedState ? <>
          <Cart x={leftCartX} colorClass="momentum-cart-one" label={`m₁=${format(mass1Kg, 1)} kg`} velocity={velocity1Before} markerId="momentum-arrow-one" />
          <Cart x={rightCartX} colorClass="momentum-cart-two" label={`m₂=${format(mass2Kg, 1)} kg`} velocity={velocity2Before} markerId="momentum-arrow-two" />
        </> : <g>
          <text x={mergedCenter} y="102" textAnchor="middle" className="senior-physics-small">m₁+m₂={format(mass1Kg + mass2Kg, 1)} kg</text>
          <rect x={mergedX} y="143" width="96" height="45" rx="8" className="momentum-cart-merged" />
          <circle cx={mergedX + 19} cy="193" r="7" className="momentum-wheel" />
          <circle cx={mergedX + 77} cy="193" r="7" className="momentum-wheel" />
          {state.finalVelocity !== 0 && <>
            <line x1={mergedCenter} y1="130" x2={finalArrowEnd} y2="130" className="momentum-velocity momentum-velocity--final" markerEnd="url(#momentum-arrow-final)" />
            <text x={(mergedCenter + finalArrowEnd) / 2} y="119" textAnchor="middle" className="senior-physics-small">v_f={format(state.finalVelocity)} m/s</text>
          </>}
          {state.finalVelocity === 0 && <text x={mergedCenter} y="130" textAnchor="middle" className="senior-physics-small">v_f=0 m/s</text>}
        </g>}
        <text x="350" y="238" textAnchor="middle" className="senior-physics-caption">{sameInitialVelocity ? 'u₁=u₂：无相对运动；不表示真实碰撞' : '进度对照给定碰前与假设粘连后状态，不代表真实轨迹、碰撞时长或位移比例'}</text>
      </svg>
      <div className="senior-physics-readouts momentum-readouts" data-testid="momentum-collision-readouts" aria-live="polite">
        <div><span>总动量 · 碰前</span><strong>{format(state.totalMomentumBefore)} kg·m/s</strong></div>
        <div><span>总动量 · 碰后</span><strong>{format(state.totalMomentumAfter)} kg·m/s</strong></div>
        <div><span>物体 1 动量变化 Δp₁</span><strong>{formatSigned(state.momentumChange1)} kg·m/s</strong></div>
        <div><span>物体 2 动量变化 Δp₂</span><strong>{formatSigned(state.momentumChange2)} kg·m/s</strong></div>
        <div><span>系统动量变化 Δp₁+Δp₂</span><strong>{formatSigned(state.momentumChangeTotal)} kg·m/s</strong></div>
        <div><span>动能 · 碰前</span><strong>{format(state.initialKineticEnergy)} J</strong></div>
        <div><span>动能 · 碰后</span><strong>{format(state.finalKineticEnergy)} J</strong></div>
        <div><span>动能减少量 ΔK=Kᵢ−K_f</span><strong>{format(state.kineticEnergyLoss)} J</strong></div>
      </div>
      <div className="momentum-energy-loss" data-testid="momentum-energy-loss" role="group" aria-label="系统平动动能减少关系">
        <strong>动能损失关系（系统平动动能）</strong>
        <span>ΔK=Kᵢ−K_f=½μ(u₁−u₂)²；μ=m₁m₂/(m₁+m₂)</span>
        <span>当前代入：½×{format(state.reducedMassKg)} kg×({format(velocity1Before, 1)}−{format(velocity2Before, 1)})² (m/s)²={format(state.kineticEnergyLoss)} J</span>
        <span>m₁、m₂&gt;0 ⇒ ΔK≥0；u₁=u₂ ⇒ ΔK=0。</span>
      </div>
      <p className="senior-physics-note">系统净外冲量可忽略时总动量守恒；每个物体的 Δp 是其净冲量，只有该物体所受其他外力冲量也可忽略时，才可近似视为两物体间的碰撞相互作用冲量 J₁、J₂（1 N·s=1 kg·m/s）。ΔK 是系统平动动能的减少量，不是总能量消失；动画不模拟能量转化去向，也不表示真实碰撞时间和空间尺度。</p>
    </div>
  );
}
