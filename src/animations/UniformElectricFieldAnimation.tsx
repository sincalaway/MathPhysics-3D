import { uniformElectricFieldState } from '../lib/physics';
import type { AnimationProps } from './types';

const WIDTH = 700;
const HEIGHT = 330;
const FIELD_LEFT = 124;
const FIELD_WIDTH = 460;
const FIELD_RIGHT = FIELD_LEFT + FIELD_WIDTH;
const FIELD_CENTER_Y = 144;
const FIELD_LENGTH_M = 0.4;
const FIELD_GAP_M = 0.08;
const SCALE = FIELD_WIDTH / FIELD_LENGTH_M;
const FIELD_TOP = FIELD_CENTER_Y - FIELD_GAP_M * SCALE / 2;
const FIELD_BOTTOM = FIELD_CENTER_Y + FIELD_GAP_M * SCALE / 2;
const TRAJECTORY_SAMPLES = 48;

function format(value: number, digits = 2): string {
  const stable = Math.abs(value) < 0.5 * 10 ** -digits ? 0 : value;
  return stable.toFixed(digits);
}

function signed(value: number, digits = 2): string {
  return value > 0 ? `+${format(value, digits)}` : format(value, digits);
}

function endpointLabel(endpoint: 'upper-plate' | 'lower-plate' | 'right-edge'): string {
  if (endpoint === 'upper-plate') return '碰到上极板';
  if (endpoint === 'lower-plate') return '碰到下极板';
  return '从场区右端离开';
}

function pointAt(time: number, accelerationY: number, horizontalSpeed: number): { x: number; y: number } {
  const physicalX = horizontalSpeed * time;
  const physicalY = 0.5 * accelerationY * time ** 2;
  return {
    x: FIELD_LEFT + physicalX * SCALE,
    y: FIELD_CENTER_Y - physicalY * SCALE,
  };
}

