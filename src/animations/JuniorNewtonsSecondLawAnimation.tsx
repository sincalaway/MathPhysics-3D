import { juniorNewtonsSecondLawState } from '../lib/newtonsSecondLaw';
import type { AnimationProps } from './types';

const explanationSteps = [
  '在惯性参考系中选定一个物体，并把水平方向向右定义为 +x。',
  '分别统计向右与向左的水平外力，按符号求合力 F_net=F_R−F_L。',
  '用牛顿第二定律 a=F_net/m；加速度方向与合外力方向相同。',
  '合外力为零时 a=0；这不表示物体一定静止，也可能保持原有速度。',
];

function boundedParameter(value: number | undefined, min: number, max: number, fallback: number): number {
  return Number.isFinite(value) && value! >= min && value! <= max ? value! : fallback;
}

function format(value: number): string {
  const stable = Math.abs(value) < 0.0005 ? 0 : value;
  return Number.isInteger(stable) ? String(stable) : stable.toFixed(2).replace(/\.?0+$/, '');
}

function signed(value: number): string {
  return value > 0 ? `+${format(value)}` : format(value);
}

export default function JuniorNewtonsSecondLawAnimation({ params, progress }: AnimationProps) {
  const massKg = boundedParameter(params.massKg, 1, 10, 2);
  const forceRightN = boundedParameter(params.forceRightN, 0, 50, 20);
  const forceLeftN = boundedParameter(params.forceLeftN, 0, 50, 10);
  const fraction = Number.isFinite(progress) ? Math.max(0, Math.min(1, progress)) : 0;
  const stepIndex = Math.min(explanationSteps.length - 1, Math.floor(fraction * explanationSteps.length));
  const state = juniorNewtonsSecondLawState(massKg, forceRightN, forceLeftN);
  const leftLength = forceLeftN === 0 ? 0 : Math.min(60, Math.max(12, forceLeftN * 1.2));
  const rightLength = forceRightN === 0 ? 0 : Math.min(60, Math.max(12, forceRightN * 1.2));
  const accelerationLength = state.accelerationMPerS2 === 0
    ? 0
    : Math.min(50, Math.max(12, Math.abs(state.accelerationMPerS2) * 10));
  const netLabel = signed(state.netForceN);
  const accelerationLabel = signed(state.accelerationMPerS2);
  const directionLabel = state.accelerationDirection === 'right'
    ? '向右' : state.accelerationDirection === 'left' ? '向左' : '无水平加速度';
  const status = state.accelerationDirection === 'balanced'
    ? '合外力为零，因此水平加速度为零；物体不一定静止。'
    : `合力和加速度均${directionLabel}；本页只计算加速度，不模拟物体运动。`;
  const accessibleLabel = `牛顿第二定律一维水平示意：质量 ${format(massKg)} 千克，向右外力 ${format(forceRightN)} 牛，向左外力 ${format(forceLeftN)} 牛，合外力 ${netLabel} 牛，加速度 ${accelerationLabel} 米每二次方秒，方向${directionLabel}。图中不表示速度、位移或时间过程。`;

  return (
    <>
      <div className="senior-physics-stage newtons-second-law-stage" role="region" aria-label="牛顿第二定律合力与加速度示意图">
        <svg className="senior-physics-svg newtons-second-law-svg" viewBox="0 0 720 360" role="img" aria-label={accessibleLabel}>
          <defs>
            <marker id="junior-second-law-left-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#73c8ff" />
            </marker>
            <marker id="junior-second-law-right-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#70d8c0" />
            </marker>
            <marker id="junior-second-law-accel-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#edc879" />
            </marker>
          </defs>

          <text x="22" y="27" className="senior-physics-title">牛顿第二定律 · 合外力决定加速度</text>
          <text x="218" y="75" textAnchor="middle" className="senior-physics-small">向左外力 {format(forceLeftN)} N</text>
          <text x="502" y="75" textAnchor="middle" className="senior-physics-small">向右外力 {format(forceRightN)} N</text>
          {forceLeftN > 0 && <line data-testid="second-law-force-left" x1="360" y1="112" x2={360 - leftLength} y2="112" stroke="#73c8ff" strokeWidth="3" markerEnd="url(#junior-second-law-left-arrow)" />}
          {forceRightN > 0 && <line data-testid="second-law-force-right" x1="360" y1="112" x2={360 + rightLength} y2="112" stroke="#70d8c0" strokeWidth="3" markerEnd="url(#junior-second-law-right-arrow)" />}
          {forceLeftN === 0 && <text x="218" y="116" textAnchor="middle" className="senior-physics-small">无向左外力</text>}
          {forceRightN === 0 && <text x="502" y="116" textAnchor="middle" className="senior-physics-small">无向右外力</text>}

          <line x1="80" y1="262" x2="640" y2="262" className="senior-physics-track" />
          <rect x="317" y="177" width="86" height="72" rx="9" fill="#173c60" stroke="#73c8ff" strokeWidth="2" />
          <text x="360" y="207" textAnchor="middle" className="senior-physics-title">研究对象</text>
          <text x="360" y="233" textAnchor="middle" className="senior-physics-small">m = {format(massKg)} kg</text>
          <text x="100" y="157" className="senior-physics-small">F_net = {netLabel} N</text>
          <text x="100" y="192" className="senior-physics-small">a = {accelerationLabel} m/s²</text>
          {state.accelerationMPerS2 !== 0 && (
            <line
              data-testid="second-law-acceleration"
              x1="360"
              y1="188"
              x2={360 + Math.sign(state.accelerationMPerS2) * accelerationLength}
              y2="188"
              stroke="#edc879"
              strokeWidth="3"
              markerEnd="url(#junior-second-law-accel-arrow)"
            />
          )}
          <text x="360" y="301" textAnchor="middle" className="senior-physics-small">只表示力与加速度方向，不展示速度或位移</text>
          <text x="360" y="328" textAnchor="middle" className="senior-physics-small">箭头长度不能跨物理量比较</text>
        </svg>
        <div className="senior-physics-readouts newtons-second-law-readouts" data-testid="second-law-readout" aria-live="polite">
          <div><span>向右水平外力 F_R</span><strong>{format(forceRightN)} N</strong></div>
          <div><span>向左水平外力 F_L</span><strong>{format(forceLeftN)} N</strong></div>
          <div><span>水平合外力 F_net</span><strong>{netLabel} N</strong></div>
          <div><span>质量 m</span><strong>{format(massKg)} kg</strong></div>
          <div><span>加速度 a=F_net/m</span><strong>{accelerationLabel} m/s² · {directionLabel}</strong></div>
        </div>
        <p className="senior-physics-note" data-testid="second-law-status" role="status">{status}</p>
        <p className="senior-physics-note">一维水平、质量不变、惯性参考系；其他方向的合外力不在本图中展开。力箭头与加速度箭头只示方向，不按统一比例绘制。</p>
      </div>
      <p className="physics-caption" data-testid="second-law-step" role="status">讲解步骤 {stepIndex + 1}/{explanationSteps.length}：{explanationSteps[stepIndex]}</p>
    </>
  );
}
