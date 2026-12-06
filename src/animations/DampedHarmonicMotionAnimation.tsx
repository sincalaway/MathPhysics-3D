import { dampedHarmonicMotionState } from '../lib/dampedHarmonicMotion';
import type { AnimationProps } from './types';

const labels = { undamped: '无阻尼退化', underdamped: '欠阻尼', critical: '临界阻尼', overdamped: '过阻尼' } as const;
const format = (value: number, digits = 3) => value === 0 ? '0.000' : Math.abs(value) < 0.0005 ? value.toExponential(3) : value.toFixed(digits);
const direction = (value: number) => value === 0 ? '0' : value > 0 ? '向右' : '向左';

export default function DampedHarmonicMotionAnimation({ params, progress }: AnimationProps) {
  const amplitude = params.amplitudeM ?? 0.05;
  const mass = params.massKg ?? 1;
  const spring = params.springConstantNPerM ?? 40;
  const damping = params.dampingCoefficientNsPerM ?? 0;
  const p = Number.isFinite(progress) ? Math.max(0, Math.min(1, progress)) : 0;
  const state = dampedHarmonicMotionState(amplitude, mass, spring, damping, p);
  const equilibrium = 350;
  const x = equilibrium + (amplitude > 0 ? state.positionM / amplitude : 0) * 180;
  const springStart = 75;
  const springPath = Array.from({ length: 25 }, (_, i) => `${springStart + i * ((x - springStart) / 24)},${i === 0 || i === 24 ? 150 : 150 + (i % 2 ? 17 : -17)}`).join(' ');
  const arrowScale = amplitude * state.naturalAngularFrequencyRadPerS || 1;
  const velocityEnd = x + (state.velocityMPerS / arrowScale) * 62;
  const dampingForceEnd = x - (state.velocityMPerS / arrowScale) * 62;
  const hasDampingForce = damping > 0 && state.velocityMPerS !== 0;
  return <div className="senior-animation-stage damped-stage" role="region" tabIndex={0} aria-label="一维水平弹簧—质点线性阻尼运动图，可横向滚动查看；聚焦后使用左右方向键">
    <svg className="senior-svg" viewBox="0 0 700 300" role="img" aria-label={`线性阻尼弹簧质点运动，${labels[state.regime]}，进度 ${Math.round(p * 100)}%，位移 ${format(state.positionM)} 米，速度 ${format(state.velocityMPerS)} 米每秒`}>
      <defs><marker id="damped-v-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#70d8c0" /></marker><marker id="damped-force-marker" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f28080" /></marker></defs>
      <text x="28" y="27" className="senior-physics-title">一维水平弹簧—质点线性阻尼</text>
      <line x1="40" y1="205" x2="660" y2="205" className="senior-physics-ground" /><line x1={equilibrium} y1="82" x2={equilibrium} y2="218" className="senior-physics-height-guide" />
      <text x={equilibrium - 26} y="238" className="senior-physics-small">平衡位置 x=0</text><line x1="70" y1="215" x2="630" y2="215" className="senior-physics-axis" /><text x="620" y="231" className="senior-physics-small">+x</text>
      <polyline points={springPath} fill="none" stroke="#9db4c4" strokeWidth="3" /><rect x={x - 25} y="126" width="50" height="48" rx="7" fill="#a299ff" stroke="#e6e0ff" strokeWidth="2" /><text x={x} y="155" textAnchor="middle" className="senior-physics-label">m</text>
      {state.velocityMPerS !== 0 ? <line data-testid="damped-velocity-arrow" x1={x} y1="105" x2={velocityEnd} y2="105" stroke="#70d8c0" strokeWidth="3" markerEnd="url(#damped-v-arrow)" /> : <text x={x - 38} y="101" className="senior-physics-small">v=0</text>}
      {hasDampingForce && <line data-testid="damped-force-arrow" x1={x} y1="190" x2={dampingForceEnd} y2="190" stroke="#f28080" strokeWidth="3" markerEnd="url(#damped-force-marker)" />}
      <text x="82" y="270" className="senior-physics-small">青：v（速度）</text><text x="250" y="270" className="senior-physics-small">红：阻尼力方向（c&gt;0 且 v≠0）</text><text x="500" y="270" className="senior-physics-small">c=阻尼系数</text>
    </svg>
    <div className="senior-animation-readout" data-testid="damped-harmonic-readouts" aria-live="polite">
      <div><span>状态</span><strong>{labels[state.regime]}</strong></div><div><span>进度 / 时间</span><strong>{Math.round(p * 100)}% · {format(state.timeS)} s</strong></div><div><span>位移 x</span><strong>{format(state.positionM)} m · {direction(state.positionM)}</strong></div><div><span>速度 v</span><strong>{format(state.velocityMPerS)} m/s · {direction(state.velocityMPerS)}</strong></div><div><span>ω₀ / γ</span><strong>{format(state.naturalAngularFrequencyRadPerS)} rad/s / {format(state.dampingRatePerS)} 1/s</strong></div><div><span>临界阻尼 c₍crit₎</span><strong>{format(state.criticalDampingCoefficientNsPerM)} N·s/m</strong></div>
    </div>
    <p className="senior-physics-note">取 m&gt;0、k&gt;0、x(0)=A、v(0)=0；阻尼力 F<sub>d</sub>=−cv；箭头只示方向，不作跨参数的力大小比较。c=0 是无阻尼简谐运动退化；欠阻尼仍振荡但包络衰减，临界/过阻尼回到平衡而不往返。进度只映射有限观察时间，不表示真实运动终止；A=0 表示质点始终在平衡位置静止，位移与速度为零，不是“没有质量”。</p>
  </div>;
}
