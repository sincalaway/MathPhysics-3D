import { idealGasKineticState } from '../lib/seniorIdealGasPressureRmsSpeed';
import type { AnimationProps } from './types';

const illustrativeMolecules = [
  { x: 150, y: 140, dx: 0.86, dy: -0.5 },
  { x: 215, y: 168, dx: -0.75, dy: -0.66 },
  { x: 304, y: 137, dx: 0.28, dy: 0.96 },
  { x: 176, y: 237, dx: -0.42, dy: 0.91 },
  { x: 270, y: 260, dx: 0.94, dy: 0.34 },
  { x: 365, y: 145, dx: -0.9, dy: -0.44 },
  { x: 128, y: 283, dx: 0.12, dy: -0.99 },
] as const;
const superscriptDigits: Record<string, string> = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹' };

const clamp = (value: number | undefined, fallback: number, min: number, max: number) => Number.isFinite(value) ? Math.max(min, Math.min(max, value as number)) : fallback;
const fmt = (value: number, digits = 2) => Math.abs(value) < 0.5 * 10 ** -digits ? (0).toFixed(digits) : value.toFixed(digits);
const scientific = (value: number) => {
  const [mantissa, rawExponent] = value.toExponential(3).split('e');
  const exponent = Number(rawExponent);
  const sign = exponent < 0 ? '⁻' : '⁺';
  const digits = String(Math.abs(exponent)).split('').map((digit) => superscriptDigits[digit]).join('');
  return `${mantissa}×10${sign}${digits}`;
};

