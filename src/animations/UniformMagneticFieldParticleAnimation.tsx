import { uniformMagneticFieldParticleState } from '../lib/physics';
import type { AnimationProps } from './types';

const f = (n: number, d = 2) => (Math.abs(n) < 0.0005 ? 0 : n).toFixed(d);
const finitePositive = (n: number | undefined, fallback: number) => Number.isFinite(n) && (n as number) > 0 ? n as number : fallback;

export default function UniformMagneticFieldParticleAnimation({ params, progress }: AnimationProps) {
  const m = finitePositive(params.massKg, 1);
  const speed = finitePositive(params.speedMPerS, 4);
  const q = (params.chargeSign ?? 1) < 0 ? -1 : 1;
  const b = (params.fieldDirection ?? 1) < 0 ? -1 : 1;
  const state = uniformMagneticFieldParticleState(m, q, speed, b, Math.max(0, Math.min(1, Number.isFinite(progress) ? progress : 0)));
  const cx = 190, cy = 160, scale = Math.min(72, 72 / state.radiusM), R = state.radiusM * scale;
  const x = cx + state.positionX * scale, y = cy - state.positionY * scale;
  const vScale = 38 / speed;
  const vx = x + state.velocityX * vScale, vy = y - state.velocityY * vScale;
  const fx = x + state.magneticForceX * (28 / (Math.abs(q * b) * speed)), fy = y - state.magneticForceY * (28 / (Math.abs(q * b) * speed));
  const rotation = state.rotation === 'clockwise' ? '顺时针' : '逆时针';
  const aria = `带电粒子垂直匀强磁场二维匀速圆周运动：${q > 0 ? '正电荷' : '负电荷'}，磁场 ${b > 0 ? '出屏' : '入屏'}，${rotation}；当前时刻 t=${f(state.time)} 秒，四分之一周期参考时刻为 ${f(state.period / 4)} 秒；固定 |q|=1 库仑、|B|=1 特斯拉，速率恒为 ${f(speed)} 米每秒，磁力不做功`;
  return <div className="senior-physics-stage uniform-magnetic-field-particle-stage" role="region" aria-label="带电粒子匀强磁场运动示意；箭头只示方向" tabIndex={0} data-testid="uniform-magnetic-field-particle-2d" data-rotation={state.rotation} data-time={state.time.toFixed(6)} data-quarter-time={(state.period / 4).toFixed(6)}>
    <svg className="senior-physics-svg" viewBox="0 0 700 320" role="img" aria-label={aria}>
      <defs><marker id="magnetic-particle-v" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#70d8c0" /></marker><marker id="magnetic-particle-f" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#edc879" /></marker></defs>
      <text x="25" y="27" className="senior-physics-title">带电粒子 · 垂直匀强磁场的二维匀速圆周运动</text>
      {[70,150,230,310,390,470,550,630].flatMap((gx) => [70,250].map((gy) => <g key={`${gx}-${gy}`} data-testid="particle-field-symbol" data-direction={b > 0 ? 'out' : 'in'}>
        <circle cx={gx} cy={gy} r="5" className="particle-field-ring" />
        {b > 0 ? <circle cx={gx} cy={gy} r="1.8" className="particle-field-center" /> : <path d={`M ${gx - 3} ${gy - 3} l 6 6 M ${gx + 3} ${gy - 3} l -6 6`} className="particle-field-cross" />}
      </g>))}
      <text x="555" y="61" className="senior-physics-small">B {b > 0 ? '⊙ 出屏' : '⊗ 入屏'}</text>
      <line x1="85" y1={cy} x2="295" y2={cy} className="senior-physics-axis" /><line x1={cx} y1="48" x2={cx} y2="270" className="senior-physics-axis" />
      <circle cx={cx} cy={cy} r={R} className="magnetic-particle-orbit" /><circle cx={cx} cy={cy} r="4" className="circular-center" />
      <line x1={cx} y1={cy} x2={x} y2={y} className="circular-radius" /><circle cx={x} cy={y} r="11" className="magnetic-particle-object" />
      <line data-testid="magnetic-particle-velocity" x1={x} y1={y} x2={vx} y2={vy} className="circular-velocity" markerEnd="url(#magnetic-particle-v)" />
      <line data-testid="magnetic-particle-force" x1={x} y1={y} x2={fx} y2={fy} className="magnetic-particle-force" markerEnd="url(#magnetic-particle-f)" />
      <text x="330" y="78" className="senior-physics-small">q={q > 0 ? '+' : '−'}；运动方向：{rotation}</text><text x="330" y="103" className="senior-physics-caption">v ⟂ B，F⃗=qv⃗×B⃗ 指向圆心</text><text x="330" y="128" className="senior-physics-caption">速度箭头 v 与磁力箭头 F 只示方向，不按量纲比例</text>
      <text x="330" y="165" className="senior-physics-small">t={f(state.time)} s（相位进度={Math.round(progress * 100)}%，不是实际时间输入）</text><text x="330" y="188" className="senior-physics-small">r=mv/(|q|B)={f(state.radiusM)} m（图形已归一化）</text><text x="330" y="211" className="senior-physics-small">T=2πm/(|q|B)={f(state.period)} s</text><text x="330" y="234" className="senior-physics-small">四分之一周期：t=T/4={f(state.period / 4)} s</text><text x="330" y="257" className="senior-physics-caption">磁力始终与 v 垂直：磁力不做功（W_B=0），|v| 与动能恒定</text>
    </svg>
    <div className="senior-physics-readouts" aria-live="polite"><div><span>速率 |v|</span><strong>{f(speed)} m/s</strong></div><div><span>磁力 |F|=|q|vB</span><strong>{f(Math.abs(q * b) * speed, 3)} N</strong></div><div><span>周期 T</span><strong>{f(state.period)} s</strong></div><div><span>动能</span><strong>{f(state.kineticEnergyJ)} J</strong></div></div>
    <p className="senior-physics-note">窄屏可在示意区域横向滚动查看，键盘可聚焦该区域并用方向键横向移动。此演示固定 |q|=1 C、|B|=1 T，可切换各自方向；B 表示磁感应强度的大小。模型取 m&gt;0、|q|&gt;0、v&gt;0、|B|&gt;0 且 v⊥B，忽略其他力、边缘、辐射、螺旋和回旋加速器效应。相位进度映射到 t=进度×T，仅用于动画定位，不把进度本身称为实际时间。</p>
  </div>;
}
