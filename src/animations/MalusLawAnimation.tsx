import { malusLawState } from '../lib/malusLaw';
import type { AnimationProps } from './types';

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

export default function MalusLawAnimation({ params, progress }: AnimationProps) {
  const angleDeg = clamp(Number.isFinite(params.relativeAngleDeg) ? params.relativeAngleDeg : 45, 0, 90);
  const incidentIntensity = Math.max(0, Number.isFinite(params.incidentIntensity) ? params.incidentIntensity : 100);
  const state = malusLawState({ incidentIntensity, relativeAngleDeg: angleDeg });
  const analyzerAngle = -angleDeg;
  const transmitted = state.transmittedIntensity;
  const normalizedProgress = clamp(Number.isFinite(progress) ? progress : 0, 0, 1);
  const step = Math.min(2, Math.floor(normalizedProgress * 3));
  const hasTransmission = state.transmissionFraction > 0;
  const accessibleName = `马吕斯定律理想检偏器示意图；入射线偏振方向与检偏器透振轴夹角 ${angleDeg.toFixed(0)} 度；入射强度 ${incidentIntensity.toFixed(1)}，透射强度 ${transmitted.toFixed(1)}，透射率 ${(state.transmissionFraction * 100).toFixed(1)}%；当前为第 ${step + 1} 步讲解，共三步，进度不表示物理时间。`;
  const stepDescription = step === 0
    ? '第 1 步：先看入射电场方向与检偏器透振轴。'
    : step === 1
      ? '第 2 步：只保留电场在透振轴方向的投影 E=E₀cosθ。'
      : '第 3 步：由振幅平方得到 I/I₀=cos²θ。';
  return <div className="senior-physics-stage malus-law-stage" data-testid="malus-law-stage" data-angle-deg={state.angleDeg.toFixed(6)} data-transmission-fraction={state.transmissionFraction.toFixed(8)} data-transmitted-intensity={transmitted.toFixed(8)} data-step={step} role="region" tabIndex={0} aria-label="马吕斯定律交互示意图；聚焦后可用左右方向键横向查看">
    <svg className="senior-physics-svg malus-law-svg" viewBox="0 0 760 350" role="img" aria-label={accessibleName}>
      <title>{accessibleName}</title>
      <defs><marker id="malus-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#70d8c0" /></marker></defs>
      <text x="24" y="27" className="senior-physics-title">理想线偏振 → 检偏器：马吕斯定律</text>
      <text x="24" y="49" className="senior-physics-small">{stepDescription} 进度是讲解步骤，不表示光传播的物理时间</text>
      <line x1="55" y1="175" x2="705" y2="175" className="senior-physics-track" />
      <line data-testid="malus-incident-ray" x1="95" y1="175" x2="238" y2="175" stroke="#70d8c0" strokeWidth="8" opacity={step >= 0 ? 0.8 : 0.2} markerEnd="url(#malus-arrow)" />
      <text x="68" y="145" className="senior-physics-small">理想线偏振光</text><text x="80" y="205" className="senior-physics-small">E₀，I₀</text>
      <g transform="translate(300 175)" opacity={step >= 1 ? 1 : 0.45}><rect x="-12" y="-77" width="24" height="154" rx="5" fill="#283d4c" stroke="#edc879" strokeWidth="2" /><line x1="-42" y1="0" x2="42" y2="0" stroke="#edc879" strokeWidth="3" transform={`rotate(${analyzerAngle})`} /><text x="-26" y="101" className="senior-physics-small">检偏器 A</text></g>
      {hasTransmission && <line data-testid="malus-transmitted-ray" x1="318" y1="175" x2="665" y2="175" stroke="#70d8c0" strokeWidth={8 * state.transmissionFraction} opacity={step >= 2 ? 1 : step >= 1 ? 0.65 : 0.35} markerEnd="url(#malus-arrow)" />}
      <text x="470" y="145" className="senior-physics-small" opacity={step >= 1 ? 1 : 0.35}>透射分量：E₀ 在透振轴方向的投影 E = E₀ cos θ</text><text x="500" y="205" className="senior-physics-small" opacity={step >= 2 ? 1 : 0.35}>I = I₀ cos² θ</text>
      <path d={`M 240 175 A 60 60 0 0 0 ${240 + 60 * Math.cos(angleDeg * Math.PI / 180)} ${175 - 60 * Math.sin(angleDeg * Math.PI / 180)}`} fill="none" stroke="#edc879" strokeWidth="2" />
      <text x="242" y="126" className="senior-physics-small">θ = {angleDeg.toFixed(0)}°</text>
      <text x="24" y="286" className="senior-physics-formula" opacity={step >= 2 ? 1 : 0.4}>I / I₀ = cos²θ = {(state.transmissionFraction * 100).toFixed(1)}%</text>
      <text x="24" y="314" className="senior-physics-caption">理想模型：无反射/吸收损耗；示意线宽不代表绝对电场尺度</text>
    </svg>
    <div className="senior-physics-readouts malus-law-readouts" data-testid="malus-law-readouts"><div><span>夹角 θ</span><strong>{state.angleDeg.toFixed(0)}°</strong></div><div><span>振幅投影 E/E₀</span><strong>{state.amplitudeFraction.toFixed(3)}</strong></div><div><span>透射率 I/I₀</span><strong>{(state.transmissionFraction * 100).toFixed(1)}%</strong></div><div><span>透射强度 I</span><strong>{transmitted.toFixed(1)}</strong></div></div>
    <p className="senior-physics-note">{stepDescription} 这里的 E=E₀cosθ 是入射电场振幅在检偏器透振轴方向上的投影（不是传播距离或随时间衰减）；光强与振幅平方成正比，所以 I/I₀=cos²θ。动画进度只控制上述讲解步骤，不代表光传播时间。适用范围：入射光已是理想线偏振光，检偏器为理想线性偏振片；不含有限消光比、反射、吸收、散射、双折射或相位延迟。未偏振光先过第一片理想偏振片时的平均减半不是本动画输入。</p>
  </div>;
}