export default function UniformElectricFieldAnimation({ params, progress }: AnimationProps) {
  const massMg = params.massMg ?? 2;
  const chargeNc = params.chargeNc ?? 2;
  const fieldStrengthNPerC = params.fieldStrengthNPerC ?? 2000;
  const initialSpeed = params.initialSpeed ?? 4;
  const massKg = massMg * 1e-6;
  const chargeC = chargeNc * 1e-9;
  const currentProgress = Math.max(0, Math.min(1, progress));
  const state = uniformElectricFieldState(
    massKg,
    chargeC,
    fieldStrengthNPerC,
    initialSpeed,
    currentProgress,
    FIELD_LENGTH_M,
    FIELD_GAP_M,
  );
  const particleX = FIELD_LEFT + state.positionX * SCALE;
  const particleY = FIELD_CENTER_Y - state.positionY * SCALE;
  const endpoint = endpointLabel(state.endpoint);
  const curve = Array.from({ length: TRAJECTORY_SAMPLES + 1 }, (_, index) => {
    const point = pointAt(state.eventTime * index / TRAJECTORY_SAMPLES, state.accelerationY, initialSpeed);
    return `${point.x},${point.y}`;
  }).join(' ');
  const tracedSegments = Math.max(1, Math.ceil(TRAJECTORY_SAMPLES * currentProgress));
  const tracedCurve = Array.from({ length: tracedSegments + 1 }, (_, index) => {
    const point = pointAt(state.time * index / tracedSegments, state.accelerationY, initialSpeed);
    return `${point.x},${point.y}`;
  }).join(' ');
  const chargeLabel = `${chargeNc > 0 ? '+' : ''}${format(chargeNc, 1)} nC`;
  const eventText = currentProgress >= 1 ? `轨迹终点：${endpoint}` : `预计终点：${endpoint}`;
  const ariaLabel = `匀强电场中的带电粒子运动：质量 ${format(massMg, 1)} 毫克，电荷 ${chargeLabel}，电场强度 ${format(fieldStrengthNPerC, 0)} 牛每库仑；时刻 ${format(state.time, 3)} 秒，水平位移 ${format(state.positionX, 3)} 米，竖直位移 ${signed(state.positionY, 4)} 米，竖直速度 ${signed(state.verticalVelocity, 3)} 米每秒，竖直加速度 ${signed(state.accelerationY, 2)} 米每二次方秒；${endpoint}，+ y 沿电场方向`;

  return (
    <div className="senior-physics-stage electric-field-stage" role="region" aria-label="匀强电场粒子运动图，可横向滚动查看；聚焦后使用左右方向键" tabIndex={0}>
      <svg className="senior-physics-svg electric-field-svg" viewBox={`0 0 ${WIDTH} ${HEIGHT}`} role="img" aria-label={ariaLabel}>
        <defs>
          <marker id="electric-axis-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" fill="#91a6b7" /></marker>
          <marker id="electric-field-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" fill="#73c8ff" /></marker>
          <marker id="electric-velocity-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" fill="#70d8c0" /></marker>
          <marker id="electric-acceleration-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" fill="#edc879" /></marker>
          <clipPath id="electric-field-plot-clip"><rect x={FIELD_LEFT} y={FIELD_TOP} width={FIELD_WIDTH} height={FIELD_BOTTOM - FIELD_TOP} /></clipPath>
        </defs>
        <text x="24" y="27" className="senior-physics-title">平行板间匀强电场 · +y 沿电场</text>
        <text x="24" y="49" className="senior-physics-small">q={chargeLabel} · E={format(fieldStrengthNPerC, 0)} N/C · Fₑ={signed(state.electricForceY * 1e6, 2)} μN</text>
        <text x="449" y="49" className="senior-physics-caption">{eventText}</text>

        <rect x={FIELD_LEFT} y={FIELD_TOP} width={FIELD_WIDTH} height={FIELD_BOTTOM - FIELD_TOP} className="electric-field-region" />
        <g clipPath="url(#electric-field-plot-clip)">
          {fieldStrengthNPerC > 0 && [164, 244, 324, 404, 484, 554].map((x) => (
            <line key={x} x1={x} y1={FIELD_BOTTOM - 8} x2={x} y2={FIELD_TOP + 8} className="electric-field-line" markerEnd="url(#electric-field-arrow)" />
          ))}
          <polyline points={curve} className="electric-trajectory" />
          <polyline points={tracedCurve} className="electric-traced-path" />
        </g>
        <rect x={FIELD_LEFT - 18} y={FIELD_TOP - 12} width={FIELD_WIDTH + 36} height="12" className="electric-plate" />
        <rect x={FIELD_LEFT - 18} y={FIELD_BOTTOM} width={FIELD_WIDTH + 36} height="12" className="electric-plate" />
        <text x="30" y={FIELD_TOP - 1} className="senior-physics-small">{fieldStrengthNPerC > 0 ? '上极板（−）' : '上边界'}</text>
        <text x="30" y={FIELD_BOTTOM + 11} className="senior-physics-small">{fieldStrengthNPerC > 0 ? '下极板（+）' : '下边界'}</text>
        {fieldStrengthNPerC === 0 && <text x="470" y="76" className="senior-physics-caption">E=0，电场力为零</text>}
        <text x="614" y={FIELD_CENTER_Y + 3} className="senior-physics-small">E ↑</text>

        <line x1="88" y1="226" x2="88" y2="74" className="senior-physics-axis" markerEnd="url(#electric-axis-arrow)" />
        <line x1="104" y1="237" x2="629" y2="237" className="senior-physics-axis" markerEnd="url(#electric-axis-arrow)" />
        <line x1={FIELD_LEFT} y1="224" x2={FIELD_LEFT} y2="251" className="senior-physics-origin" />
        <text x="75" y="68" className="senior-physics-small">+y</text>
        <text x="630" y="241" className="senior-physics-small">+x</text>
        <text x={FIELD_LEFT - 2} y="268" className="senior-physics-small">入场点</text>
        <text x={FIELD_RIGHT - 24} y="268" className="senior-physics-small">x=0.40 m</text>
        <text x="208" y="291" className="senior-physics-caption">板间距 0.080 m · 场区长 0.40 m · 图中空间按相同长度比例绘制</text>

        <circle cx={particleX} cy={particleY} r="5.5" className="electric-particle" />
        <line x1={particleX + 8} y1={particleY - 11} x2={particleX + 39} y2={particleY - 11} className="electric-velocity-vector" markerEnd="url(#electric-velocity-arrow)" />
        <text x={particleX + 19} y={particleY - 16} className="electric-vector-label">vₓ</text>
        {Math.abs(state.verticalVelocity) > 1e-9 && (
          <line x1={particleX + 8} y1={particleY + 4} x2={particleX + 8} y2={particleY + 4 - Math.sign(state.verticalVelocity) * 24} className="electric-velocity-vector" markerEnd="url(#electric-velocity-arrow)" />
        )}
        {state.accelerationY !== 0 && (
          <>
            <line x1={particleX - 10} y1={particleY} x2={particleX - 10} y2={particleY - Math.sign(state.accelerationY) * 25} className="electric-acceleration-vector" markerEnd="url(#electric-acceleration-arrow)" />
            <text x={particleX - 47} y={particleY - Math.sign(state.accelerationY) * 31} className="electric-vector-label">Fₑ, aᵧ</text>
          </>
        )}
        <text x="445" y="219" className="senior-physics-caption">箭头仅示方向，不按大小缩放</text>
      </svg>
      <div className="senior-physics-readouts electric-field-readouts" aria-live="polite">
        <div><span>时间 t</span><strong>{format(state.time, 3)} s</strong></div>
        <div><span>水平位移 x=v₀t</span><strong>{format(state.positionX, 3)} m</strong></div>
        <div><span>竖直位移 y（+y 沿 E）</span><strong>{signed(state.positionY, 4)} m</strong></div>
        <div><span>竖直速度 vᵧ</span><strong>{signed(state.verticalVelocity, 3)} m/s</strong></div>
        <div><span>竖直加速度 aᵧ=qE/m</span><strong>{signed(state.accelerationY, 2)} m/s²</strong></div>
      </div>
      <p className="senior-physics-note">正电荷沿电场方向加速，负电荷反向；q=0 或 E=0 时轨迹为直线。只计算到碰板或右端出场，不模拟反弹与出场后的运动；理想匀强场忽略板端边缘效应、重力和磁场，粒子图标与矢量箭头不代表实验尺度。</p>
    </div>
  );
}
