import { elasticCollisionState } from '../lib/elasticCollision';
import type { AnimationProps } from './types';

function format(value: number, digits = 2): string {
  const stable = Math.abs(value) < 0.5 * 10 ** -digits ? 0 : value;
  return stable.toFixed(digits);
}

function signed(value: number, digits = 1): string {
  const stable = Math.abs(value) < 0.5 * 10 ** -digits ? 0 : value;
  return stable > 0 ? `+${stable.toFixed(digits)}` : stable.toFixed(digits);
}

function Cart({ x, massKg, velocity, label, markerId, colorClass }: {
  x: number;
  massKg: number;
  velocity: number;
  label: string;
  markerId: string;
  colorClass: string;
}) {
  const center = x + 28;
  const arrowLength = Math.min(44, Math.abs(velocity) * 4);
  const arrowEnd = center + Math.sign(velocity) * arrowLength;
  return (
    <g>
      <text x={center} y="111" textAnchor="middle" className="senior-physics-small">{label} · m={format(massKg, 1)} kg</text>
      {velocity !== 0 && <>
        <line x1={center} y1="132" x2={arrowEnd} y2="132" className="elastic-velocity" markerEnd={`url(#${markerId})`} />
        <text x={(center + arrowEnd) / 2} y="124" textAnchor="middle" className="senior-physics-small">{signed(velocity)} m/s</text>
      </>}
      {velocity === 0 && <text x={center} y="132" textAnchor="middle" className="senior-physics-small">v=0 · 静止</text>}
      <rect x={x} y="145" width="56" height="34" rx="6" className={colorClass} />
      <circle cx={x + 12} cy="182" r="5" className="momentum-wheel" />
      <circle cx={x + 44} cy="182" r="5" className="momentum-wheel" />
    </g>
  );
}

