import { BREWSTER_ANGLE_MATCH_TOLERANCE_DEG, calculateBrewsterAngleState } from '../lib/brewsterAngle';
import type { AnimationProps } from './types';

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));

function parameter(params: AnimationProps['params'], key: string, fallback: number): number {
  const value = params[key];
  return Number.isFinite(value) ? value : fallback;
}

export default function BrewsterAngleAnimation({ params, progress }: AnimationProps) {
  const incidentIndex = 1;
  const transmittedIndex = clamp(parameter(params, 'refractiveIndexN2', 1.52), 1.1, 2);
  const incidenceAngleDeg = clamp(parameter(params, 'incidenceAngleDeg', 56.659), 0, 80);
  const state = calculateBrewsterAngleState({ incidentIndex, transmittedIndex, incidenceAngleDeg });
  const normalizedProgress = clamp(Number.isFinite(progress) ? progress : 0, 0, 1);
  const step = Math.min(3, Math.floor(normalizedProgress * 4));
  const incidenceRadians = state.incidenceAngleDeg * Math.PI / 180;
  const refractionRadians = (state.refractedAngleDeg ?? 0) * Math.PI / 180;
  const centerX = 380;
  const centerY = 184;
  const rayLength = 190;
  const incidentEndX = centerX - rayLength * Math.sin(incidenceRadians);
  const incidentEndY = centerY - rayLength * Math.cos(incidenceRadians);
  const reflectedEndX = centerX + rayLength * Math.sin(incidenceRadians);
  const reflectedEndY = centerY - rayLength * Math.cos(incidenceRadians);
  const refractedEndX = centerX + rayLength * Math.sin(refractionRadians);
  const refractedEndY = centerY + rayLength * Math.cos(refractionRadians);
  const arcRadius = 43;
  const incidentArc = `M ${centerX} ${centerY - arcRadius} A ${arcRadius} ${arcRadius} 0 0 0 ${centerX - arcRadius * Math.sin(incidenceRadians)} ${centerY - arcRadius * Math.cos(incidenceRadians)}`;
  const reflectedArc = `M ${centerX} ${centerY - arcRadius} A ${arcRadius} ${arcRadius} 0 0 1 ${centerX + arcRadius * Math.sin(incidenceRadians)} ${centerY - arcRadius * Math.cos(incidenceRadians)}`;
  const refractedArc = `M ${centerX} ${centerY + arcRadius} A ${arcRadius} ${arcRadius} 0 0 1 ${centerX + arcRadius * Math.sin(refractionRadians)} ${centerY + arcRadius * Math.cos(refractionRadians)}`;
  const stepDescription = step === 0
    ? '第 1 步：入射角、反射角与折射角都从界面法线量起。'
    : step === 1
      ? '第 2 步：反射定律给出 θᵣ=θᵢ。'
      : step === 2
        ? '第 3 步：折射方向由 n₁sinθᵢ=n₂sinθₜ 决定。'
        : '第 4 步：比较入射角与 θB=arctan(n₂/n₁)。';
  const angleDifference = Math.abs(state.offsetFromBrewsterDeg);
  const tolerance = BREWSTER_ANGLE_MATCH_TOLERANCE_DEG;
  const accessibleName = `布儒斯特角与反射偏振光路图；入射角 ${state.incidenceAngleDeg.toFixed(3)} 度，反射角 ${state.reflectedAngleDeg.toFixed(3)} 度，折射角 ${state.refractedAngleDeg === null ? '全反射' : `${state.refractedAngleDeg.toFixed(3)} 度`}，布儒斯特角 ${state.brewsterAngleDeg.toFixed(3)} 度，角差 ${angleDifference.toFixed(6)} 度；${state.isWithinBrewsterTolerance ? '角度分辨率内接近 Brewster 条件，精确布儒斯特角处的偏振结论需以非偏振入射为前提' : '未进入 Brewster 角度分辨率阈值'}；第 ${step + 1} 步讲解，共四步，进度不表示物理时间。`;
  const status = !state.hasInterfaceContrast
    ? '两侧折射率相同；当前模型不将其作为布儒斯特反射偏振演示。'
    : state.totalInternalReflection
      ? '当前参数发生全反射；本专题不模拟全反射光场。'
      : state.isWithinBrewsterTolerance
        ? `|θᵢ−θB|=${angleDifference.toFixed(6)}°，在 ±${tolerance.toFixed(4)}° 的显示阈值内接近布儒斯特角（此阈值来自滑块分辨率，不是物理容差）。理想非吸收界面、非偏振入射时，只有在精确 θᵢ=θB 处，反射光才为完全线偏振，折射光通常为部分偏振；精确条件下 θᵢ+θₜ=90°。`
        : `|θᵢ−θB|=${angleDifference.toFixed(6)}°，未进入 ±${tolerance.toFixed(4)}° 的角度显示阈值；本模型不计算此时的偏振状态、反射率或偏振度。`;

  return <div className="senior-physics-stage brewster-angle-stage" data-testid="brewster-angle-stage" data-incidence-angle-deg={state.incidenceAngleDeg.toFixed(3)} data-brewster-angle-deg={state.brewsterAngleDeg.toFixed(3)} data-angle-difference-deg={state.offsetFromBrewsterDeg.toFixed(6)} data-refraction-angle-deg={state.refractedAngleDeg === null ? 'unavailable' : state.refractedAngleDeg.toFixed(3)} data-brewster-near={String(state.isWithinBrewsterTolerance)} data-rays-approximately-perpendicular={String(state.raysApproximatelyPerpendicular)} data-step={step} role="region" tabIndex={0} aria-label="布儒斯特角与偏振交互示意图；聚焦后可用左右方向键横向查看">
    <svg className="senior-physics-svg brewster-angle-svg" viewBox="0 0 760 350" role="img" aria-label={accessibleName}>
      <title>{accessibleName}</title>
      <defs><marker id="brewster-ray-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#70d8c0" /></marker><marker id="brewster-reflected-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#edc879" /></marker></defs>
      <text x="24" y="26" className="senior-physics-title">布儒斯特角：反射光的偏振条件</text>
      <text x="24" y="48" className="senior-physics-small">{stepDescription} 进度只控制讲解步骤，不表示光传播时间</text>
      <rect x="38" y="63" width="684" height="109" rx="8" fill="#17303b" opacity="0.42" />
      <rect x="38" y="196" width="684" height="108" rx="8" fill="#172a36" opacity="0.62" />
      <line x1="38" y1={centerY} x2="722" y2={centerY} stroke="#edc879" strokeWidth="4" />
      <line x1={centerX} y1="60" x2={centerX} y2="306" stroke="#8aa3ad" strokeWidth="1.5" strokeDasharray="6 6" />
      <text x="52" y="84" className="senior-physics-small">入射侧与反射侧：n₁ = 1.00</text>
      <text x="52" y="291" className="senior-physics-small">另一侧介质：n₂ = {state.transmittedIndex.toFixed(2)}</text>
      <text x="616" y="174" className="senior-physics-small">平面界面</text>
      <text x="388" y="80" className="senior-physics-small">法线</text>
      <line data-testid="brewster-incident-ray" x1={incidentEndX} y1={incidentEndY} x2={centerX} y2={centerY} stroke="#70d8c0" strokeWidth="5" markerEnd="url(#brewster-ray-arrow)" opacity={step >= 0 ? 0.92 : 0.25} />
      {state.hasInterfaceContrast && <line data-testid="brewster-reflected-ray" x1={centerX} y1={centerY} x2={reflectedEndX} y2={reflectedEndY} stroke={state.isWithinBrewsterTolerance ? '#edc879' : '#70d8c0'} strokeWidth={state.isWithinBrewsterTolerance ? 5 : 4} markerEnd={state.isWithinBrewsterTolerance ? 'url(#brewster-reflected-arrow)' : 'url(#brewster-ray-arrow)'} opacity={step >= 1 ? 0.96 : 0.44} />}
      {state.refractedAngleDeg !== null && <line data-testid="brewster-refracted-ray" x1={centerX} y1={centerY} x2={refractedEndX} y2={refractedEndY} stroke="#70d8c0" strokeWidth="5" markerEnd="url(#brewster-ray-arrow)" opacity={step >= 2 ? 0.92 : 0.38} />}
      <path d={incidentArc} fill="none" stroke="#edc879" strokeWidth="2" opacity={step >= 0 ? 1 : 0.2} />
      <path d={reflectedArc} fill="none" stroke="#edc879" strokeWidth="2" opacity={step >= 1 ? 1 : 0.2} />
      {state.refractedAngleDeg !== null && <path d={refractedArc} fill="none" stroke="#edc879" strokeWidth="2" opacity={step >= 2 ? 1 : 0.2} />}
      <text x="306" y="130" className="senior-physics-small">θᵢ = {state.incidenceAngleDeg.toFixed(3)}°</text>
      <text x="405" y="128" className="senior-physics-small">θᵣ = {state.reflectedAngleDeg.toFixed(3)}°</text>
      {state.refractedAngleDeg !== null && <text x="405" y="242" className="senior-physics-small">θₜ = {state.refractedAngleDeg.toFixed(3)}°</text>}
      {state.isWithinBrewsterTolerance && <text x="486" y="112" className="senior-physics-small" fill="#edc879">接近布儒斯特角</text>}
      <text x="24" y="326" className="senior-physics-formula" opacity={step >= 3 ? 1 : 0.55}>tan θB = n₂ / n₁　·　θᵢ + θₜ = 90°（精确 Brewster 条件）</text>
      <text x="24" y="345" className="senior-physics-caption">所有角度从法线量起；线条仅表示方向，不表示光强或电场振幅</text>
    </svg>
    <div className="senior-physics-readouts brewster-angle-readouts" data-testid="brewster-angle-readouts"><div><span>入射角 θᵢ</span><strong>{state.incidenceAngleDeg.toFixed(3)}°</strong></div><div><span>布儒斯特角 θB</span><strong>{state.brewsterAngleDeg.toFixed(3)}°</strong></div><div><span>反射角 θᵣ</span><strong>{state.reflectedAngleDeg.toFixed(3)}°</strong></div><div><span>折射角 θₜ</span><strong>{state.refractedAngleDeg === null ? '全反射' : `${state.refractedAngleDeg.toFixed(3)}°`}</strong></div></div>
    <p className="senior-physics-note" data-testid="brewster-angle-status">{status} 布儒斯特角由 tan θB=n₂/n₁ 得出；反射角等于入射角，折射角按斯涅尔定律计算。偏振结论假设入射光为非偏振光。这里只展示平面界面几何与布儒斯特条件，不计算 Fresnel（菲涅耳）振幅系数、反射率或偏振度。</p>
  </div>;
}
