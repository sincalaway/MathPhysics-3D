import { workEnergyTheoremState } from '../lib/physics';
import type { AnimationProps } from './types';

function format(value: number): string { return (Math.abs(value) < 0.0005 ? 0 : value).toFixed(2); }
function signed(value: number): string { return `${value >= 0 ? '+' : ''}${format(value)}`; }

export default function WorkEnergyTheoremAnimation({ params, progress }: AnimationProps) {
  const massKg = params.massKg ?? 2;
  const initialSpeed = params.initialSpeed ?? 2;
  const netForceN = params.netForceN ?? 6;
  const displacementM = params.displacementM ?? 4;
  const p = Math.max(0, Math.min(1, progress));
  const state = workEnergyTheoremState(massKg, initialSpeed, netForceN, displacementM, p);
  const x = 80 + (state.displacement / Math.max(displacementM, 1)) * 430;
  const barScale = state.finalKineticEnergy > 0 ? 118 / state.finalKineticEnergy : 0;
  const initialBar = state.initialKineticEnergy * barScale;
  const workBar = state.work * barScale;
  const finalBar = state.kineticEnergy * barScale;
  const accessible = `功—能定理：质量 ${massKg.toFixed(1)} 千克，初速度 ${initialSpeed.toFixed(1)} 米每秒，恒合力 ${signed(netForceN)} 牛顿；当前位移 ${format(state.displacement)} 米，净功 ${signed(state.work)} 焦耳，初动能 ${format(state.initialKineticEnergy)} 焦耳，当前动能 ${format(state.kineticEnergy)} 焦耳，末动能 ${format(state.finalKineticEnergy)} 焦耳，速度 ${format(state.speed)} 米每秒`;
  return <div className="senior-physics-stage" role="region" tabIndex={0} aria-label="功—能定理示意图，可横向滚动查看；聚焦后使用左右方向键">
    <svg className="senior-physics-svg" viewBox="0 0 700 320" role="img" aria-label={accessible}>
      <defs><marker id="work-energy-force-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" fill="#edc879" /></marker></defs>
      <text x="28" y="28" className="senior-physics-title">功—能定理 · Wₙₑₜ = ΔK</text>
      <line x1="55" y1="190" x2="590" y2="190" className="senior-physics-track" />
      <line x1="80" y1="190" x2={x} y2="190" className="energy-current-height" />
      <circle cx={x} cy="168" r="18" className="energy-falling-object" />
      <line x1={x - 26} y1="130" x2={x + 50} y2="130" stroke="#edc879" strokeWidth="3" markerEnd="url(#work-energy-force-arrow)" />
      <text x={x - 12} y="119" className="senior-physics-small">Fₙₑₜ={signed(netForceN)} N</text>
      <text x="72" y="218" className="senior-physics-small">x=0</text><text x={x - 18} y="218" className="senior-physics-small">x={format(state.displacement)} m</text>
      <text x="55" y="258" className="senior-physics-small">位移 s（沿 +x）</text><text x="55" y="280" className="senior-physics-caption">箭头方向表示合力与位移同向或反向；进度只扫描位移</text>
      <text x="420" y="48" className="senior-physics-small">能量（J）</text>
      <line x1="420" y1="226" x2="665" y2="226" className="senior-physics-axis" />
      <rect x="438" y={226 - initialBar} width="38" height={initialBar} className="energy-potential-bar" /><rect x="492" y={226 - Math.max(0, workBar)} width="38" height={Math.max(0, workBar)} className="energy-kinetic-bar" /><rect x="546" y={226 - finalBar} width="38" height={finalBar} className="energy-total-bar" />
      <text x="457" y={Math.max(86, 218 - initialBar)} textAnchor="middle" className="senior-physics-small">{format(state.initialKineticEnergy)}</text><text x="511" y={Math.max(86, 218 - Math.max(0, workBar))} textAnchor="middle" className="senior-physics-small">{format(state.work)}</text><text x="565" y={Math.max(86, 218 - finalBar)} textAnchor="middle" className="senior-physics-small">{format(state.kineticEnergy)}</text>
      <text x="457" y="248" textAnchor="middle" className="senior-physics-small">Kᵢ</text><text x="511" y="248" textAnchor="middle" className="senior-physics-small">W</text><text x="565" y="248" textAnchor="middle" className="senior-physics-small">K</text>
    </svg>
    <div className="senior-physics-readouts" aria-live="polite" data-testid="work-energy-readouts"><div><span>净功 Wₙₑₜ</span><strong>{signed(state.work)} J</strong></div><div><span>当前动能 K</span><strong>{format(state.kineticEnergy)} J</strong></div><div><span>速度 v</span><strong>{format(state.speed)} m/s</strong></div><div><span>Wₙₑₜ=K−Kᵢ</span><strong>{signed(state.kineticEnergy - state.initialKineticEnergy)} J</strong></div></div>
    <p className="senior-physics-note">限定一维恒质量、恒合力和沿同一直线的位移；忽略摩擦之外未建模的能量形式。负功会减少动能，若末动能降到零则模型在停止边界截断，不延拓到反向运动。</p>
  </div>;
}
