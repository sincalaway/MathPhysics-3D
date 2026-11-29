import { refractionState } from '../lib/refraction';
import type { AnimationProps } from './types';

const fmt = (value: number, digits = 2) => value.toFixed(digits);

export default function RefractionAnimation({ params, progress }: AnimationProps) {
  const n1 = params.n1 ?? 1;
  const n2 = params.n2 ?? 1.333;
  const incidentAngle = params.incidentAngle ?? 45;
  const state = refractionState(n1, n2, incidentAngle);
  const step = Math.min(2, Math.floor(Math.max(0, Math.min(1, progress)) * 3));
  if (!state.valid) return <div className="physics-model-stage" role="status">无法计算：{state.reason}</div>;
  const refracted = state.refractedAngle ?? 90;
  const displayedRefracted = state.refractedAngle ?? 0;
  const intersectionY = 135;
  const incomingX = 310 - 115 * Math.sin(incidentAngle * Math.PI / 180);
  const incomingY = intersectionY - 115 * Math.cos(incidentAngle * Math.PI / 180);
  const outgoingX = 310 + 115 * Math.sin(refracted * Math.PI / 180);
  const outgoingY = intersectionY + 115 * Math.cos(refracted * Math.PI / 180);
  const stateText = state.totalInternalReflection ? '发生全反射；本批不模拟反射光' : `折射角 θ₂ = ${fmt(state.refractedAngle ?? 0)}°`;
  const stepText = [
    `第 1 步 / 3 · 角度相对法线：θ₁ = ${fmt(incidentAngle)}°`,
    `第 2 步 / 3 · 斯涅尔定律：${n1.toFixed(3)}·sinθ₁ = ${n2.toFixed(3)}·sinθ₂`,
    `第 3 步 / 3 · ${stateText}`,
  ][step];
  const aria = state.totalInternalReflection
    ? `光的折射示意：上方介质折射率 ${n1.toFixed(3)}，下方介质折射率 ${n2.toFixed(3)}；入射角相对法线 ${fmt(incidentAngle)} 度；发生全反射，本批不模拟反射光`
    : `光的折射示意：上方介质折射率 ${n1.toFixed(3)}，下方介质折射率 ${n2.toFixed(3)}；入射角相对法线 ${fmt(incidentAngle)} 度，折射角相对法线 ${fmt(state.refractedAngle ?? 0)} 度`;
  return <div className="physics-model-stage refraction-stage">
    <svg className="physics-visual refraction-visual" viewBox="0 0 620 270" role="img" aria-label={aria}>
      <defs><marker id="refraction-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" fill="#70d8c0" /></marker></defs>
      <rect x="0" y="0" width="620" height="135" className="refraction-medium refraction-medium--one" /><rect x="0" y="135" width="620" height="135" className="refraction-medium refraction-medium--two" />
      <line x1="55" y1="135" x2="565" y2="135" className="refraction-interface" /><line x1="310" y1="30" x2="310" y2="240" className="refraction-normal" />
      <line x1={incomingX} y1={incomingY} x2="310" y2={intersectionY} className="refraction-ray" markerEnd="url(#refraction-arrow)" />
      {!state.totalInternalReflection && <line x1="310" y1={intersectionY} x2={outgoingX} y2={outgoingY} className="refraction-ray refraction-ray--out" markerEnd="url(#refraction-arrow)" />}
      <path d={`M 310 82 A 53 53 0 0 0 ${310 - 53 * Math.sin(incidentAngle * Math.PI / 180)} ${135 - 53 * Math.cos(incidentAngle * Math.PI / 180)}`} className="refraction-angle" />
      {!state.totalInternalReflection && <path d={`M 310 188 A 53 53 0 0 1 ${310 + 53 * Math.sin(refracted * Math.PI / 180)} ${135 + 53 * Math.cos(refracted * Math.PI / 180)}`} className="refraction-angle refraction-angle--out" />}
      <text x="28" y="28" className="physics-svg-title">n₁ = {n1.toFixed(3)} · 入射介质</text><text x="28" y="258" className="physics-svg-title">n₂ = {n2.toFixed(3)} · 折射介质</text>
      <text x="320" y="53" className="refraction-label">法线</text><text x="82" y="112" className="refraction-label">入射方向 →</text><text x="328" y="124" className="refraction-label">θ₁ = {fmt(incidentAngle)}°</text>
      {!state.totalInternalReflection && <text x="338" y="205" className="refraction-label">θ₂ = {fmt(state.refractedAngle ?? 0)}°</text>}
      <text x="310" y="224" textAnchor="middle" className="refraction-equation">{stepText}</text>
    </svg>
    <div className="refraction-readouts" data-testid="refraction-readout"><div><span>入射角（相对法线）</span><strong>{incidentAngle === 0 ? '0°' : `≈${fmt(incidentAngle)}°`}</strong></div><div><span>折射角（相对法线）</span><strong>{state.totalInternalReflection ? '—' : displayedRefracted === 0 ? '0°' : displayedRefracted === 90 ? '90°' : `≈${fmt(displayedRefracted)}°`}</strong></div><div><span>斯涅尔条件</span><strong>{state.totalInternalReflection ? 'sinθ₂ > 1' : `${fmt(state.sine2, 4)} ≤ 1`}</strong></div></div>
    <p className="refraction-condition" data-testid="refraction-condition">{state.totalInternalReflection ? '发生全反射；本批不模拟反射光，不伪造折射角。' : `可折射：n₁sinθ₁=n₂sinθ₂；${state.criticalAngle === null ? '无临界角限制' : `临界角约 ${fmt(state.criticalAngle)}°`}`}</p>
    <p className="refraction-step" data-testid="refraction-step">{stepText}</p>
    <p className="physics-caption">角度始终从入射点处法线量起；播放进度表示讲解步骤，不表示真实时间。二维单平面模型不包含色散、透镜成像或反射强度。</p>
  </div>;
}
