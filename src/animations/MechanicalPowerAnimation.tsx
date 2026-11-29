import { mechanicalPowerState } from '../lib/mechanicalPower';
import type { AnimationProps } from './types';

function format(value: number): string {
  return value.toLocaleString('en-US', { maximumFractionDigits: 2 });
}

const explanationSteps = [
  '先确认同一段过程：恒力矢量与直线位移矢量同向，时间间隔为正。',
  '用 W = Fs 计算这个力在该过程所做的功。',
  '把该力所做的功除以同一过程的时间间隔 Δt。',
  '得到该力在这段时间内的平均功率 P_avg；不是瞬时功率。',
];

export default function MechanicalPowerAnimation({ params, progress }: AnimationProps) {
  const force = params.force ?? 20;
  const displacement = params.displacement ?? 5;
  const duration = params.duration ?? 10;
  const fraction = Number.isFinite(progress) ? Math.max(0, Math.min(1, progress)) : 0;
  const stepIndex = Math.min(explanationSteps.length - 1, Math.floor(fraction * explanationSteps.length));
  const state = mechanicalPowerState(force, displacement, duration);
  const startX = 180;
  const endX = startX + (displacement / 10) * 370;
  const forceArrowLength = force > 0 ? 42 + (force / 50) * 54 : 0;
  const forceCaption = force > 0 ? `F = ${force.toFixed(0)} N，方向向右` : 'F = 0 N（零力无方向）';
  const displacementCaption = displacement > 0
    ? `s = ${displacement.toFixed(1)} m，方向向右`
    : 's = 0 m（位移方向未定义）';

  return (
    <div className="physics-model-stage mechanical-power-stage">
      <svg className="physics-visual mechanical-power-visual" viewBox="0 0 700 315" role="img"
        aria-label={`平均机械功率示意：同一过程中的恒力大小 ${force.toFixed(0)} 牛，直线位移大小 ${displacement.toFixed(1)} 米，时间间隔 ${duration.toFixed(0)} 秒；${forceCaption}；${displacementCaption}；该力做功 ${format(state.workJ)} 焦耳，区间平均功率 P_avg 为 ${format(state.averagePowerW)} 瓦；讲解进度表示公式讲解步骤，不代表物理时间；零力或零位移时功和平均功率为零；不表示净功率或瞬时功率`}>
        <defs>
          <marker id="power-force-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#73c8ff" />
          </marker>
          <marker id="power-displacement-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#70d8c0" />
          </marker>
        </defs>
        <text x="28" y="28" className="physics-svg-title">恒力做功的区间平均功率 · P_avg = Fs / Δt</text>
        <line x1="120" y1="211" x2="580" y2="211" className="lever-beam" />
        <rect data-testid="mechanical-power-object" x={startX - 28} y="177" width="56" height="34" rx="7" fill="#173c60" stroke="#73c8ff" strokeWidth="2" />
        <circle cx={startX - 15} cy="216" r="6" fill="#edc879" />
        <circle cx={startX + 15} cy="216" r="6" fill="#edc879" />
        {force > 0 && <line data-testid="mechanical-power-force-arrow" x1={startX + 29} y1="153" x2={startX + 29 + forceArrowLength} y2="153" stroke="#73c8ff" strokeWidth="3" markerEnd="url(#power-force-arrow)" />}
        <text x={startX + 34} y="137" className="physics-svg-label">{forceCaption}</text>
        {displacement > 0 && <line data-testid="mechanical-power-displacement-arrow" x1={startX + 28} y1="257" x2={endX} y2="257" stroke="#70d8c0" strokeWidth="3" markerEnd="url(#power-displacement-arrow)" />}
        <text x={(startX + endX) / 2} y="243" textAnchor="middle" className="physics-svg-label">{displacementCaption}</text>
        <text x="350" y="286" textAnchor="middle" className="physics-svg-caption">F、s、Δt 属于同一段过程；图示长度非比例尺，讲解进度不代表物理时间</text>
      </svg>
      <div className="physics-readouts mechanical-power-readouts" data-testid="mechanical-power-readout" aria-live="polite">
        <div><span>该力所做的功 W</span><strong>{format(state.workJ)} J</strong></div>
        <div><span>正时间间隔 Δt</span><strong>{duration.toFixed(0)} s</strong></div>
        <div><span>该力的区间平均功率 P_avg</span><strong>{format(state.averagePowerW)} W</strong></div>
      </div>
      <p className="physics-caption" data-testid="mechanical-power-step" role="status">讲解步骤 {stepIndex + 1}/4：{explanationSteps[stepIndex]}</p>
      <p className="physics-caption">仅讨论一个恒力矢量在该区间内恒定、且与直线位移矢量平行同向（夹角 0°）的情形；F、s、Δt 必须对应同一过程，Δt&gt;0。F=0 或 s=0 时作为控件边界另算 W=0 J、P_avg=0 W，但此时相应方向未定义，不属于非零同向条件。P_avg 是所选这个力的区间平均功率，不自动等于净功率或动能变化率。讲解进度不是物理时间；本演示不含变力、非同向力、负功、瞬时功率、P=Fv 或电功率。</p>
    </div>
  );
}
