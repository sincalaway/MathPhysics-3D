import { finitePendulumState } from '../lib/finitePendulum';
import type { AnimationProps } from './types';

const format = (value: number, digits = 3) => (Math.abs(value) < 0.5 * 10 ** -digits ? 0 : value).toFixed(digits);
const clamp = (value: number) => Number.isFinite(value) ? Math.max(0, Math.min(1, value)) : 0;
const bounded = (value: number | undefined, fallback: number, min: number, max: number) => value !== undefined && Number.isFinite(value) ? Math.max(min, Math.min(max, value)) : fallback;

export default function FinitePendulumAnimation({ params, progress }: AnimationProps) {
  const lengthM = bounded(params.lengthM, 1, 0.5, 2);
  const gravity = bounded(params.gravityMPerS2, 9.8, 1, 20);
  const amplitudeDeg = bounded(params.amplitudeDeg, 30, 0, 60);
  const phaseProgress = clamp(progress);
  const state = finitePendulumState(lengthM, gravity, amplitudeDeg * Math.PI / 180, phaseProgress);
  const pivotX = 350;
  const pivotY = 57;
  const scale = Math.min(185 / lengthM, 170);
  const bobX = pivotX + state.xM * scale;
  const bobY = pivotY + state.yM * scale;
  const nearestQuarter = Math.round(phaseProgress * 4);
  const exactKeyPhase = phaseProgress === nearestQuarter / 4;
  const isKeyPhase = Math.abs(phaseProgress - nearestQuarter / 4) <= 0.005;
  const keyLabel = nearestQuarter === 0 ? '最大正角，静止释放' : nearestQuarter === 1 ? '最低点，向左' : nearestQuarter === 2 ? '最大负角，静止' : nearestQuarter === 3 ? '最低点，向右' : '最大正角，静止（与起始相位相同）';
  const phaseLabel = amplitudeDeg === 0 ? '零振幅，静止于平衡位置' : !isKeyPhase ? '周期中的相位' : exactKeyPhase ? keyLabel : '接近关键相位';
  const aria = `有限振幅理想单摆，进度 ${Math.round(phaseProgress * 100)}%，角度 ${format(state.angleRad * 180 / Math.PI, 2)} 度，准确周期 ${format(state.exactPeriodS)} 秒，小角度周期 ${format(state.smallAnglePeriodS)} 秒`;
  return <div className="senior-animation-stage simple-pendulum-stage" role="region" tabIndex={0} aria-label="有限振幅理想单摆图，可横向滚动查看；聚焦后使用左右方向键">
    <svg className="senior-svg" viewBox="0 0 700 345" role="img" aria-label={aria}>
      <defs><marker id="finite-pendulum-angle-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#edc879" /></marker></defs>
      <text x="28" y="27" className="senior-physics-title">有限振幅理想单摆 · 非线性模型</text>
      <line x1="80" y1={pivotY} x2="620" y2={pivotY} className="senior-physics-ground" />
      <circle cx={pivotX} cy={pivotY} r="7" fill="#e6e0ff" />
      <line x1={pivotX} y1={pivotY} x2={bobX} y2={bobY} stroke="#9db4c4" strokeWidth="4" />
      <line x1={pivotX} y1={pivotY} x2={pivotX} y2={pivotY + lengthM * scale} className="senior-physics-guide" />
      <path d={`M ${pivotX} ${pivotY + 45} A 45 45 0 0 ${state.angleRad >= 0 ? 1 : 0} ${pivotX + Math.sin(state.angleRad) * 45} ${pivotY + Math.cos(state.angleRad) * 45}`} fill="none" stroke="#edc879" strokeWidth="2" />
      <circle cx={bobX} cy={bobY} r="18" fill="#70d8c0" stroke="#e6e0ff" strokeWidth="2" />
      <text x={bobX} y={bobY + 5} textAnchor="middle" className="senior-physics-label">m</text>
      <text x="365" y="84" className="senior-physics-small">L={format(lengthM, 2)} m</text>
      <text x="365" y="104" className="senior-physics-small">θ={format(state.angleRad * 180 / Math.PI, 2)}°（数值积分动画）</text>
      <text x="75" y="292" className="senior-physics-small">θ¨+(g/L)sinθ=0</text>
      <text x="414" y="292" className="senior-physics-small">x=L sinθ，y=L cosθ</text>
      <text x="350" y="325" textAnchor="middle" className="senior-physics-caption">青：摆线；黄：角度示意 · 播放不是实时秒数</text>
    </svg>
    <div className="senior-animation-readout" data-testid="finite-pendulum-readouts" aria-live="polite">
      <div><span>相位 / 进度</span><strong>{Math.round(phaseProgress * 100)}% · {phaseLabel}</strong></div>
      <div><span>模型时间 t</span><strong>{format(state.timeS)} s / T={format(state.exactPeriodS)} s</strong></div>
      <div><span>角度 θ</span><strong>{format(state.angleRad * 180 / Math.PI, 2)}° = {format(state.angleRad, 4)} rad</strong></div>
      <div><span>准确周期 T</span><strong>{format(state.exactPeriodS)} s</strong></div>
      <div><span>小角度周期 T₀</span><strong>{format(state.smallAnglePeriodS)} s</strong></div>
      <div><span>周期增加</span><strong>+{format(state.periodIncreaseRatio * 100, 2)}%</strong></div>
      <div><span>角速度 θ̇</span><strong>{format(state.angularVelocityRadPerS)} rad/s</strong></div>
    </div>
    <p className="senior-physics-note">限定质点、轻且不可伸长线、固定支点、二维、无阻尼无驱动、恒定 g，0°≤θ₀≤60°；非线性方程为 θ¨+(g/L)sinθ=0。准确周期 T=4√(L/g)K(sin(θ₀/2))，T₀=2π√(L/g) 仅为小角度特征周期；0° 时摆静止，但 T→T₀ 是振幅趋于零的周期极限。画面轨迹采用每次求状态时均匀步长的 RK4 数值积分，存在数值误差，不是精确动力学解；100% 端点按周期性回到初态。周期读数由椭圆积分公式计算。排除分离轨道、旋转、驱动和阻尼。</p>
  </div>;
}
