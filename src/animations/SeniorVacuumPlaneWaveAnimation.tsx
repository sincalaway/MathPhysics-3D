import { useMemo } from 'react';
import { magneticAmplitudeT, vacuumPlaneWaveState, VACUUM_LIGHT_SPEED_M_PER_S, type PropagationDirection } from '../lib/seniorVacuumPlaneWave';
import type { AnimationProps } from './types';

const clamp = (v: number | undefined, fallback: number, min: number, max: number) => Number.isFinite(v) ? Math.max(min, Math.min(max, v as number)) : fallback;

export default function SeniorVacuumPlaneWaveAnimation({ params, progress }: AnimationProps) {
  const frequencyMHz = clamp(params.frequencyMHz, 100, 10, 300);
  const e0 = clamp(params.electricFieldVPerM, 120, 10, 300);
  const direction: PropagationDirection = params.propagationDirection === -1 ? -1 : 1;
  const frequencyHz = frequencyMHz * 1e6;
  const wavelength = VACUUM_LIGHT_SPEED_M_PER_S / frequencyHz;
  const p = clamp(progress, 0, 0, 1);
  const state = vacuumPlaneWaveState(frequencyHz, e0, direction, p, 0);
  const magneticAmplitude = magneticAmplitudeT(e0);
  const points = useMemo(() => Array.from({ length: 121 }, (_, i) => {
    const x = i / 120 * wavelength;
    const s = vacuumPlaneWaveState(frequencyHz, e0, direction, p, x);
    return { x: 44 + i / 120 * 672, ey: 178 - s.electricVPerM / e0 * 74, bz: 368 - s.magneticT / magneticAmplitude * 58 };
  }), [wavelength, frequencyHz, e0, direction, p, magneticAmplitude]);
  const ePath = points.map((point, i) => `${i ? 'L' : 'M'}${point.x.toFixed(2)} ${point.ey.toFixed(2)}`).join(' ');
  const bPath = points.map((point, i) => `${i ? 'L' : 'M'}${point.x.toFixed(2)} ${point.bz.toFixed(2)}`).join(' ');
  const sign = direction === 1 ? '+x' : '−x';
  const phaseRelation = direction === 1 ? '同相' : '反相（固定坐标分量）';
  const instantaneousFlow = state.instantaneousEnergyFlowDirection === null ? '当前相位落在 1e−12 rad 容差内的近似节点；瞬时能流按零显示（无方向）' : `当前相位在容差外，瞬时 E×B 沿 ${sign}`;
  const accessible = `真空中沿 ${sign} 传播的单色线偏振平面电磁波；电场沿 y、磁场沿 z；频率 ${frequencyMHz.toFixed(0)} MHz，波长 ${(wavelength).toFixed(3)} 米，电场幅值 ${e0.toFixed(0)} V/m，磁场幅值 ${(magneticAmplitude * 1e6).toFixed(3)} 微特斯拉；Eᵧ 与 B_z 在固定坐标中${phaseRelation}；进度 ${Math.round(p * 100)}% 对应一个周期内的模型时间 ${(state.timeS * 1e9).toFixed(3)} ns；${instantaneousFlow}；平均能流沿 ${sign}。`;
  return <div className="senior-physics-stage vacuum-plane-wave-stage" data-testid="vacuum-plane-wave-stage" data-direction={direction} data-frequency-mhz={frequencyMHz} data-wavelength-m={wavelength.toFixed(8)} data-electric-field={e0} data-magnetic-amplitude-t={magneticAmplitude.toExponential(8)} data-time-s={state.timeS.toExponential(8)} data-is-field-node={String(state.isFieldNode)} data-instantaneous-energy-flow-direction={state.instantaneousEnergyFlowDirection ?? 'none'} data-average-energy-flow-direction={state.averageEnergyFlowDirection} tabIndex={0} role="region" aria-label="真空平面电磁波交互舞台，可横向滚动查看；聚焦后使用方向键查看">
    <svg className="senior-physics-svg vacuum-plane-wave-svg" viewBox="0 0 760 440" role="img" aria-label={accessible}><title>{accessible}</title>
      <defs><marker id="vacuum-wave-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0c66f" /></marker></defs>
      <text x="24" y="28" className="senior-physics-title">真空正弦平面电磁波 · {sign} 传播</text>
      <text x="24" y="50" className="senior-physics-small">+x 向右，+y 向上，+z 出屏；s=+1 时 Eᵧ 与 B_z 同相，s=−1 时固定坐标分量反相</text>
      <line x1={direction === 1 ? 70 : 690} y1="78" x2={direction === 1 ? 210 : 550} y2="78" stroke="#f0c66f" strokeWidth="2.5" markerEnd="url(#vacuum-wave-arrow)" />
      <text x="300" y="83" className="senior-physics-small">{state.instantaneousEnergyFlowDirection === null ? '相位容差内近似节点：瞬时能流按零显示；平均能流' : '相位容差外：瞬时 E×B'} → {sign}</text>
      <line x1="44" y1="178" x2="716" y2="178" stroke="#899bac" strokeOpacity=".3" /><line x1="44" y1="368" x2="716" y2="368" stroke="#899bac" strokeOpacity=".3" />
      <path d={ePath} fill="none" stroke="#70d8c0" strokeWidth="2.4" /><path d={bPath} fill="none" stroke="#a299ff" strokeWidth="2.4" />
      <text x="48" y="105" className="senior-physics-caption">Eᵧ（V/m）</text><text x="48" y="405" className="senior-physics-caption">B_z（T，按幅值归一化绘制）</text>
      <text x="270" y="145" className="senior-physics-small">k=2π/λ，ω=2πf，λ=c/f，Eᵧ=E₀ sin(kx−sωt)</text>
      <text x="270" y="425" className="senior-physics-caption">进度 p∈[0,1] 映射 t=p/f 的一个周期，不表示波的产生或真实传播速度</text>
    </svg>
    <div className="senior-physics-readouts" data-testid="vacuum-plane-wave-readouts"><div><span>波长 λ</span><strong>{wavelength.toFixed(3)} m</strong></div><div><span>角频率 ω</span><strong>{state.angularFrequencyRadPerS.toExponential(3)} rad/s</strong></div><div><span>波数 k</span><strong>{state.waveNumberRadPerM.toFixed(5)} rad/m</strong></div><div><span>B₀=E₀/c</span><strong>{(magneticAmplitude * 1e6).toFixed(3)} μT</strong></div><div><span>模型时间 t</span><strong>{(state.timeS * 1e9).toFixed(3)} ns</strong></div></div>
    <p className="senior-physics-note">限定均匀、无限真空中的单色线偏振理想平面行波：ε=ε₀、μ=μ₀、E 沿 y，传播方向 s=+1 或 −1。B_z=sE_y/c：s=+1 时固定坐标分量同相，s=−1 时反相。数学精确节点 E=B=0，瞬时 E×B=0、无方向；相位距最近 nπ 不超过 1e−12 rad 时仅作为显示分辨率内的近似节点，瞬时能流按零显示，阈值内仍可能保留非零场值；相位容差外的非节点瞬时 E×B 沿 s，平均能流也沿传播方向。参数是外部给定场，不模拟天线、振荡电荷、边界激励、介质、反射、驻波、衍射、吸收或波的产生。</p>
  </div>;
}
