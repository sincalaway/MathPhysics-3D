import { uniformCircularMotionState } from '../lib/physics';
import type { AnimationProps } from './types';

function format(value: number, digits = 2): string {
  const stable = Math.abs(value) < 0.0005 ? 0 : value;
  return stable.toFixed(digits);
}

export default function UniformCircularMotionAnimation({ params, progress }: AnimationProps) {
  const massKg = params.massKg ?? 2;
  const radiusM = params.radiusM ?? 4;
  const speedMPerS = params.speedMPerS ?? 6;
  const fraction = Math.max(0, Math.min(1, progress));
  const state = uniformCircularMotionState(massKg, radiusM, speedMPerS, fraction);
  const centerX = 220;
  const centerY = 157;
  const orbitRadius = 91;
  const pointX = centerX + orbitRadius * Math.cos(state.angleRadians);
  const pointY = centerY - orbitRadius * Math.sin(state.angleRadians);
  const velocityLength = speedMPerS === 0 ? 0 : 43;
  const velocityEndX = pointX + velocityLength * (state.velocityX / speedMPerS);
  const velocityEndY = pointY - velocityLength * (state.velocityY / speedMPerS);
  const accelerationLength = state.centripetalAcceleration === 0 ? 0 : 42;
  const accelerationEndX = pointX + accelerationLength * (centerX - pointX) / orbitRadius;
  const accelerationEndY = pointY + accelerationLength * (centerY - pointY) / orbitRadius;
  const angleDegrees = state.angleRadians * 180 / Math.PI;
  const periodText = state.period === null ? '未定义（静止）' : `${format(state.period)} 秒`;
  const ariaLabel = `匀速圆周运动，逆时针；当前位置角度 ${format(angleDegrees, 1)} 度，速率 ${format(speedMPerS, 1)} 米每秒，向心加速度 ${format(state.centripetalAcceleration)} 米每二次方秒，指向圆心；合径向力 ${format(state.centripetalForce)} 牛顿`;

  return (
    <div className="senior-physics-stage" role="region" aria-label="匀速圆周运动图，可横向滚动查看；聚焦后使用左右方向键" tabIndex={0}>
      <svg className="senior-physics-svg" viewBox="0 0 700 300" role="img" aria-label={ariaLabel}>
        <defs>
          <marker id="circular-velocity-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" fill="#70d8c0" /></marker>
          <marker id="circular-acceleration-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" fill="#edc879" /></marker>
        </defs>
        <text x="28" y="27" className="senior-physics-title">匀速圆周运动 · 逆时针方向</text>
        <line x1="93" y1={centerY} x2="347" y2={centerY} className="senior-physics-axis" />
        <line x1={centerX} y1="48" x2={centerX} y2="267" className="senior-physics-axis" />
        <text x="350" y={centerY + 4} className="senior-physics-small">+x</text>
        <text x={centerX + 6} y="49" className="senior-physics-small">+y</text>
        <circle cx={centerX} cy={centerY} r={orbitRadius} className="circular-orbit" />
        <path d={`M ${centerX + orbitRadius} ${centerY} A ${orbitRadius} ${orbitRadius} 0 0 0 ${centerX - 5} ${centerY - orbitRadius}`} className="circular-direction-arc" />
        <circle cx={centerX} cy={centerY} r="4" className="circular-center" />
        <line x1={centerX} y1={centerY} x2={pointX} y2={pointY} className="circular-radius" />
        <text x={(centerX + pointX) / 2 + 6} y={(centerY + pointY) / 2 - 5} className="senior-physics-small">r</text>
        <circle cx={pointX} cy={pointY} r="12" className="circular-object" />
        {speedMPerS > 0 && <>
          <line x1={pointX} y1={pointY} x2={velocityEndX} y2={velocityEndY} className="circular-velocity" markerEnd="url(#circular-velocity-arrow)" />
          <line x1={pointX} y1={pointY} x2={accelerationEndX} y2={accelerationEndY} className="circular-acceleration" markerEnd="url(#circular-acceleration-arrow)" />
          <text x={velocityEndX + 5} y={velocityEndY - 4} className="circular-vector-label">v（切线）</text>
          <text x={accelerationEndX + 5} y={accelerationEndY + 14} className="circular-vector-label">a_c（向心）</text>
        </>}
        {speedMPerS === 0 && <text x="383" y="110" className="senior-physics-caption">v=0：质点静止在圆周上的该点</text>}
        <text x="390" y="64" className="senior-physics-small">当前角位置 θ={format(angleDegrees, 1)}°</text>
        <text x="390" y="88" className="senior-physics-caption">v ⟂ a_c；|v| 恒定，方向持续改变</text>
        <text x="390" y="112" className="senior-physics-caption">a_c=v²/r=ω²r，方向指向圆心</text>
        <text x="390" y="136" className="senior-physics-caption">F_c=ma_c 是合径向力，不是额外力</text>
        <text x="390" y="169" className="senior-physics-small">演示时间：{format(state.time)} s</text>
        <text x="390" y="190" className="senior-physics-small">真实轨道半径 r={format(radiusM, 1)} m（图形已归一化）</text>
        <text x="390" y="245" className="senior-physics-caption">进度为一周相位；速度、加速度箭头只示方向</text>
      </svg>
      <div className="senior-physics-readouts" aria-live="polite">
        <div><span>向心加速度 a_c</span><strong>{format(state.centripetalAcceleration)} m/s²</strong></div>
        <div><span>合径向力 F_c</span><strong>{format(state.centripetalForce)} N</strong></div>
        <div><span>角速度 ω</span><strong>{format(state.angularSpeed)} rad/s</strong></div>
        <div><span>周期 T</span><strong>{state.period === null ? '—' : `${format(state.period)} s`}</strong></div>
      </div>
      <p className="senior-physics-note">匀速指速率不变，不表示速度矢量不变。F_c 是向心方向上的合外力分量；具体由拉力、摩擦力、支持力、重力等提供需另作受力分析。{state.period === null ? ` 当前静止状态下周期${periodText}。` : ' 图中圆轨道与箭头长度不按实际尺度表示。'}</p>
    </div>
  );
}