export default function ElasticCollisionAnimation({ params, progress }: AnimationProps) {
  const mass1Kg = params.mass1Kg ?? 2;
  const mass2Kg = params.mass2Kg ?? 3;
  const velocity1Before = params.velocity1Before ?? 5;
  const velocity2Before = params.velocity2Before ?? -1;
  const fraction = Math.max(0, Math.min(1, progress));
  const state = elasticCollisionState(mass1Kg, mass2Kg, velocity1Before, velocity2Before);
  const step = fraction < 1 / 3 ? 1 : fraction < 2 / 3 ? 2 : 3;
  const phase = step === 1
    ? '步骤 1/3 · 设定碰前状态'
    : step === 2
      ? '步骤 2/3 · 同时使用动量与动能守恒'
      : '步骤 3/3 · 求解碰后速度并核对相对速度反向';
  const ariaLabel = `一维理想弹性碰撞状态对照，${phase}；取向右为正；碰前物体1质量 ${format(mass1Kg, 1)} 千克、速度 ${signed(velocity1Before)} 米每秒，物体2质量 ${format(mass2Kg, 1)} 千克、速度 ${signed(velocity2Before)} 米每秒；碰后物体1速度 ${signed(state.velocity1After)} 米每秒，物体2速度 ${signed(state.velocity2After)} 米每秒；物体1动量变化 Δp1=m1(v1′−u1)=${signed(state.momentumChange1)} 千克米每秒，物体2动量变化 Δp2=m2(v2′−u2)=${signed(state.momentumChange2)} 千克米每秒；两者相加为 ${signed(state.momentumChangeTotal)} 千克米每秒，在浮点误差下近零，且 1 N·s=1 kg·m/s；这表示系统外部总冲量可忽略时两物体个体合冲量相互抵消，不计算实际力或碰撞时间；碰前总动量 ${format(state.momentumBefore)}、碰后总动量 ${format(state.momentumAfter)} 千克米每秒；碰前动能 ${format(state.kineticEnergyBefore)}、碰后动能 ${format(state.kineticEnergyAfter)} 焦耳；相对速度由 ${signed(state.relativeVelocityBefore)} 变为 ${signed(state.relativeVelocityAfter)} 米每秒。此图对比理想碰前和碰后状态，不模拟接触过程。`;

  return (
    <div className="senior-physics-stage elastic-collision-stage" role="region" aria-label="一维理想弹性碰撞状态对照图，可横向滚动查看；聚焦后使用左右方向键" tabIndex={0}>
      <svg className="senior-physics-svg elastic-collision-svg" viewBox="0 0 720 286" role="img" aria-label={ariaLabel}>
        <defs>
          <marker id="elastic-arrow-one" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" fill="#70d8c0" /></marker>
          <marker id="elastic-arrow-two" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" fill="#a299ff" /></marker>
        </defs>
        <text x="24" y="27" className="senior-physics-title">一维理想弹性碰撞 · 取 +x 向右</text>
        <text x="24" y="49" className="senior-physics-caption">{phase}</text>
        <rect x="22" y="66" width="326" height="132" rx="8" className={`elastic-collision-panel${step === 1 ? ' elastic-collision-panel--active' : ''}`} />
        <rect x="372" y="66" width="326" height="132" rx="8" className={`elastic-collision-panel${step === 3 ? ' elastic-collision-panel--active' : ''}`} />
        <text x="185" y="88" textAnchor="middle" className="senior-physics-title">碰前状态</text>
        <text x="535" y="88" textAnchor="middle" className="senior-physics-title">碰后理想状态</text>
        <line x1="48" y1="190" x2="322" y2="190" className="senior-physics-track" />
        <line x1="398" y1="190" x2="672" y2="190" className="senior-physics-track" />
        <Cart x={67} massKg={mass1Kg} velocity={velocity1Before} label="物体 1" markerId="elastic-arrow-one" colorClass="elastic-cart-one" />
        <Cart x={225} massKg={mass2Kg} velocity={velocity2Before} label="物体 2" markerId="elastic-arrow-two" colorClass="elastic-cart-two" />
        <Cart x={417} massKg={mass1Kg} velocity={state.velocity1After} label="物体 1" markerId="elastic-arrow-one" colorClass="elastic-cart-one" />
        <Cart x={575} massKg={mass2Kg} velocity={state.velocity2After} label="物体 2" markerId="elastic-arrow-two" colorClass="elastic-cart-two" />
        <line x1="641" y1="214" x2="673" y2="214" className="senior-physics-axis" />
        <path d="M 673 214 L 665 210 L 665 218 Z" fill="#91a6b7" />
        <text x="678" y="218" className="senior-physics-small">+x</text>
        {step === 1 && <text x="360" y="238" textAnchor="middle" className="senior-physics-caption">速度含正负号；箭头长度按同一示意比例表示速度大小</text>}
        {step === 2 && <g className="elastic-equations">
          <text x="360" y="232" textAnchor="middle">m₁u₁ + m₂u₂ = m₁v₁′ + m₂v₂′</text>
          <text x="360" y="250" textAnchor="middle">½m₁u₁² + ½m₂u₂² = ½m₁v₁′² + ½m₂v₂′²</text>
        </g>}
        {step === 3 && <g className="elastic-equations">
          <text x="360" y="232" textAnchor="middle">v₁′−v₂′ = −(u₁−u₂)</text>
          <text x="360" y="250" textAnchor="middle">v₁′、v₂′ 由两条守恒关系联立求得</text>
        </g>}
        <text x="360" y="273" textAnchor="middle" className="senior-physics-caption">讲解进度只切换说明步骤，不代表碰撞持续时间、位移或实际接触过程</text>
      </svg>
      <div className="senior-physics-readouts elastic-readouts" aria-live="polite" data-testid="elastic-collision-readout">
        <div><span>总动量 · 碰前</span><strong>{format(state.momentumBefore)} kg·m/s</strong></div>
        <div><span>总动量 · 碰后</span><strong>{format(state.momentumAfter)} kg·m/s</strong></div>
        <div><span>物体 1 动量变化 Δp₁</span><strong>{signed(state.momentumChange1)} kg·m/s</strong><small>= {signed(state.momentumChange1)} N·s</small></div>
        <div><span>物体 2 动量变化 Δp₂</span><strong>{signed(state.momentumChange2)} kg·m/s</strong><small>= {signed(state.momentumChange2)} N·s</small></div>
        <div><span>Δp₁+Δp₂（浮点误差下近零）</span><strong>{signed(state.momentumChangeTotal)} kg·m/s</strong></div>
        <div><span>平动动能 · 碰前</span><strong>{format(state.kineticEnergyBefore)} J</strong></div>
        <div><span>平动动能 · 碰后</span><strong>{format(state.kineticEnergyAfter)} J</strong></div>
        <div><span>相对速度 · 碰前</span><strong>{signed(state.relativeVelocityBefore)} m/s</strong></div>
        <div><span>相对速度 · 碰后</span><strong>{signed(state.relativeVelocityAfter)} m/s</strong></div>
      </div>
      <p className="senior-physics-note">须把碰撞双方作为系统，并假设碰撞期间外部总冲量可忽略；Δp₁、Δp₂ 是各自个体的合冲量，1 N·s=1 kg·m/s，数值相加在浮点误差下近零。只有每个物体的外力冲量也分别可忽略时，才可把各自合冲量等同于互相作用冲量；本图不计算实际力、碰撞时间或完整接触过程。宏观碰撞通常仅近似弹性。本图只比较已给定碰前状态与理想碰后状态，不检查位置是否接触/追及，也不模拟形变、旋转、摩擦、声热或能量损耗。</p>
    </div>
  );
}
