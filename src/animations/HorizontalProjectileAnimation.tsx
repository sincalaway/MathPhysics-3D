import { horizontalProjectileState } from '../lib/physics';
import type { AnimationProps } from './types';

const WIDTH = 700;
const HEIGHT = 300;
const GROUND_Y = 248;
const ORIGIN_X = 72;
const PLOT_WIDTH = 520;
const PLOT_HEIGHT = 150;
const GRAVITY = 9.8;

function format(value: number, digits = 2): string {
  const stable = Math.abs(value) < 0.0005 ? 0 : value;
  return stable.toFixed(digits);
}

export default function HorizontalProjectileAnimation({ params, progress }: AnimationProps) {
  const initialHeight = params.initialHeight ?? 19.6;
  const horizontalSpeed = params.horizontalSpeed ?? 10;
  const initialState = horizontalProjectileState(initialHeight, horizontalSpeed, 0, GRAVITY);
  const currentTime = initialState.flightTime * Math.max(0, Math.min(1, progress));
  const state = horizontalProjectileState(initialHeight, horizontalSpeed, currentTime, GRAVITY);
  // x/y use the same pixels-per-metre scale; unused plot space is intentional so the
  // trajectory remains legible for both a zero range and a tall launch height.
  const scale = Math.min(PLOT_WIDTH / Math.max(state.range, 1), PLOT_HEIGHT / initialHeight);
  const initialY = GROUND_Y - initialHeight * scale;
  const pointX = ORIGIN_X + state.x * scale;
  const pointY = GROUND_Y - state.y * scale;
  const curve = Array.from({ length: 49 }, (_, index) => {
    const time = state.flightTime * index / 48;
    const point = horizontalProjectileState(initialHeight, horizontalSpeed, time, GRAVITY);
    return `${ORIGIN_X + point.x * scale},${GROUND_Y - point.y * scale}`;
  }).join(' ');
  const hasHorizontalComponent = horizontalSpeed > 0;
  const hasVerticalComponent = currentTime > 0;

  return (
    <div className="senior-physics-stage projectile-stage" role="region" aria-label="平抛运动图，可横向滚动查看；聚焦后使用左右方向键" tabIndex={0}>
      <svg className="senior-physics-svg" viewBox={`0 0 ${WIDTH} ${HEIGHT}`} role="img" aria-label={`平抛运动：初始高度 ${initialHeight.toFixed(1)} 米，水平初速度 ${horizontalSpeed.toFixed(1)} 米每秒；时刻 ${format(currentTime)} 秒，水平位移 ${format(state.x)} 米，高度 ${format(state.y)} 米，水平速度 ${format(horizontalSpeed)} 米每秒，竖直速度 ${format(state.verticalVelocity)} 米每秒；竖直向上为正，负速度表示向下；图形采用同一比例尺`}>
        <defs>
          <marker id="projectile-axis-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" fill="#91a6b7" /></marker>
          <marker id="projectile-velocity-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" fill="#70d8c0" /></marker>
          <marker id="projectile-vertical-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" fill="#edc879" /></marker>
        </defs>
        <text x="28" y="27" className="senior-physics-title">水平分运动 + 竖直分运动</text>
        <line x1={ORIGIN_X} y1={GROUND_Y} x2="640" y2={GROUND_Y} className="senior-physics-ground" />
        <line x1="52" y1={GROUND_Y} x2="52" y2="66" className="senior-physics-axis" markerEnd="url(#projectile-axis-arrow)" />
        <text x="34" y="62" className="senior-physics-small">+y</text>
        <text x="635" y="268" className="senior-physics-small">+x</text>
        <line x1={ORIGIN_X} y1={initialY} x2={ORIGIN_X} y2={GROUND_Y} className="senior-physics-height-guide" />
        <text x={ORIGIN_X + 8} y={initialY + 16} className="senior-physics-small">h₀</text>
        <polyline points={curve} className="projectile-trajectory" />
        {/* These are component guides from the launch point, not an extra path of motion. */}
        <line x1={ORIGIN_X} y1={initialY} x2={pointX} y2={initialY} className="senior-physics-guide senior-physics-guide--horizontal" />
        <line x1={pointX} y1={initialY} x2={pointX} y2={pointY} className="senior-physics-guide" />
        <line x1={pointX} y1={pointY} x2={pointX} y2={GROUND_Y} className="senior-physics-guide" />
        <circle cx={pointX} cy={pointY} r="7" className="projectile-object" />
        {hasHorizontalComponent
          ? <line x1={pointX + 9} y1={pointY - 10} x2={pointX + 42} y2={pointY - 10} className="projectile-velocity-x" markerEnd="url(#projectile-velocity-arrow)" />
          : <text x={pointX + 12} y={pointY - 14} className="senior-physics-small">vₓ=0：无水平速度</text>}
        {hasVerticalComponent && <line x1={pointX + 9} y1={pointY + 4} x2={pointX + 9} y2={pointY + 34} className="projectile-velocity-y" markerEnd="url(#projectile-vertical-arrow)" />}
        {!hasVerticalComponent && <text x={pointX + 12} y={pointY + 24} className="senior-physics-small">vᵧ=0：此刻无竖直速度</text>}
        <text x="96" y="285" className="senior-physics-caption">0 ≤ t ≤ T = {format(state.flightTime)} s · 落地射程 R = {format(state.range)} m</text>
        <text x="500" y="45" className="senior-physics-small">紫虚线：轨迹；青：vₓ；黄：vᵧ</text>
        <text x="500" y="61" className="senior-physics-small">同一比例尺：1 m ≈ {format(scale, 1)} 图形单位</text>
      </svg>
      <div className="senior-physics-readouts" aria-live="polite">
        <div><span>时间 t</span><strong>{format(currentTime)} s</strong></div>
        <div><span>水平位移 x=v₀t</span><strong>{format(state.x)} m</strong></div>
        <div><span>离地高度 y</span><strong>{format(state.y)} m</strong></div>
        <div><span>水平速度 vₓ</span><strong>{format(horizontalSpeed)} m/s</strong></div>
        <div><span>竖直速度 vᵧ（向上为正）</span><strong>{format(state.verticalVelocity)} m/s</strong></div>
      </div>
      <p className="senior-physics-note">紫色虚线是由公式生成的理想轨迹；灰色虚线包含从抛出点分解当前位移的辅助线和竖直投影，不是额外运动路径。坐标使用同一比例尺，但图形为示意；速度箭头只表示分量方向且不按数值缩放。vₓ=0 时不绘制向右箭头。</p>
    </div>
  );
}
