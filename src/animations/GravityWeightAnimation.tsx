import { juniorGravityWeightComparison } from '../lib/gravityWeight';
import type { AnimationProps } from './types';

const explanationSteps = [
  '先追踪同一个物体：地球和月球上的质量保持相同。',
  '用 F_g=mg 求重力大小；重力方向指向产生它的天体中心。',
  '地球表面取 g_E=9.80 m/s²，计算同一物体的重力。',
  '月球表面取 g_M=1.62 m/s²；质量不变，重力因当地 g 较小而变小。',
];

function boundedMass(value: number | undefined): number {
  return Number.isFinite(value) && value! >= 1 && value! <= 10 ? value! : 5;
}

function format(value: number): string {
  const stable = Math.abs(value) < 0.0005 ? 0 : value;
  return Number.isInteger(stable) ? String(stable) : stable.toFixed(2).replace(/\.?0+$/, '');
}

export default function GravityWeightAnimation({ params, progress }: AnimationProps) {
  const massKg = boundedMass(params.massKg);
  const fraction = Number.isFinite(progress) ? Math.max(0, Math.min(1, progress)) : 0;
  const stepIndex = Math.min(explanationSteps.length - 1, Math.floor(fraction * explanationSteps.length));
  const state = juniorGravityWeightComparison(massKg);
  const earthBarWidth = 150;
  const moonBarWidth = earthBarWidth * state.moonWeightN / state.earthWeightN;
  const accessibleLabel = `地球与月球表面重量比较。同一个物体的质量在两处均为 ${format(massKg)} 千克。地球表面重力加速度取 ${format(state.earthGravityMPerS2)} 米每二次方秒，重力大小 ${format(state.earthWeightN)} 牛；月球表面重力加速度取 ${format(state.moonGravityMPerS2)} 米每二次方秒，重力大小 ${format(state.moonWeightN)} 牛。重力箭头只表示朝向天体中心；条形以该物体在地球上的重力为 100% 比较。`;

  return (
    <>
      <div className="senior-physics-stage gravity-weight-stage" role="region" aria-label="质量与地球、月球重力对比示意图">
        <svg className="senior-physics-svg gravity-weight-svg" viewBox="0 0 720 348" role="img" aria-label={accessibleLabel} data-testid="gravity-weight-svg">
          <defs>
            <marker id="gravity-weight-arrow" viewBox="0 0 10 10" refX="5" refY="8" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M 0 0 L 10 0 L 5 10 z" fill="#edc879" />
            </marker>
          </defs>
          <text x="360" y="27" textAnchor="middle" className="senior-physics-title">同一个物体 · 质量不变 · 当地重力不同</text>
          <rect x="34" y="46" width="318" height="267" rx="12" fill="rgba(115,200,255,.035)" stroke="rgba(115,200,255,.25)" />
          <rect x="368" y="46" width="318" height="267" rx="12" fill="rgba(190,198,213,.035)" stroke="rgba(190,198,213,.22)" />

          <circle cx="82" cy="78" r="20" fill="#214d69" stroke="#73c8ff" strokeWidth="2" />
          <path d="M 70 72 C 75 66 78 70 80 72 L 77 77 L 72 79 Z M 85 80 L 91 77 L 94 82 L 89 88 L 84 86 Z" fill="#70d8c0" />
          <text x="112" y="76" className="senior-physics-title">地球表面附近</text>
          <text x="112" y="96" className="senior-physics-small">g_E = {format(state.earthGravityMPerS2)} m/s²</text>
          <rect x="149" y="119" width="88" height="48" rx="7" fill="#173c60" stroke="#73c8ff" strokeWidth="2" />
          <text x="193" y="149" textAnchor="middle" className="senior-physics-small">m = {format(massKg)} kg</text>
          <line x1="193" y1="168" x2="193" y2="196" stroke="#edc879" strokeWidth="3" markerEnd="url(#gravity-weight-arrow)" />
          <text x="193" y="218" textAnchor="middle" className="senior-physics-label">F_g = {format(state.earthWeightN)} N</text>
          <text x="193" y="246" textAnchor="middle" className="senior-physics-small">重力大小比较（地球 = 100%）</text>
          <rect x="95" y="259" width="196" height="12" rx="6" fill="rgba(190,213,239,.14)" />
          <rect data-testid="gravity-weight-earth-bar" x="95" y="259" width={earthBarWidth} height="12" rx="6" fill="#70d8c0" />
          <text x="193" y="294" textAnchor="middle" className="senior-physics-small">向下，指向地球中心</text>

          <circle cx="416" cy="78" r="20" fill="#515967" stroke="#c6cfdb" strokeWidth="2" />
          <circle cx="410" cy="72" r="3.3" fill="#828b99" />
          <circle cx="422" cy="82" r="4.2" fill="#828b99" />
          <circle cx="412" cy="88" r="2" fill="#828b99" />
          <text x="446" y="76" className="senior-physics-title">月球表面附近</text>
          <text x="446" y="96" className="senior-physics-small">g_M = {format(state.moonGravityMPerS2)} m/s²</text>
          <rect x="483" y="119" width="88" height="48" rx="7" fill="#173c60" stroke="#73c8ff" strokeWidth="2" />
          <text x="527" y="149" textAnchor="middle" className="senior-physics-small">m = {format(massKg)} kg</text>
          <line x1="527" y1="168" x2="527" y2="196" stroke="#edc879" strokeWidth="3" markerEnd="url(#gravity-weight-arrow)" />
          <text x="527" y="218" textAnchor="middle" className="senior-physics-label">F_g = {format(state.moonWeightN)} N</text>
          <text x="527" y="246" textAnchor="middle" className="senior-physics-small">重力大小比较（地球 = 100%）</text>
          <rect x="429" y="259" width="196" height="12" rx="6" fill="rgba(190,213,239,.14)" />
          <rect data-testid="gravity-weight-moon-bar" x="429" y="259" width={moonBarWidth} height="12" rx="6" fill="#73c8ff" />
          <text x="527" y="294" textAnchor="middle" className="senior-physics-small">向下，指向月球中心</text>

          <text x="360" y="334" textAnchor="middle" className="senior-physics-caption">箭头只示重力方向；条形按同一质量下的重力大小之比缩放，不代表运动或秤的读数</text>
        </svg>
        <div className="senior-physics-readouts physics-readouts gravity-weight-readouts" data-testid="gravity-weight-readout" aria-live="polite">
          <div><span>同一物体的质量 m</span><strong>{format(massKg)} kg（两处相同）</strong></div>
          <div><span>地球表面附近重力大小 F_g</span><strong>{format(state.earthWeightN)} N</strong></div>
          <div><span>月球表面附近重力大小 F_g</span><strong>{format(state.moonWeightN)} N</strong></div>
        </div>
        <p className="senior-physics-note" data-testid="gravity-weight-status" role="status">地球表面 g 略随地点变化；本演示使用代表值。这里计算重力大小，不模拟秤的表观读数。</p>
      </div>
      <p className="physics-caption" data-testid="gravity-weight-step" role="status">讲解步骤 {stepIndex + 1}/{explanationSteps.length}：{explanationSteps[stepIndex]}</p>
    </>
  );
}
