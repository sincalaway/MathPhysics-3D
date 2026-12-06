import { universalGravitationState } from '../lib/physics.universal-gravitation';
import type { AnimationProps } from './types';
const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));
const sci = (v: number) => v.toExponential(3);
const safeParam = (value: number | undefined, fallback: number, min: number, max: number) =>
  typeof value === 'number' && Number.isFinite(value) && value >= min && value <= max ? value : fallback;
export default function UniversalGravitationAnimation({ params, progress }: AnimationProps) {
  const m1 = safeParam(params.mass1Kg, 5, 1, 100);
  const m2 = safeParam(params.mass2Kg, 10, 1, 100);
  const r = safeParam(params.distanceM, 2, 0.1, 20);
  const state = universalGravitationState(m1, m2, r);
  const p = clamp(Number.isFinite(progress) ? progress : 0, 0, 1);
  const x1 = 150;
  const x2 = 530;
  const mid = (x1 + x2) / 2;
  const arrowLength = 45 + p * 35;
  const aria = `两个正点质量万有引力静态示意。质量一 ${m1} 千克，质量二 ${m2} 千克，距离 ${r} 米；引力 ${sci(state.forceN)} 牛顿。两物体受力等大反向，沿连线相互吸引。动画进度 ${Math.round(p * 100)}% 只改变讲解箭头的显现长度，不模拟时间、轨道、碰撞或真实运动，点质量和箭头长度不按真实尺寸或力大小缩放。`;
  return <div className="senior-physics-stage universal-gravitation-stage" role="region" tabIndex={0} aria-label="两点质量万有引力示意图，可横向滚动查看；聚焦后使用左右方向键" data-testid="universal-gravitation-stage" data-force-n={state.forceN.toExponential(6)} data-progress={p.toFixed(3)}>
    <svg className="senior-physics-svg universal-gravitation-svg" viewBox="0 0 680 315" role="img" aria-label={aria}>
      <defs><marker id="universal-gravity-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10Z" /></marker></defs>
      <text x="24" y="29" className="senior-physics-title">两个点质量 · 牛顿万有引力</text>
      <text x="24" y="50" className="universal-gravitation-subtitle">静态参数比较：沿连线相互吸引；示意尺寸与箭头长度非真实比例</text>
      <line x1={x1} y1="143" x2={x2} y2="143" className="universal-gravitation-line" />
      <circle cx={x1} cy="143" r="25" className="universal-gravitation-mass universal-gravitation-mass--one" /><circle cx={x2} cy="143" r="25" className="universal-gravitation-mass universal-gravitation-mass--two" />
      <text x={x1} y="148" textAnchor="middle" className="universal-gravitation-mass-label">m₁</text><text x={x2} y="148" textAnchor="middle" className="universal-gravitation-mass-label">m₂</text>
      <line x1={x1 + 31} y1="100" x2={x2 - 31} y2="100" className="universal-gravitation-distance" /><text x={mid} y="91" textAnchor="middle" className="universal-gravitation-label">r = {r} m</text>
      <line x1={x1 + 29} y1="205" x2={x1 + arrowLength} y2="205" className="universal-gravitation-force universal-gravitation-force--one" markerEnd="url(#universal-gravity-arrow)" /><line x1={x2 - 29} y1="205" x2={x2 - arrowLength} y2="205" className="universal-gravitation-force universal-gravitation-force--two" markerEnd="url(#universal-gravity-arrow)" />
      <text x="24" y="255" className="universal-gravitation-caption">F₁₂ = F₂₁ = Gm₁m₂/r² = {sci(state.forceN)} N</text>
      <text x="24" y="276" className="universal-gravitation-caption">G = 6.67430×10⁻¹¹ N·m²/kg²　两力等大、反向、沿连线</text>
      <text x="24" y="297" className="universal-gravitation-caption">进度 {Math.round(p * 100)}%：只改变示意箭头显现长度；不表示真实运动或力大小比例</text>
    </svg>
    <div className="senior-physics-readouts universal-gravitation-readouts"><div><span>引力大小</span><strong>{sci(state.forceN)} N</strong></div><div><span>质量乘积</span><strong>{sci(state.massProductKg2)} kg²</strong></div><div><span>距离平方因子</span><strong>{sci(state.inverseSquareFactor)} m⁻²</strong></div><div><span>受力关系</span><strong>等大反向 · 相互吸引</strong></div></div>
    <p className="senior-physics-note">本模型只比较两个正的点质量在给定距离下的静态引力及比例；进度只改变讲解箭头的显现长度，箭头不表示力大小比例或物体运动；不模拟时间、轨道、碰撞、扩展体内部结构或相对论效应。科学记数法保留微小正引力，避免显示为 0。</p>
  </div>;
}
