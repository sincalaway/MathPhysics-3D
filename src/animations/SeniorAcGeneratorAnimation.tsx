import {
  AC_GENERATOR_FULL_TURN_RAD,
  seniorAcGeneratorState,
} from '../lib/seniorAcGenerator';
import type { AnimationProps } from './types';

const f = (number: number, digits = 3) => (Math.abs(number) < 0.5 * 10 ** -digits ? 0 : number).toFixed(digits).replace('-', '−');
const value = (params: Record<string, number>, key: string, fallback: number) => Number.isFinite(params[key]) ? params[key] : fallback;
const GRAPH_X = 445;
const GRAPH_WIDTH = 328;
const GRAPH_AMPLITUDE = 34;

function wavePath(kind: 'flux' | 'emf', baselineY: number, amplitude: number) {
  return Array.from({ length: 65 }, (_, index) => {
    const angle = (index / 64) * AC_GENERATOR_FULL_TURN_RAD;
    const normalized = kind === 'flux' ? Math.cos(angle) : Math.sin(angle);
    const x = GRAPH_X + (index / 64) * GRAPH_WIDTH;
    const y = baselineY - normalized * amplitude;
    return `${index === 0 ? 'M' : 'L'}${x.toFixed(2)} ${y.toFixed(2)}`;
  }).join(' ');
}

function angleArcPath(angleRad: number, centerX: number, centerY: number, radius: number) {
  const steps = Math.max(1, Math.ceil((angleRad / AC_GENERATOR_FULL_TURN_RAD) * 48));
  return Array.from({ length: steps + 1 }, (_, index) => {
    const angle = angleRad * index / steps;
    const x = centerX + Math.cos(angle) * radius;
    const y = centerY - Math.sin(angle) * radius;
    return `${index === 0 ? 'M' : 'L'}${x.toFixed(2)} ${y.toFixed(2)}`;
  }).join(' ');
}

