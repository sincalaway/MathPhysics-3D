import { roughInclineWorkState } from '../lib/physics.rough-incline';
import type { AnimationProps } from './types';

const SVG_WIDTH = 720;
const SVG_HEIGHT = 430;
const GRAVITY_M_PER_S2 = 9.8;
const ramp = { left: 78, top: 92, maxLength: 400, maxDrop: 228 };

function fmt(value: number): string {
  return (Math.abs(value) < 0.005 ? 0 : value).toFixed(2);
}

function fmtForce(value: number): string {
  return value > 0 && value < 0.005 ? value.toExponential(2) : fmt(value);
}

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

export default function RoughInclineWorkAnimation({ params, progress }: AnimationProps) {
  const massKg = params.massKg ?? 2;
  const initialSpeed = params.initialSpeed ?? 3;
  const angleDeg = params.angleDeg ?? 30;
  const frictionCoefficient = params.frictionCoefficient ?? 0.8;
  const totalDistanceM = params.totalDistanceM ?? 6;
  const safeProgress = clamp(progress, 0, 1);
  const state = roughInclineWorkState(
    massKg,
    initialSpeed,
    angleDeg,
    frictionCoefficient,
    totalDistanceM,
    safeProgress,
  );

  const angleRadians = angleDeg * Math.PI / 180;
  const tangent = { x: Math.cos(angleRadians), y: Math.sin(angleRadians) };
  const normal = { x: Math.sin(angleRadians), y: -Math.cos(angleRadians) };
  const rampLength = Math.min(
    ramp.maxLength,
    angleDeg === 0 ? ramp.maxLength : ramp.maxDrop / Math.sin(angleRadians),
  );
  const rampStart = { x: ramp.left, y: ramp.top };
  const rampEnd = {
    x: rampStart.x + tangent.x * rampLength,
    y: rampStart.y + tangent.y * rampLength,
  };
  const pointAt = (distanceM: number) => ({
    x: rampStart.x + tangent.x * (distanceM / totalDistanceM) * rampLength,
    y: rampStart.y + tangent.y * (distanceM / totalDistanceM) * rampLength,
  });
  const actualPoint = pointAt(state.displacement);
  const requestedPoint = pointAt(state.requestedDisplacement);
  const stopPoint = state.stoppingDisplacement === null ? null : pointAt(state.stoppingDisplacement);
  const fullGravityForce = massKg * GRAVITY_M_PER_S2;
  const scaleForce = (force: number) => 18 + clamp(Math.abs(force) / 20, 0, 1) * 39;
  const gravityEnd = { x: actualPoint.x, y: actualPoint.y + scaleForce(fullGravityForce) };
  const gravityComponentEnd = {
    x: actualPoint.x + tangent.x * scaleForce(state.gravityForce),
    y: actualPoint.y + tangent.y * scaleForce(state.gravityForce),
  };
  const normalEnd = {
    x: actualPoint.x + normal.x * scaleForce(state.normalForce),
    y: actualPoint.y + normal.y * scaleForce(state.normalForce),
  };
  const frictionEnd = {
    x: actualPoint.x - tangent.x * scaleForce(state.frictionForce),
    y: actualPoint.y - tangent.y * scaleForce(state.frictionForce),
  };
  const frictionVisible = state.frictionForce > 0;
  const stopDescription = state.stoppingDisplacement === null
    ? '全程未停止'
    : `${state.stopped ? '已停止' : '首停位置'} ${fmt(state.stoppingDisplacement)} m`;
  const accessible = `粗糙斜面做功示意图。斜面角度 ${fmt(angleDeg)} 度，物体质量 ${fmt(massKg)} 千克。物体沿坡向下，请求位移 ${fmt(state.requestedDisplacement)} 米，实际位移 ${fmt(state.displacement)} 米。完整重力 mg ${fmt(fullGravityForce)} 牛顿，重力沿斜面分量 mg sinθ ${fmt(state.gravityForce)} 牛顿，支持力 ${fmt(state.normalForce)} 牛顿，${frictionVisible ? `动摩擦力 ${fmtForce(state.frictionForce)} 牛顿且方向向上坡` : '动摩擦力为零'}。重力做功 ${fmt(state.gravityWork)} 焦耳，摩擦做功 ${fmt(state.frictionWork)} 焦耳，净功 ${fmt(state.netWork)} 焦耳，动能 ${fmt(state.kineticEnergy)} 焦耳，速率 ${fmt(state.speed)} 米每秒；${stopDescription}。进度是位移比例而非时间。`;
  const baseOffset = 18;
  const baseNormal = { x: -normal.x, y: -normal.y };
  const basePath = `M ${rampStart.x + baseNormal.x * baseOffset} ${rampStart.y + baseNormal.y * baseOffset} L ${rampEnd.x + baseNormal.x * baseOffset} ${rampEnd.y + baseNormal.y * baseOffset} L ${rampEnd.x + baseNormal.x * (baseOffset + 16)} ${rampEnd.y + baseNormal.y * (baseOffset + 16)} L ${rampStart.x + baseNormal.x * (baseOffset + 16)} ${rampStart.y + baseNormal.y * (baseOffset + 16)} Z`;
  const labelX = (point: { x: number; y: number }) => clamp(point.x, 35, SVG_WIDTH - 190);
  const labelY = (point: { x: number; y: number }) => clamp(point.y, 18, 360);

  return (
    <div
      className="senior-physics-stage rough-incline-stage"
      role="region"
      tabIndex={0}
      aria-label="粗糙斜面做功动画，可横向滚动查看；聚焦后使用左右方向键"
      data-testid="rough-incline-work-stage"
      data-progress={safeProgress.toFixed(3)}
      data-requested-displacement-m={state.requestedDisplacement.toFixed(3)}
      data-displacement-m={state.displacement.toFixed(3)}
      data-gravity-work-j={state.gravityWork.toFixed(3)}
      data-friction-work-j={state.frictionWork.toFixed(3)}
      data-net-work-j={state.netWork.toFixed(3)}
      data-kinetic-energy-j={state.kineticEnergy.toFixed(3)}
      data-speed-ms={state.speed.toFixed(3)}
      data-stopped={String(state.stopped)}
      data-stop-m={state.stoppingDisplacement?.toFixed(3) ?? 'none'}
    >
      <svg className="senior-physics-svg rough-incline-svg" viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`} role="img" aria-label={accessible}>
        <defs>
          <marker id="rough-incline-arrow-gravity" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" /></marker>
          <marker id="rough-incline-arrow-normal" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" /></marker>
          <marker id="rough-incline-arrow-friction" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" /></marker>
          <marker id="rough-incline-arrow-component" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" /></marker>
        </defs>
        <text x="27" y="30" className="senior-physics-title">粗糙斜面 · 力与功</text>
        <text x="27" y="51" className="rough-incline-subtitle">{frictionVisible ? '滑动期间，动摩擦力与运动方向相反' : '动摩擦力为零，位移沿斜面向下'}</text>
        <path d={basePath} className="rough-incline-base" />
        <line x1={rampStart.x} y1={rampStart.y} x2={rampEnd.x} y2={rampEnd.y} className="rough-incline-surface" />
        <line x1={rampStart.x} y1={rampStart.y} x2={rampStart.x + 48} y2={rampStart.y} className="rough-incline-reference" />
        <path d={`M ${rampStart.x + 42} ${rampStart.y} A 42 42 0 0 1 ${rampStart.x + 42 * Math.cos(angleRadians)} ${rampStart.y + 42 * Math.sin(angleRadians)}`} className="rough-incline-angle" />
        <text x={rampStart.x + 31} y={rampStart.y - 11} className="rough-incline-label">θ = {fmt(angleDeg)}°</text>
        <text x={labelX(rampStart)} y={labelY({ x: rampStart.x, y: rampStart.y + 43 })} className="rough-incline-small">0 m</text>
        <text x={labelX(rampEnd)} y={labelY({ x: rampEnd.x, y: rampEnd.y + 43 })} textAnchor="end" className="rough-incline-small">{fmt(totalDistanceM)} m</text>
        <line x1={requestedPoint.x} y1={requestedPoint.y - 31} x2={requestedPoint.x} y2={requestedPoint.y + 26} className="rough-incline-requested" data-testid="rough-incline-requested-position" />
        {stopPoint && <line x1={stopPoint.x} y1={stopPoint.y - 47} x2={stopPoint.x} y2={stopPoint.y + 27} className="rough-incline-stop" data-testid="rough-incline-stop-position" />}
        <line x1={rampStart.x} y1={rampStart.y - 17} x2={actualPoint.x} y2={actualPoint.y - 17} className="rough-incline-displacement" />
        <text x={clamp((rampStart.x + actualPoint.x) / 2, 55, 420)} y={clamp((rampStart.y + actualPoint.y) / 2 - 25, 67, 355)} textAnchor="middle" className="rough-incline-small">实际 s = {fmt(state.displacement)} m</text>
        <g transform={`translate(${actualPoint.x} ${actualPoint.y}) rotate(${angleDeg}) translate(-14 -25)`} className="rough-incline-block" data-testid="rough-incline-object">
          <rect width="28" height="25" rx="3" />
        </g>
        <line x1={actualPoint.x} y1={actualPoint.y} x2={gravityEnd.x} y2={gravityEnd.y} className="rough-incline-force rough-incline-force--gravity" markerEnd="url(#rough-incline-arrow-gravity)" data-testid="rough-incline-gravity-force" />
        {state.gravityForce > 0 && <line x1={actualPoint.x} y1={actualPoint.y} x2={gravityComponentEnd.x} y2={gravityComponentEnd.y} className="rough-incline-force rough-incline-force--component" markerEnd="url(#rough-incline-arrow-component)" data-testid="rough-incline-gravity-component" />}
        <line x1={actualPoint.x} y1={actualPoint.y} x2={normalEnd.x} y2={normalEnd.y} className="rough-incline-force rough-incline-force--normal" markerEnd="url(#rough-incline-arrow-normal)" data-testid="rough-incline-normal-force" />
        {frictionVisible && <line x1={actualPoint.x} y1={actualPoint.y} x2={frictionEnd.x} y2={frictionEnd.y} className="rough-incline-force rough-incline-force--friction" markerEnd="url(#rough-incline-arrow-friction)" data-testid="rough-incline-friction-force" />}
        <text x={labelX(gravityEnd) + 8} y={labelY(gravityEnd) + 3} className="rough-incline-force-label rough-incline-force-label--gravity">完整重力 mg = {fmt(fullGravityForce)} N</text>
        <text x={labelX(gravityComponentEnd)} y={labelY(gravityComponentEnd) - 8} className="rough-incline-force-label rough-incline-force-label--component">沿斜面分量 mg sinθ = {fmt(state.gravityForce)} N</text>
        <text x={labelX(normalEnd) - 7} y={labelY(normalEnd) - 7} className="rough-incline-force-label rough-incline-force-label--normal">支持力 {fmt(state.normalForce)} N</text>
        {frictionVisible && <text x={labelX(frictionEnd) - 5} y={labelY(frictionEnd) + 16} className="rough-incline-force-label rough-incline-force-label--friction">摩擦力 {fmtForce(state.frictionForce)} N</text>}
        <g className="rough-incline-legend"><line x1="486" y1="83" x2="511" y2="83" className="rough-incline-legend-line rough-incline-force--gravity" /><text x="520" y="87">完整重力 mg（竖直向下）</text><line x1="486" y1="105" x2="511" y2="105" className="rough-incline-legend-line rough-incline-force--component" /><text x="520" y="109">沿斜面分量 mg sinθ</text><line x1="486" y1="127" x2="511" y2="127" className="rough-incline-legend-line rough-incline-force--friction" /><text x="520" y="131">动摩擦力（负功）</text><line x1="486" y1="149" x2="511" y2="149" className="rough-incline-legend-line rough-incline-force--normal" /><text x="520" y="153">支持力（垂直斜面）</text></g>
        <text x="27" y="377" className="rough-incline-caption">虚线：请求位移位置　|　橙色线：首次 K = 0 停止点　|　进度 = 请求位移 / 总位移</text>
        <text x="27" y="397" className="rough-incline-caption">停止后实际位置、速度和功不再继续向不可达区域累计。</text>
      </svg>
      <div className="senior-physics-readouts rough-incline-readouts" aria-live="off" data-testid="rough-incline-work-readouts">
        <div><span>请求位移</span><strong>{fmt(state.requestedDisplacement)} m</strong></div>
        <div><span>实际位移</span><strong>{fmt(state.displacement)} m</strong></div>
        <div><span>重力正功</span><strong className="rough-incline-positive">+{fmt(state.gravityWork)} J</strong></div>
        <div><span>摩擦负功</span><strong className="rough-incline-negative">{fmt(state.frictionWork)} J</strong></div>
        <div><span>净功 / 动能</span><strong>{fmt(state.netWork)} / {fmt(state.kineticEnergy)} J</strong></div>
        <div><span>速率 / 状态</span><strong>{fmt(state.speed)} m/s · {state.stopped ? `首停 ${fmt(state.displacement)} m` : '运动中'}</strong></div>
      </div>
      <p className="senior-physics-note">质量恒定，物体只沿斜面向下运动；支持力不做功。若净功使动能首次降为零，实际位移在首停位置截断；首停处的力箭头仅表示滑动时的极限，不模拟停后摩擦或重新启动。</p>
    </div>
  );
}