export default function SeniorIdealGasPressureRmsSpeedAnimation({ params, progress }: AnimationProps) {
  const temperatureK = clamp(params.temperatureK, 300, 200, 600);
  const molarMassGPerMol = clamp(params.molarMassGPerMol, 28, 2, 44);
  const volumeL = clamp(params.volumeL, 10, 6, 20);
  const p = clamp(progress, 0, 0, 1);
  const state = idealGasKineticState({ temperatureK, molarMassGPerMol, volumeL });
  const bounceFraction = p <= 0.5 ? p * 2 : (1 - p) * 2;
  const activeMoleculeX = 122 + 236 * bounceFraction;
  const activeMoleculeY = 202 + 25 * Math.sin(2 * Math.PI * p);
  const activeDirection = p < 0.5 ? 1 : -1;
  const rmsArrowLength = state.rmsSpeedMPerS / 50;
  const accessibleName = `理想气体动理论。温度 ${fmt(temperatureK, 0)} K，摩尔质量 ${fmt(molarMassGPerMol, 1)} g/mol，体积 ${fmt(volumeL, 1)} L；方均根速率 ${fmt(state.rmsSpeedMPerS)} 米每秒，动理论压强 ${fmt(state.pressureFromKineticTheoryKPa)} kPa，理想气体状态方程压强 ${fmt(state.pressureFromIdealGasLawKPa)} kPa。方均根速率不是平均速率或最概然速率。`;

  return <div
    className="senior-physics-stage ideal-gas-rms-stage"
    data-testid="rms-speed-stage"
    data-progress={p.toFixed(3)}
    data-temperature-k={temperatureK.toFixed(3)}
    data-molar-mass-g-per-mol={molarMassGPerMol.toFixed(3)}
    data-volume-l={volumeL.toFixed(3)}
    data-rms-speed-m-per-s={state.rmsSpeedMPerS.toFixed(6)}
    data-density-kg-per-m3={state.massDensityKgPerM3.toFixed(6)}
    data-pressure-kinetic-kpa={state.pressureFromKineticTheoryKPa.toFixed(6)}
    data-pressure-ideal-gas-kpa={state.pressureFromIdealGasLawKPa.toFixed(6)}
    data-mean-translational-kinetic-energy-j={state.meanTranslationalKineticEnergyJ.toExponential(9)}
    data-active-molecule-x={activeMoleculeX.toFixed(3)}
    data-active-molecule-direction={activeDirection}
    tabIndex={0}
    role="region"
    aria-label="理想气体动理论交互舞台；可横向滚动查看"
  >
    <svg className="senior-physics-svg ideal-gas-rms-svg" viewBox="0 0 760 380" role="img" aria-label={accessibleName}>
      <title>{accessibleName}</title>
      <defs>
        <marker id="kinetic-rms-arrowhead" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto" markerUnits="strokeWidth">
          <path d="M0,0 L0,6 L6,3 z" fill="#f0bf65" />
        </marker>
        <marker id="kinetic-wall-arrowhead" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto" markerUnits="strokeWidth">
          <path d="M0,0 L0,6 L6,3 z" fill="#8fc9dc" />
        </marker>
      </defs>
      <text x="24" y="30" className="senior-physics-title">分子撞壁与宏观压强</text>
      <text x="24" y="51" className="senior-physics-small">封闭理想气体 · n=0.50 mol · 温度用 K · M 输入单位 g/mol</text>

      <polygon points="76,101 405,101 440,72 111,72" fill="rgba(120,174,198,.08)" stroke="#91a6b7" strokeWidth="2" />
      <polygon points="405,101 440,72 440,292 405,322" fill="rgba(120,174,198,.05)" stroke="#91a6b7" strokeWidth="2" />
      <rect x="76" y="101" width="329" height="221" rx="2" fill="rgba(120,174,198,.06)" stroke="#91a6b7" strokeWidth="2" />
      <line x1="111" y1="72" x2="111" y2="292" stroke="#91a6b7" strokeWidth="1.5" opacity="0.7" />
      <line x1="111" y1="292" x2="440" y2="292" stroke="#91a6b7" strokeWidth="1.5" opacity="0.7" />
      <text x="78" y="346" className="senior-physics-small">静态粒子和短箭头仅表示随机方向</text>

      {illustrativeMolecules.map(({ x, y, dx, dy }, index) => {
        const length = 15;
        return <g key={`illustrative-molecule-${index}`} opacity="0.85">
          <line x1={x} y1={y} x2={x + dx * length} y2={y + dy * length} stroke="#8fc9dc" strokeWidth="1.6" markerEnd="url(#kinetic-wall-arrowhead)" />
          <circle cx={x} cy={y} r="5" fill="#b9e1ec" stroke="#102033" strokeWidth="1.2" />
        </g>;
      })}

      <g data-testid="rms-speed-active-molecule" data-x={activeMoleculeX.toFixed(3)} data-direction={activeDirection}>
        <line
          x1={activeMoleculeX}
          y1={activeMoleculeY}
          x2={activeMoleculeX + activeDirection * rmsArrowLength}
          y2={activeMoleculeY}
          stroke="#f0bf65"
          strokeWidth="2.6"
          markerEnd="url(#kinetic-rms-arrowhead)"
        />
        <circle cx={activeMoleculeX} cy={activeMoleculeY} r="7" fill="#edc879" stroke="#fff0c0" strokeWidth="1.5" />
      </g>
      <line x1="408" y1="270" x2="453" y2="270" stroke="#8fc9dc" strokeWidth="2" markerEnd="url(#kinetic-wall-arrowhead)" />
      <text x="432" y="293" textAnchor="middle" className="senior-physics-small">壁面平均受力</text>

      <line x1="463" y1="72" x2="463" y2="338" stroke="#506174" strokeWidth="1" />
      <text x="485" y="98" className="senior-physics-title">动量变化与统计平均</text>
      <text x="485" y="133" className="senior-physics-small">单次弹性碰壁：Δpₓ = 2m vₓ</text>
      <text x="485" y="167" className="senior-physics-small">各向同性：⟨vₓ²⟩ = ⟨v²⟩ / 3</text>
      <text x="485" y="207" className="senior-physics-small">pV = ⅓ N m ⟨v²⟩</text>
      <text x="485" y="241" className="senior-physics-small">p = ⅓ ρ vᵣₘₛ²</text>
      <text x="485" y="275" className="senior-physics-small">vᵣₘₛ = √(3RT/M)</text>
      <line x1="485" y1="293" x2={485 + rmsArrowLength} y2="293" stroke="#f0bf65" strokeWidth="2.6" markerEnd="url(#kinetic-rms-arrowhead)" />
      <text x="485" y="316" className="senior-physics-tiny">金色箭头为 vᵣₘₛ 长度标尺，不是该粒子瞬时速度</text>
      <text x="24" y="371" className="senior-physics-caption">进度仅展示一个示意分子往返反射；不对应真实时间、碰撞频率或有限粒子的压强测量</text>
    </svg>

    <div className="senior-physics-readouts ideal-gas-rms-readouts" data-testid="rms-speed-readouts">
      <div><span>方均根速率 vᵣₘₛ</span><strong>{fmt(state.rmsSpeedMPerS)} m/s</strong></div>
      <div><span>质量密度 ρ</span><strong>{fmt(state.massDensityKgPerM3, 3)} kg/m³</strong></div>
      <div><span>动理论压强 ⅓ρvᵣₘₛ²</span><strong>{fmt(state.pressureFromKineticTheoryKPa)} kPa</strong></div>
      <div><span>状态方程压强 nRT/V</span><strong>{fmt(state.pressureFromIdealGasLawKPa)} kPa</strong></div>
      <div><span>平均平动动能 ³⁄₂kBT</span><strong>{scientific(state.meanTranslationalKineticEnergyJ)} J/分子</strong></div>
    </div>
    <p className="senior-physics-note">理想气体模型要求大量分子作无规则、各向同性运动，分子间作用可忽略，分子与器壁近似弹性碰撞。vᵣₘₛ=√⟨v²⟩，不是平均速率或最概然速率；平均速度矢量在平衡态可为零。图中粒子数、尺寸、间距和方向均为示意，不代表真实 Maxwell 速率分布；进度只用于讲解，M 从 g/mol 换成 kg/mol、V 从 L 换成 m³后参与计算。</p>
  </div>;
}
