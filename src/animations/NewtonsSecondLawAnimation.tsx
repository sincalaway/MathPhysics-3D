import { newtonSecondLawState } from '../lib/physics';
import type { AnimationProps } from './types';

const MAX_DISPLACEMENT = 360;
const ORIGIN_X = 350;
const POSITION_SCALE = 220 / MAX_DISPLACEMENT;

function format(value: number, digits = 2): string {
  const stable = Math.abs(value) < 0.0005 ? 0 : value;
  return stable.toFixed(digits);
}

export default function NewtonsSecondLawAnimation({ params, progress }: AnimationProps) {
  const massKg = params.massKg ?? 2;
  const netForceN = params.netForceN ?? 10;
  const duration = params.duration ?? 4;
  const time = duration * Math.max(0, Math.min(1, progress));
  const state = newtonSecondLawState(massKg, netForceN, time);
  const cartX = ORIGIN_X + state.displacement * POSITION_SCALE;
  const forceLength = netForceN === 0 ? 0 : Math.min(55, Math.max(12, Math.abs(netForceN) * 2.5));
  const accelerationLength = state.acceleration === 0 ? 0 : Math.min(45, Math.max(12, Math.abs(state.acceleration) * 9));
  const forceEnd = cartX + Math.sign(netForceN) * forceLength;
  const accelerationEnd = cartX + Math.sign(state.acceleration) * accelerationLength;

  return (
    <div className="senior-physics-stage" role="region" aria-label="牛顿第二定律运动图，可横向滚动查看；聚焦后使用左右方向键" tabIndex={0}>
      <svg className="senior-physics-svg" viewBox="0 0 700 300" role="img" aria-label={`一维牛顿第二定律：质量 ${massKg.toFixed(1)} 千克，合力 ${netForceN.toFixed(0)} 牛顿；时刻 ${format(time)} 秒，加速度 ${format(state.acceleration)} 米每二次方秒，速度 ${format(state.velocity)} 米每秒，位移 ${format(state.displacement)} 米；向右为正，负值表示向左`}>
        <defs>
          <marker id="newton-axis-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" fill="#91a6b7" /></marker>
          <marker id="newton-force-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" fill="#73c8ff" /></marker>
          <marker id="newton-accel-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" fill="#edc879" /></marker>
        </defs>
        <text x="28" y="27" className="senior-physics-title">恒合力作用下的一维运动</text>
        <line x1="80" y1="222" x2="620" y2="222" className="senior-physics-track" />
        <line x1="94" y1="258" x2="610" y2="258" className="senior-physics-axis" markerEnd="url(#newton-axis-arrow)" />
        <line x1={ORIGIN_X} y1="211" x2={ORIGIN_X} y2="268" className="senior-physics-origin" />
        <text x={ORIGIN_X - 20} y="283" className="senior-physics-small">x₀=0</text>
        <text x="603" y="283" className="senior-physics-small">+x</text>
        <line x1={ORIGIN_X} y1="77" x2={cartX} y2="77" className="newton-displacement-guide" />
        <text x="98" y="67" className="senior-physics-small">Δx（正负表示位移方向）</text>
        {netForceN !== 0 && <line x1={cartX} y1="116" x2={forceEnd} y2="116" className="newton-force-vector" markerEnd="url(#newton-force-arrow)" />}
        {state.acceleration !== 0 && <line x1={cartX} y1="151" x2={accelerationEnd} y2="151" className="newton-acceleration-vector" markerEnd="url(#newton-accel-arrow)" />}
        <text x="100" y="120" className="senior-physics-small">合力 Fₙₑₜ</text>
        <text x="100" y="155" className="senior-physics-small">加速度 a</text>
        <g transform={`translate(${cartX} 0)`}>
          <rect x="-27" y="183" width="54" height="30" rx="5" className="newton-cart" />
          <circle cx="-16" cy="216" r="6" className="newton-wheel" />
          <circle cx="16" cy="216" r="6" className="newton-wheel" />
          <text x="0" y="202" textAnchor="middle" className="newton-cart-label">m</text>
        </g>
        <text x="480" y="45" className="senior-physics-small">力与加速度箭头仅表示方向</text>
      </svg>
      <div className="senior-physics-readouts" aria-live="polite">
        <div><span>加速度 a=Fₙₑₜ/m</span><strong>{format(state.acceleration)} m/s²</strong></div>
        <div><span>速度 v=at</span><strong>{format(state.velocity)} m/s</strong></div>
        <div><span>位移 Δx=at²/2</span><strong>{format(state.displacement)} m</strong></div>
        <div><span>时刻 t</span><strong>{format(time)} s</strong></div>
      </div>
      <p className="senior-physics-note">+x 向右；合力、加速度、速度和位移保留正负号，负值表示向左。该演示以初速度为零、恒质量、恒合力的一维模型计算，箭头长度不按量值缩放。</p>
    </div>
  );
}
