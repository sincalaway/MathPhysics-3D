import { impulseMomentumState } from '../lib/impulseMomentum';
import type { AnimationProps } from './types';

function format(value: number, digits = 2): string {
  const stable = Math.abs(value) < 0.5 * 10 ** -digits ? 0 : value;
  return stable.toFixed(digits);
}

function signed(value: number, digits = 2): string {
  const stable = Math.abs(value) < 0.5 * 10 ** -digits ? 0 : value;
  return stable > 0 ? `+${stable.toFixed(digits)}` : stable.toFixed(digits);
}

export default function ImpulseMomentumAnimation({ params, progress }: AnimationProps) {
  const massKg = params.massKg ?? 2;
  const velocityBeforeMPerS = params.velocityBefore ?? -3;
  const averageNetForceN = params.averageNetForce ?? 10;
  const durationS = params.duration ?? 0.8;
  const fraction = Math.max(0, Math.min(1, progress));
  const state = impulseMomentumState(massKg, velocityBeforeMPerS, averageNetForceN, durationS);
  const step = fraction < 1 / 3 ? 1 : fraction < 2 / 3 ? 2 : 3;
  const phase = step === 1
    ? '步骤 1/3 · 先确定带符号的初动量'
    : step === 2
      ? '步骤 2/3 · 平均合力—时间矩形的带符号面积'
      : '步骤 3/3 · 用冲量更新动量并求末速度';
  const momentumScale = Math.max(1, Math.abs(state.momentumBeforeKgMPerS), Math.abs(state.momentumAfterKgMPerS));
  const momentumX = (momentum: number) => 360 + (momentum / momentumScale) * 230;
  const beforeX = momentumX(state.momentumBeforeKgMPerS);
  const afterX = momentumX(state.momentumAfterKgMPerS);
  const chartStartX = 145;
  const chartWidth = durationS * 112.5;
  const forceZeroY = 276;
  const forceY = forceZeroY - averageNetForceN * 2.2;
  const rectangleY = Math.min(forceZeroY, forceY);
  const rectangleHeight = Math.abs(forceZeroY - forceY);
  const averageForceDescription = durationS === 0
    ? '零时长区间平均合外力不定义'
    : `平均合外力 ${signed(averageNetForceN, 1)} 牛`;
  const ariaLabel = `一维冲量与动量变化，${phase}；取向右为正；质量 ${format(massKg, 1)} 千克，初速度 ${signed(velocityBeforeMPerS)} 米每秒；${averageForceDescription}，作用时间 ${format(durationS, 1)} 秒；冲量 ${signed(state.impulseNs)} 牛秒，初动量 ${signed(state.momentumBeforeKgMPerS)}、动量变化 ${signed(state.momentumChangeKgMPerS)}、末动量 ${signed(state.momentumAfterKgMPerS)} 千克米每秒，末速度 ${signed(state.velocityAfterMPerS)} 米每秒；力时间图只用平均合外力矩形表示带符号冲量，不表示瞬时力必为恒定。`;

  return (
    <div className="senior-physics-stage impulse-momentum-stage" role="region" aria-label="一维冲量与动量变化示意图，可横向滚动查看；聚焦后使用左右方向键" tabIndex={0}>
      <svg className="senior-physics-svg impulse-momentum-svg" viewBox="0 0 720 345" role="img" aria-label={ariaLabel}>
        <defs>
          <marker id="impulse-arrow-before" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" fill="#70d8c0" /></marker>
          <marker id="impulse-arrow-after" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" fill="#edc879" /></marker>
          <marker id="impulse-time-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" fill="#91a6b7" /></marker>
        </defs>
        <text x="24" y="25" className="senior-physics-title">一维冲量与动量变化 · 取 +x 向右</text>
        <text x="24" y="45" className="senior-physics-caption">{phase}</text>

        <rect x="20" y="57" width="680" height="122" rx="8" className={`impulse-momentum-panel${step === 1 || step === 3 ? ' impulse-momentum-panel--active' : ''}`} />
        <text x="36" y="77" className="senior-physics-title">同一物体的动量状态（示意刻度随数值缩放）</text>
        <line x1="108" y1="124" x2="628" y2="124" className="senior-physics-axis" markerEnd="url(#impulse-time-arrow)" />
        <line x1="360" y1="91" x2="360" y2="158" className="senior-physics-origin" />
        <text x="39" y="111" className="senior-physics-small">初动量 pᵢ</text>
        <text x="39" y="146" className="senior-physics-small">末动量 p_f</text>
        {state.momentumBeforeKgMPerS !== 0
          ? <line x1="360" y1="108" x2={beforeX} y2="108" className="impulse-vector-before" markerEnd="url(#impulse-arrow-before)" />
          : <circle cx="360" cy="108" r="4" className="impulse-zero-point" />}
        {state.momentumAfterKgMPerS !== 0
          ? <line x1="360" y1="143" x2={afterX} y2="143" className="impulse-vector-after" markerEnd="url(#impulse-arrow-after)" />
          : <circle cx="360" cy="143" r="4" className="impulse-zero-point" />}
        <text x="635" y="128" className="senior-physics-small">+x</text>
        <text x="360" y="169" textAnchor="middle" className="impulse-equation-text">
          {step === 1 ? 'pᵢ = mvᵢ' : step === 2 ? 'J = F_avg Δt = Δp' : 'p_f = pᵢ + J = mv_f'}
        </text>

        <rect x="20" y="184" width="680" height="153" rx="8" className={`impulse-momentum-panel${step === 2 ? ' impulse-momentum-panel--active' : ''}`} />
        <text x="36" y="204" className="senior-physics-title">平均合力—时间图：矩形的带符号面积为冲量 J</text>
        <line x1="112" y1="220" x2="112" y2="321" className="senior-physics-axis" />
        <line x1="112" y1={forceZeroY} x2="636" y2={forceZeroY} className="senior-physics-axis" markerEnd="url(#impulse-time-arrow)" />
        <text x="72" y="229" className="senior-physics-small">+F</text>
        <text x="88" y={forceZeroY + 4} className="senior-physics-small">0</text>
        <text x="72" y="320" className="senior-physics-small">−F</text>
        <text x="92" y="218" className="senior-physics-small">F(N)</text>
        <text x="642" y={forceZeroY + 4} className="senior-physics-small">t(s)</text>
        {averageNetForceN !== 0 && durationS > 0 && <>
          <rect x={chartStartX} y={rectangleY} width={chartWidth} height={rectangleHeight} className={averageNetForceN > 0 ? 'impulse-force-positive' : 'impulse-force-negative'} />
          <line x1={chartStartX} y1={forceY} x2={chartStartX + chartWidth} y2={forceY} className={averageNetForceN > 0 ? 'impulse-force-line--positive' : 'impulse-force-line--negative'} />
        </>}
        {durationS === 0 && <line x1={chartStartX} y1="225" x2={chartStartX} y2="319" className="impulse-zero-duration" />}
        {averageNetForceN === 0 && durationS > 0 && <line x1={chartStartX} y1={forceZeroY} x2={chartStartX + chartWidth} y2={forceZeroY} className="impulse-force-zero" />}
        <text x={chartStartX} y="306" textAnchor="middle" className="senior-physics-small">0</text>
        <text x={durationS > 0 ? chartStartX + chartWidth : chartStartX} y="306" textAnchor="middle" className="senior-physics-small">Δt={format(durationS, 1)} s</text>
        <text x="390" y="326" textAnchor="middle" className="senior-physics-caption">{durationS === 0 ? 'Δt=0 · 区间平均合外力不定义 · J=0 N·s' : `F_avg=${signed(averageNetForceN, 1)} N · J=${signed(state.impulseNs)} N·s；轴下方为负冲量`}</text>
      </svg>
      <div className="senior-physics-readouts impulse-readouts" aria-live="polite" data-testid="impulse-momentum-readout">
        <div><span>冲量 J</span><strong>{signed(state.impulseNs)} N·s</strong></div>
        <div><span>初动量 pᵢ</span><strong>{signed(state.momentumBeforeKgMPerS)} kg·m/s</strong></div>
        <div><span>动量变化 Δp</span><strong>{signed(state.momentumChangeKgMPerS)} kg·m/s</strong></div>
        <div><span>末动量 p_f</span><strong>{signed(state.momentumAfterKgMPerS)} kg·m/s</strong></div>
        <div><span>末速度 v_f</span><strong>{signed(state.velocityAfterMPerS)} m/s</strong></div>
      </div>
      <p className="senior-physics-note">本图把正时长区间的平均合外力画成矩形，其带符号面积表示冲量；不表示真实瞬时合力必然恒定。取向右为正，力和冲量可为负。零作用时间时区间平均合外力不定义，图上不显示其数值；只显示 J=0、动量不变，不能由 Δp/Δt 反推平均力。质量恒定且 m&gt;0。进度只切换讲解步骤，不表示物理时间，也不模拟碰撞接触过程或一般时变力曲线。</p>
    </div>
  );
}
