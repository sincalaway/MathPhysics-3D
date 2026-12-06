import { simplePendulumState } from '../lib/simplePendulum';
import type { AnimationProps } from './types';

const format = (value: number, digits = 3) => (Math.abs(value) < 0.5 * 10 ** -digits ? 0 : value).toFixed(digits);
const clamp = (value: number) => Number.isFinite(value) ? Math.max(0, Math.min(1, value)) : 0;
const bounded = (value: number | undefined, fallback: number, min: number, max: number) => value !== undefined && Number.isFinite(value) ? Math.max(min, Math.min(max, value)) : fallback;

export default function SimplePendulumAnimation({ params, progress }: AnimationProps) {
  const lengthM = bounded(params.lengthM, 1, 0.5, 2);
  const gravity = bounded(params.gravityMPerS2, 9.8, 1, 20);
  const amplitudeDeg = bounded(params.amplitudeDeg, 10, 0, 15);
  const amplitudeRad = amplitudeDeg * Math.PI / 180;
  const phaseProgress = clamp(progress);
  const state = simplePendulumState(lengthM, gravity, amplitudeRad, phaseProgress);
  const pivotX = 350;
  const pivotY = 62;
  const scale = Math.min(185 / lengthM, 170);
  const bobX = pivotX + state.xM * scale;
  const bobY = pivotY + state.yM * scale;
  const nearestQuarter = Math.round(phaseProgress * 4);
  const isKeyPhase = Math.abs(phaseProgress - nearestQuarter / 4) <= 0.005;
  const exactKeyPhase = phaseProgress === nearestQuarter / 4;
  const keyLabel = nearestQuarter === 0 ? '最大正角，静止释放' : nearestQuarter === 1 ? '最低点，向左' : nearestQuarter === 2 ? '最大负角，静止' : nearestQuarter === 3 ? '最低点，向右' : '最大正角，静止（与起始相位相同）';
  const nearLabel = nearestQuarter % 4 === 0 ? '接近最大正角' : nearestQuarter === 2 ? '接近最大负角' : '接近最低点';
  const phaseLabel = amplitudeDeg === 0 ? '零振幅，静止于平衡位置' : !isKeyPhase ? '周期中的相位' : exactKeyPhase ? keyLabel : nearLabel;
  const aria = `理想小角度单摆，进度 ${Math.round(phaseProgress * 100)}%，角度 ${format(state.angleRad * 180 / Math.PI, 2)} 度，摆长 ${format(lengthM)} 米，模型时间 ${format(state.timeS)} 秒，周期 ${format(state.periodS)} 秒`;
  return <div className="senior-animation-stage simple-pendulum-stage" role="region" tabIndex={0} aria-label="理想小角度单摆图，可横向滚动查看；聚焦后使用左右方向键">
    <svg className="senior-svg" viewBox="0 0 700 330" role="img" aria-label={aria}>
      <defs><marker id="pendulum-angle-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#edc879" /></marker></defs>
      <text x="28" y="27" className="senior-physics-title">理想小角度单摆 · 线性简谐模型</text>
      <line x1="80" y1={pivotY} x2="620" y2={pivotY} className="senior-physics-ground" />
      <circle cx={pivotX} cy={pivotY} r="7" fill="#e6e0ff" />
      <line x1={pivotX} y1={pivotY} x2={bobX} y2={bobY} stroke="#9db4c4" strokeWidth="4" />
      <line x1={pivotX} y1={pivotY} x2={pivotX} y2={pivotY + lengthM * scale} className="senior-physics-guide" />
      <path d={`M ${pivotX} ${pivotY + 45} A 45 45 0 0 ${state.angleRad >= 0 ? 1 : 0} ${pivotX + Math.sin(state.angleRad) * 45} ${pivotY + Math.cos(state.angleRad) * 45}`} fill="none" stroke="#edc879" strokeWidth="2" />
      <circle cx={bobX} cy={bobY} r="18" fill="#a299ff" stroke="#e6e0ff" strokeWidth="2" />
      <text x={bobX} y={bobY + 5} textAnchor="middle" className="senior-physics-label">m</text>
      <text x="365" y="88" className="senior-physics-small">L={format(lengthM, 2)} m</text>
      <text x="365" y="108" className="senior-physics-small">θ={format(state.angleRad * 180 / Math.PI, 2)}°（弧度参与计算）</text>
      <text x="86" y="285" className="senior-physics-small">x=L sinθ（近似角的几何显示）</text>
      <text x="420" y="285" className="senior-physics-small">y=L cosθ（近似角的几何显示）</text>
      <text x="350" y="315" textAnchor="middle" className="senior-physics-caption">青：摆线；黄：角度示意 · 不按真实播放秒数绘制</text>
    </svg>
    <div className="senior-animation-readout" data-testid="simple-pendulum-readouts" aria-live="polite">
      <div><span>相位 / 进度</span><strong>{Math.round(phaseProgress * 100)}% · {phaseLabel}</strong></div>
      <div><span>模型时间 t</span><strong>{format(state.timeS)} s / T={format(state.periodS)} s</strong></div>
      <div><span>角度 θ</span><strong>{format(state.angleRad * 180 / Math.PI, 2)}° = {format(state.angleRad, 4)} rad</strong></div>
      <div><span>角速度 θ̇</span><strong>{format(state.angularVelocityRadPerS)} rad/s</strong></div>
      <div><span>角加速度 θ̈</span><strong>{format(state.angularAccelerationRadPerS2)} rad/s²</strong></div>
      <div><span>角频率 ω</span><strong>{format(state.angularFrequencyRadPerS)} rad/s</strong></div>
      <div><span>周期 T</span><strong>{format(state.periodS)} s</strong></div>
    </div>
    <p className="senior-physics-note">限定轻且不可伸长线、质点、固定支点、无阻尼二维运动、恒定 g，且最大角≤15°；由静止从最大正角释放，采用 sinθ≈θ、θ¨+(g/L)θ=0、ω=√(g/L)、T=2π√(L/g)。零振幅时静止，T 仅为模型特征周期。图形由近似角度进行几何映射，并非精确动力学解。进度是一个周期的相位，模型时间按周期计算；播放到 100% 时界面暂停，但不代表物理运动终止；播放速度不等于真实秒速。不模拟大角度精确周期、圆锥摆、驱动或能量损耗。</p>
  </div>;
}
