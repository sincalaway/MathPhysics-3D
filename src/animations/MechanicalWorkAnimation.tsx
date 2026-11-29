import { accumulatedMechanicalWork } from '../lib/mechanicalWork';
import type { AnimationProps } from './types';

function format(value: number): string {
  return value.toLocaleString('en-US', { maximumFractionDigits: 2 });
}

export default function MechanicalWorkAnimation({ params, progress }: AnimationProps) {
  const force = params.force ?? 20;
  const displacement = params.displacement ?? 5;
  const fraction = Number.isFinite(progress) ? Math.max(0, Math.min(1, progress)) : 0;
  const state = accumulatedMechanicalWork(force, displacement, fraction);
  const current = state.displacementM;
  const work = state.workJ;
  const startX = 90;
  const endX = 560;
  const objectX = displacement === 0 ? startX : startX + (endX - startX) * fraction;
  const arrowLength = force === 0 ? 0 : 38 + force * 1.1;

  return (
    <div className="physics-model-stage mechanical-work-stage">
      <svg className="physics-visual mechanical-work-visual" viewBox="0 0 700 315" role="img"
        aria-label={`该同向恒力做功示意：恒力 ${force.toFixed(0)} 牛，目标位移 ${displacement.toFixed(1)} 米，当前位置 ${current.toFixed(2)} 米，该力从起点累积做功 ${format(work)} 焦耳；进度是位移百分比，不表示时间、速度或动力学规律，该力的功不一定等于净功或动能变化`}>
        <defs>
          <marker id="work-force-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#73c8ff" />
          </marker>
        </defs>
        <text x="28" y="28" className="physics-svg-title">恒力与直线位移同向 · W = Fs</text>
        <line x1={startX} y1="210" x2={endX} y2="210" className="lever-beam" />
        <line x1={startX} y1="230" x2={endX} y2="230" stroke="rgba(210,225,240,.32)" strokeDasharray="4 6" />
        <rect data-testid="mechanical-work-object" x={objectX - 28} y="177" width="56" height="33" rx="7" fill="#173c60" stroke="#73c8ff" strokeWidth="2" />
        <circle cx={objectX - 15} cy="216" r="6" fill="#edc879" /><circle cx={objectX + 15} cy="216" r="6" fill="#edc879" />
        {force > 0 && <line x1={objectX + 30} y1="160" x2={objectX + 30 + arrowLength} y2="160" stroke="#73c8ff" strokeWidth="3" markerEnd="url(#work-force-arrow)" />}
        <text x={objectX + 34} y="145" className="physics-svg-label">F = {force.toFixed(0)} N {force > 0 ? '→' : '（零力无方向）'}</text>
        <text x={startX} y="258" textAnchor="middle" className="physics-svg-small">起点</text>
        {displacement === 0
          ? <text x="160" y="258" className="physics-svg-small">目标位移 s = 0.0 m（起终点重合）</text>
          : <text x={endX} y="258" textAnchor="middle" className="physics-svg-small">终点 s = {displacement.toFixed(1)} m</text>}
        <text x="350" y="286" textAnchor="middle" className="physics-svg-caption">进度是位移百分比；只显示该力从起点累积做功，不表示时间、速度或动力学规律</text>
      </svg>
      <div className="physics-readouts mechanical-work-readouts" data-testid="mechanical-work-readout" aria-live="polite">
        <div><span>当前位置 s</span><strong>{current.toFixed(2)} m</strong></div>
        <div><span>该力从起点累积做功 W</span><strong>{format(work)} J</strong></div>
        <div><span>关系式</span><strong>W = Fs = {force.toFixed(0)} × {current.toFixed(2)}</strong></div>
      </div>
      <p className="physics-caption">本动画只描述该恒力的功，限定 F≥0 与直线位移 s≥0；当力与位移均非零时二者同向，零力不指定方向。该力的功不一定等于净功或动能变化。1 N·m = 1 J，但这里的 N·m 是功的单位，不是力矩。F=0 或 s=0 时 W=0 J；非平行力、变力、功率与净功不在本演示范围内。图示位置按目标位移归一化，并非统一比例尺。</p>
    </div>
  );
}
