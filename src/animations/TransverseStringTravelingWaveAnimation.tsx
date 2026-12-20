import { useMemo } from 'react';
import { transverseStringTravelingWaveDisplacement, transverseStringTravelingWaveState } from '../lib/transverseStringTravelingWave';
import type { AnimationProps } from './types';

const clamp = (value: number | undefined, fallback: number, min: number, max: number) => Number.isFinite(value) ? Math.max(min, Math.min(max, value as number)) : fallback;
const fmt = (value: number, digits = 3) => Math.abs(value) < 0.5 * 10 ** -digits ? (0).toFixed(digits) : value.toFixed(digits);
const signed = (value: number, digits = 3) => `${value < 0 ? '−' : '+'}${fmt(Math.abs(value), digits)}`;

export default function TransverseStringTravelingWaveAnimation({ params, progress }: AnimationProps) {
  const amplitudeM = clamp(params.amplitudeM, 0.01, 0, 0.01);
  const wavelengthM = clamp(params.wavelengthM, 1, 0.8, 1.2);
  const frequencyHz = clamp(params.frequencyHz, 2, 1, 4);
  const linearDensityKgPerM = clamp(params.linearDensityKgPerM, 0.005, 0.001, 0.02);
  const direction = params.direction === -1 ? -1 : 1;
  const p = clamp(progress, 0, 0, 1);
  const stringLengthM = 3 * wavelengthM;
  const particlePositionM = wavelengthM;
  const state = transverseStringTravelingWaveState({ amplitudeM, wavelengthM, frequencyHz, linearDensityKgPerM, direction, progress: p, positionM: particlePositionM });
  const left = 54; const right = 706; const baseline = 174; const verticalScale = 3000;
  const points = useMemo(() => Array.from({ length: 181 }, (_, index) => {
    const fraction = index / 180;
    const xM = stringLengthM * fraction;
    const displacementM = transverseStringTravelingWaveDisplacement(amplitudeM, wavelengthM, frequencyHz, direction, p, xM);
    return `${(left + (right - left) * fraction).toFixed(2)},${(baseline - displacementM * verticalScale).toFixed(2)}`;
  }).join(' '), [amplitudeM, wavelengthM, frequencyHz, direction, p, stringLengthM]);
  const particleX = left + (right - left) / 3;
  const particleY = baseline - state.displacementM * verticalScale;
  const signText = direction === 1 ? '+x' : '−x';
  const velocityDirection = state.transverseVelocityMPerS > 0 ? '向上' : state.transverseVelocityMPerS < 0 ? '向下' : '瞬时为零';
  const accessibleName = `均匀弦横向正弦行波，沿 ${signText} 传播；进度 ${Math.round(p * 100)}%，模型时间 ${state.timeS.toFixed(3)} 秒；波长 ${wavelengthM.toFixed(2)} 米，频率 ${frequencyHz.toFixed(2)} 赫兹，波形相速 ${signed(state.signedPhaseSpeedMPerS)} 米每秒；固定空间坐标 x=λ 处弦质点横向位移 ${signed(state.displacementM)} 米、横向速度 ${signed(state.transverseVelocityMPerS)} 米每秒（${velocityDirection}），不随波沿 x 移动。`;

  return <div className="senior-physics-stage transverse-string-traveling-wave-stage" data-testid="traveling-wave-stage" data-direction={direction} data-progress={p.toFixed(3)} data-time-s={state.timeS.toFixed(6)} data-phase-speed-m-per-s={state.signedPhaseSpeedMPerS.toFixed(6)} data-displacement-m={state.displacementM.toFixed(8)} data-transverse-velocity-m-per-s={state.transverseVelocityMPerS.toFixed(8)} data-transverse-acceleration-m-per-s2={state.transverseAccelerationMPerS2.toFixed(8)} data-string-tension-n={state.stringTensionN.toFixed(8)} tabIndex={0} role="region" aria-label="均匀弦横向行波交互舞台，可横向滚动查看；聚焦后使用左右方向键">
    <svg className="senior-physics-svg transverse-string-traveling-wave-svg" viewBox="0 0 760 350" role="img" aria-label={accessibleName}>
      <title>{accessibleName}</title>
      <defs>
        <marker id="traveling-wave-direction-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#f0c66f" /></marker>
        <marker id="traveling-wave-particle-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#edc879" /></marker>
      </defs>
      <text x="25" y="27" className="senior-physics-title">均匀弦上的横向正弦行波</text>
      <text x="25" y="49" className="senior-physics-small">波形沿 {signText} 移动 · 弦质点只沿 y 方向振动 · 纵向振幅放大显示</text>
      <line x1={direction === 1 ? 106 : 654} y1="76" x2={direction === 1 ? 254 : 506} y2="76" stroke="#f0c66f" strokeWidth="2.5" markerEnd="url(#traveling-wave-direction-arrow)" />
      <text x="293" y="81" className="senior-physics-small">波形相速 vₚₕ={signed(state.signedPhaseSpeedMPerS)} m/s</text>
      <line x1={left} y1={baseline} x2={right} y2={baseline} className="senior-physics-guide--horizontal" />
      <polyline data-testid="traveling-wave-curve" points={points} fill="none" stroke="#70d8c0" strokeWidth="3" />
      <line x1={particleX} y1={baseline} x2={particleX} y2={particleY} stroke="#edc879" strokeWidth="1.5" strokeDasharray="4 4" />
      {Math.abs(state.transverseVelocityMPerS) > 1e-12 && <line data-testid="traveling-wave-particle-velocity-arrow" x1={particleX + 18} y1={particleY} x2={particleX + 18} y2={particleY - Math.sign(state.transverseVelocityMPerS) * 29} stroke="#edc879" strokeWidth="2" markerEnd="url(#traveling-wave-particle-arrow)" />}
      <circle data-testid="traveling-wave-particle" cx={particleX} cy={particleY} r="7" fill="#edc879" stroke="#111d2c" strokeWidth="2" />
      <text x={particleX + 28} y={particleY - (state.transverseVelocityMPerS >= 0 ? 15 : -21)} className="senior-physics-small">弦质点 vᵧ</text>
      <text x={left} y="202" className="senior-physics-small">x=0</text>
      <text x={particleX} y="219" textAnchor="middle" className="senior-physics-small">固定坐标 x=λ</text>
      <text x={right} y="202" textAnchor="end" className="senior-physics-small">x=3λ</text>
      <text x="25" y="266" className="senior-physics-caption">青线：瞬时弦形 · 黄点：同一弦质点 · 横向箭头：质点速度，不是传播方向</text>
      <text x="25" y="291" className="senior-physics-caption">y=A sin(kx−sωt)，相位推进一个周期；图形纵横比例不同</text>
      <text x="25" y="318" className="senior-physics-caption">进度 p 映射 t=p/f 的一个周期，不代表真实时间尺度或波的产生过程</text>
    </svg>
    <div className="senior-physics-readouts" data-testid="traveling-wave-readouts">
      <div><span>模型时间 t=p/f</span><strong>{fmt(state.timeS, 3)} s</strong></div>
      <div><span>波形相速 vₚₕ</span><strong>{signed(state.signedPhaseSpeedMPerS)} m/s</strong></div>
      <div><span>弦上质点位移 y</span><strong>{signed(state.displacementM, 4)} m</strong></div>
      <div><span>质点横向速度 vᵧ</span><strong>{signed(state.transverseVelocityMPerS)} m/s</strong></div>
      <div><span>质点横向加速度 aᵧ</span><strong>{signed(state.transverseAccelerationMPerS2)} m/s²</strong></div>
      <div><span>弦张力 T=μv²</span><strong>{fmt(state.stringTensionN, 4)} N</strong></div>
    </div>
    <p className="senior-physics-note">模型限定均匀、柔软、张紧的理想弦，小振幅（最大斜率不超过约 0.079）、均匀线密度 μ 和恒定张力；忽略阻尼、驱动端、反射、色散及纵向运动。取 θ=kx−sωt、s=+1 或 −1，vₚₕ=sω/k 是波形沿弦传播的有符号相速；在固定空间坐标 x 处，弦质点的横向速度为 vᵧ=∂y/∂t=−sAωcosθ，方向与大小都不同于波形相速。x=λ 只是弦上一个空间坐标，不是固定端；端点未被约束为节点。选定 λ 与 f 后，模型用 T=μ(λf)² 保持弦波速关系 v=√(T/μ)=λf 一致。</p>
  </div>;
}