export default function SeniorAcGeneratorAnimation({ params, progress }: AnimationProps) {
  const turns = Math.round(Math.max(1, Math.min(50, value(params, 'turns', 20))));
  const fieldMagnitudeT = Math.max(0, Math.min(1.5, value(params, 'fieldMagnitudeT', 0.5)));
  const areaM2 = Math.max(0.01, Math.min(0.1, value(params, 'areaM2', 0.02)));
  const angularVelocityRadPerS = Math.max(0, Math.min(20, value(params, 'angularVelocityRadPerS', 10)));
  const resistanceOhm = Math.max(1, Math.min(20, value(params, 'resistanceOhm', 5)));
  const safeProgress = Math.max(0, Math.min(1, Number.isFinite(progress) ? progress : 0));
  const state = seniorAcGeneratorState(turns, fieldMagnitudeT, areaM2, angularVelocityRadPerS, resistanceOhm, safeProgress);
  const angleDegrees = state.angleRad * 180 / Math.PI;
  const directionLabel = state.currentDirection === 'positive'
    ? '正向：线圈 A→B，负载 B→A'
    : state.currentDirection === 'negative'
      ? '反向：线圈 B→A，负载 A→B'
      : '无感应电流';
  const timeLabel = state.timeS === null ? '无周期；时间不由进度定义' : `${f(state.timeS, 4)} s`;
  const periodLabel = state.periodS === null ? '无周期（ω=0）' : `${f(state.periodS, 4)} s`;
  const isRotating = state.periodS !== null;
  const fluxPeak = fieldMagnitudeT * areaM2;
  const fluxAmplitude = fluxPeak > 0 ? GRAPH_AMPLITUDE : 0;
  const emfAmplitude = state.emfPeakV > 0 ? GRAPH_AMPLITUDE : 0;
  const graphX = GRAPH_X + (state.angleRad / AC_GENERATOR_FULL_TURN_RAD) * GRAPH_WIDTH;
  const fluxY = 128 - (fluxPeak > 0 ? state.fluxWbPerTurn / fluxPeak : 0) * fluxAmplitude;
  const emfY = 285 - (state.emfPeakV > 0 ? state.emfV / state.emfPeakV : 0) * emfAmplitude;
  const fluxCurvePath = isRotating ? wavePath('flux', 128, fluxAmplitude) : `M${GRAPH_X} ${fluxY.toFixed(2)} L${GRAPH_X + GRAPH_WIDTH} ${fluxY.toFixed(2)}`;
  const emfCurvePath = isRotating ? wavePath('emf', 285, emfAmplitude) : `M${GRAPH_X} ${emfY.toFixed(2)} L${GRAPH_X + GRAPH_WIDTH} ${emfY.toFixed(2)}`;
  const centerX = 220;
  const centerY = 188;
  const uX = -Math.sin(state.angleRad);
  const uZ = Math.cos(state.angleRad);
  const projectCorner = (along: number, depth: number) => ({
    x: centerX + along * uX * 55 + depth * 28,
    y: centerY - along * uZ * 55 + depth * 19,
  });
  const corners = [
    projectCorner(-1.15, -0.72), projectCorner(1.15, -0.72),
    projectCorner(1.15, 0.72), projectCorner(-1.15, 0.72),
  ];
  const coilPoints = corners.map(({ x, y }) => `${x.toFixed(1)},${y.toFixed(1)}`).join(' ');
  const normalX = centerX + Math.cos(state.angleRad) * 67;
  const normalY = centerY - Math.sin(state.angleRad) * 67;

  return (
    <div
      className="senior-physics-stage senior-ac-generator-stage"
      role="region"
      tabIndex={0}
      aria-label="理想交流发电机示意；可横向滚动，聚焦后使用左右方向键查看；旋转线圈与波形不按比例"
      data-testid="senior-ac-generator-2d"
      data-angle-rad={state.angleRad.toFixed(6)}
      data-time-s={state.timeS === null ? 'none' : state.timeS.toFixed(6)}
      data-period-s={state.periodS === null ? 'none' : state.periodS.toFixed(6)}
      data-frequency-hz={state.frequencyHz.toFixed(6)}
      data-flux-wb={state.fluxWbPerTurn.toFixed(6)}
      data-emf-v={state.emfV.toFixed(6)}
      data-emf-peak-v={state.emfPeakV.toFixed(6)}
      data-current-a={state.currentA.toFixed(6)}
      data-current-direction={state.currentDirection}
    >
      <svg
        className="senior-physics-svg ac-generator-svg"
        viewBox="0 0 810 390"
        role="img"
        aria-label={`理想交流发电机：线圈角度 ${f(angleDegrees, 1)} 度，磁通每匝 ${f(state.fluxWbPerTurn, 4)} 韦伯，电动势 ${f(state.emfV)} 伏，负载电流 ${f(state.currentA)} 安，频率 ${f(state.frequencyHz, 3)} 赫兹`}
      >
        <defs>
          <marker id="ac-generator-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#70d8c0" /></marker>
          <marker id="ac-generator-field-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#73c8ff" /></marker>
        </defs>
        <text x="24" y="28" className="senior-physics-title">理想交流发电机 · 旋转线圈与正弦感应电动势</text>
        <text x="34" y="58" className="senior-physics-small">匀强静磁场 B →</text>
        {[92, 130, 168, 206, 244].map((y) => (
          <line key={y} x1="42" y1={y} x2="115" y2={y} className="ac-generator-field-line" markerEnd="url(#ac-generator-field-arrow)" />
        ))}
        <line x1={centerX - 94} y1={centerY} x2={centerX + 94} y2={centerY} className="ac-generator-axis" />
        <polygon points={coilPoints} className="ac-generator-coil" data-testid="ac-generator-coil" />
        <circle cx={centerX} cy={centerY} r="5" className="ac-generator-axle" />
        <line x1={centerX} y1={centerY} x2={normalX} y2={normalY} className="ac-generator-normal" markerEnd="url(#ac-generator-arrow)" data-testid="ac-generator-normal" />
        <text x={normalX + 7} y={normalY - 5} className="senior-physics-small">n</text>
        <path d={angleArcPath(state.angleRad, centerX, centerY, 37)} className="ac-generator-angle" />
        {angleDegrees > 2 && <text x={centerX + 43} y={centerY - 12} className="senior-physics-small">θ</text>}
        <text x="120" y="292" className="senior-physics-small">N={turns} 匝，A={f(areaM2, 2)} m²；ω={f(angularVelocityRadPerS, 1)} rad/s</text>
        <text x="78" y="316" className="senior-physics-caption">理想滑环 A/B 输出至纯电阻 R={f(resistanceOhm, 1)} Ω</text>
        <text x="49" y="350" className="senior-physics-caption">正向绕组 A→B；正电流经负载 B→A</text>

        <text x="440" y="58" className="senior-physics-small">{isRotating ? `每匝磁通 Φ(t)，峰值 ±${f(fluxPeak, 4)} Wb` : `静止线圈磁通 Φ=${f(state.fluxWbPerTurn, 4)} Wb`}</text>
        <line x1={GRAPH_X} y1="128" x2={GRAPH_X + GRAPH_WIDTH} y2="128" className="ac-generator-graph-axis" />
        <line x1={GRAPH_X} y1="88" x2={GRAPH_X} y2="168" className="ac-generator-graph-axis" />
        <path d={fluxCurvePath} className="ac-generator-flux-curve" data-testid="ac-generator-flux-curve" />
        <line x1={graphX} y1="84" x2={graphX} y2="171" className="ac-generator-cursor" />
        <circle cx={graphX} cy={fluxY} r="5" className="ac-generator-flux-point" data-testid="ac-generator-flux-point" />
        <text x="440" y="196" className="senior-physics-small">{isRotating ? `电动势 ε(t)，峰值 ±${f(state.emfPeakV, 3)} V` : '静止时电动势 ε=0 V'}</text>
        <line x1={GRAPH_X} y1="285" x2={GRAPH_X + GRAPH_WIDTH} y2="285" className="ac-generator-graph-axis" />
        <line x1={GRAPH_X} y1="245" x2={GRAPH_X} y2="325" className="ac-generator-graph-axis" />
        <path d={emfCurvePath} className="ac-generator-emf-curve" data-testid="ac-generator-emf-curve" />
        <line x1={graphX} y1="240" x2={graphX} y2="330" className="ac-generator-cursor" />
        <circle cx={graphX} cy={emfY} r="5" className="ac-generator-emf-point" data-testid="ac-generator-emf-point" />
        <text x={GRAPH_X} y="349" className="senior-physics-caption">0</text>
        <text x={GRAPH_X + GRAPH_WIDTH - 10} y="349" className="senior-physics-caption">{isRotating ? 'T' : '无周期'}</text>
        <text x="440" y="374" className="senior-physics-caption">Φ=BA cosθ；ε=−N dΦ/dt=NBAω sinθ；I=ε/R</text>
      </svg>
      <div className="senior-physics-readouts" aria-live="polite">
        <div><span>线圈角度 θ</span><strong>{f(angleDegrees, 1)}°</strong></div>
        <div><span>模型时间 t</span><strong>{timeLabel}</strong></div>
        <div><span>单匝磁通 Φ</span><strong>{f(state.fluxWbPerTurn, 4)} Wb</strong></div>
        <div><span>磁通链 NΦ</span><strong>{f(state.fluxLinkageWbTurn, 4)} Wb·匝</strong></div>
        <div><span>瞬时电动势 ε</span><strong>{f(state.emfV)} V</strong></div>
        <div><span>峰值电动势 ε₀</span><strong>{f(state.emfPeakV)} V</strong></div>
        <div><span>负载电流 I</span><strong>{f(state.currentA)} A；{directionLabel}</strong></div>
        <div><span>频率 f 与周期 T</span><strong>{f(state.frequencyHz, 4)} Hz；{periodLabel}</strong></div>
        <div><span>负载功率 I²R</span><strong>{f(state.loadPowerW)} W</strong></div>
      </div>
      <p className="senior-physics-note">B 恒定且均匀，线圈从法向与 B 同向开始按恒定 ω 转动；C⁺沿线圈 A→B 并按右手定则与 n 配对，负载正电流 B→A。进度 p 对 ω&gt;0 映射一整周（t=pT）；ω=0 时线圈静止、无周期且时间不由进度定义。交换 A/B 会使所有符号反向。忽略线圈电阻、自感、负载电感、接触压降、反作用、摩擦、磁滞与涡流；使用滑环，不含换向器整流。波形纵轴按各自峰值归一，精确数值见读数。</p>
    </div>
  );
}
