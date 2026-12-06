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
  const barScale = 118 / Math.max(state.initialKineticEnergy, Math.abs(state.work), state.kineticEnergy, 1);
  const initialBar = state.initialKineticEnergy * barScale;
  const workBar = Math.abs(state.work) * barScale;
  const finalBar = state.kineticEnergy * barScale;
  const axisY = 226;
  const accessible = `功—能定理：质量 ${massKg.toFixed(1)} 千克，初速度 ${initialSpeed.toFixed(1)} 米每秒，恒合力 ${signed(netForceN)} 牛顿；当前实际位移 ${format(state.displacement)} 米（请求位移 ${format(state.requestedDisplacement)} 米），净功 ${signed(state.work)} 焦耳，初动能 ${format(state.initialKineticEnergy)} 焦耳，当前动能 ${format(state.kineticEnergy)} 焦耳，末动能 ${format(state.finalKineticEnergy)} 焦耳，速度 ${format(state.speed)} 米每秒${state.stopped ? '；已到停止位置，停止后不模拟反向运动' : ''}`;
  const forceEnd = x + Math.sign(netForceN) * 55;

  return <div className="senior-physics-stage" role="region" tabIndex={0} aria-label="功—能定理示意图，可横向滚动查看；聚焦后使用左右方向键" onKeyDown={(event) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    const maxScrollLeft = event.currentTarget.scrollWidth - event.currentTarget.clientWidth;
    if (maxScrollLeft <= 0) return;
    event.preventDefault();
    event.currentTarget.scrollLeft = Math.max(0, Math.min(maxScrollLeft, event.currentTarget.scrollLeft + (event.key === 'ArrowRight' ? 80 : -80)));
  }} data-force-direction={netForceN > 0 ? 'right' : netForceN < 0 ? 'left' : 'none'} data-stopped={state.stopped}>
    <svg className="senior-physics-svg" viewBox="0 0 700 320" role="img" aria-label={accessible}>
      <defs><marker id="work-energy-force-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" fill="#edc879" /></marker></defs>
      <text x="28" y="28" className="senior-physics-title">功—能定理 · Wₙₑₜ = ΔK</text>
      <line x1="55" y1="190" x2="590" y2="190" className="senior-physics-track" />
      <line x1="80" y1="190" x2={x} y2="190" className="energy-current-height" />
      <circle cx={x} cy="168" r="18" className="energy-falling-object" />
      {netForceN !== 0 && <line x1={x} y1="130" x2={forceEnd} y2="130" stroke="#edc879" strokeWidth="3" markerEnd="url(#work-energy-force-arrow)" />}
      <text x={x - 28} y="119" className="senior-physics-small">Fₙₑₜ={signed(netForceN)} N</text>
      <text x="72" y="218" className="senior-physics-small">x=0</text><text x={Math.min(x - 18, 555)} y="218" className="senior-physics-small">x={format(state.displacement)} m</text>
      <text x="55" y="258" className="senior-physics-small">位移 s（沿 +x）</text><text x="55" y="280" className="senior-physics-caption">进度扫描位移而非时间；停止后不模拟反向运动</text>
      <text x="420" y="48" className="senior-physics-small">能量（J），零轴</text>
      <line x1="420" y1={axisY} x2="665" y2={axisY} className="senior-physics-axis" />
      <rect x="438" y={axisY - initialBar} width="38" height={initialBar} className="energy-potential-bar" />
      <rect x="492" y={state.work >= 0 ? axisY - workBar : axisY} width="38" height={workBar} className={state.work >= 0 ? 'energy-kinetic-bar' : 'energy-work-negative-bar'} />
      <rect x="546" y={axisY - finalBar} width="38" height={finalBar} className="energy-total-bar" />
      <text x="457" y={Math.max(86, axisY - initialBar - 8)} textAnchor="middle" className="senior-physics-small">{format(state.initialKineticEnergy)}</text>
      <text x="511" y={state.work >= 0 ? Math.max(86, axisY - workBar - 8) : Math.min(310, axisY + workBar + 16)} textAnchor="middle" className="senior-physics-small">{format(state.work)}</text>
      <text x="565" y={Math.max(86, axisY - finalBar - 8)} textAnchor="middle" className="senior-physics-small">{format(state.kineticEnergy)}</text>
      <text x="457" y="248" textAnchor="middle" className="senior-physics-small">Kᵢ</text><text x="511" y="248" textAnchor="middle" className="senior-physics-small">W</text><text x="565" y="248" textAnchor="middle" className="senior-physics-small">K</text>
    </svg>
    <div className="senior-physics-readouts" aria-live="polite" data-testid="work-energy-readouts"><div><span>实际位移 s</span><strong>{format(state.displacement)} m</strong></div><div><span>净功 Wₙₑₜ</span><strong>{signed(state.work)} J</strong></div><div><span>当前动能 K</span><strong>{format(state.kineticEnergy)} J</strong></div><div><span>速度 v</span><strong>{format(state.speed)} m/s</strong></div><div><span>Wₙₑₜ=K−Kᵢ</span><strong>{signed(state.kineticEnergy - state.initialKineticEnergy)} J</strong></div></div>
    <p className="senior-physics-note">限定一维恒质量、恒合力和沿同一直线的位移；负功会减少动能。若动能降到零，实际位移限制在停止位置，功与动能保持 Wₙₑₜ=K−Kᵢ；停止后不模拟反向运动。零力不绘制方向箭头。</p>
  </div>;
}
