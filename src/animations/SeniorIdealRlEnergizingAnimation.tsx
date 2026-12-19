import { seniorIdealRlEnergizingState } from '../lib/seniorIdealRlEnergizing';
import type { AnimationProps } from './types';

const GRAPH_X = 650;
const GRAPH_WIDTH = 240;
const GRAPH_BASELINE_Y = 345;
const GRAPH_AMPLITUDE = 86;

const clamp = (value: number | undefined, fallback: number, min: number, max: number) => {
  const number = Number.isFinite(value) ? (value as number) : fallback;
  return Math.max(min, Math.min(max, number));
};

const format = (value: number, digits = 3) => {
  const threshold = 0.5 * 10 ** -digits;
  return (Math.abs(value) < threshold ? 0 : value).toFixed(digits).replace('-', '−');
};

function curvePath(kind: 'current' | 'inductor-voltage') {
  return Array.from({ length: 101 }, (_, index) => {
    const progress = index / 100;
    const tauRatio = 5 * progress;
    const fraction = kind === 'current' ? 1 - Math.exp(-tauRatio) : Math.exp(-tauRatio);
    const x = GRAPH_X + progress * GRAPH_WIDTH;
    const y = GRAPH_BASELINE_Y - fraction * GRAPH_AMPLITUDE;
    return `${index === 0 ? 'M' : 'L'}${x.toFixed(2)} ${y.toFixed(2)}`;
  }).join(' ');
}

export default function SeniorIdealRlEnergizingAnimation({ params, progress }: AnimationProps) {
  const resistanceOhm = Math.round(clamp(params.resistanceOhm, 4, 1, 10));
  const inductanceH = clamp(params.inductanceH, 2, 0.5, 4);
  const sourceVoltageV = Math.round(clamp(params.sourceVoltageV, 12, 2, 24));
  const safeProgress = Math.max(0, Math.min(1, Number.isFinite(progress) ? progress : 0));
  const state = seniorIdealRlEnergizingState(resistanceOhm, inductanceH, sourceVoltageV, safeProgress);
  const timeLabel = `${format(state.timeS, 3)} s = ${format(state.timeS / state.timeConstantS, 2)}τ`;
  const cursorX = GRAPH_X + safeProgress * GRAPH_WIDTH;
  const currentY = GRAPH_BASELINE_Y - state.currentFraction * GRAPH_AMPLITUDE;
  const voltageFraction = state.inductorVoltageV / sourceVoltageV;
  const inductorVoltageY = GRAPH_BASELINE_Y - voltageFraction * GRAPH_AMPLITUDE;
  const energyBarWidth = 190 * state.energyFraction;
  const currentIsVisible = state.currentA > 0;
  const currentStrokeWidth = 1.5 + 2 * state.currentFraction;

  return (
    <div
      className="senior-physics-stage senior-ideal-rl-energizing-stage"
      role="region"
      tabIndex={0}
      aria-label="理想串联RL电路通电暂态示意图，可横向滚动查看；聚焦后使用左右方向键"
      data-testid="senior-ideal-rl-energizing-2d"
      data-time-constant-s={state.timeConstantS.toFixed(6)}
      data-time-s={state.timeS.toFixed(6)}
      data-tau-ratio={(state.timeS / state.timeConstantS).toFixed(6)}
      data-steady-current-a={state.steadyStateCurrentA.toFixed(6)}
      data-current-a={state.currentA.toFixed(6)}
      data-current-fraction={state.currentFraction.toFixed(9)}
      data-resistor-voltage-v={state.resistorVoltageV.toFixed(6)}
      data-inductor-voltage-v={state.inductorVoltageV.toFixed(6)}
      data-induced-emf-v={state.inducedEmfV.toFixed(6)}
      data-inductor-energy-j={state.inductorEnergyJ.toFixed(6)}
      data-steady-energy-j={state.steadyStateEnergyJ.toFixed(6)}
      data-energy-fraction={state.energyFraction.toFixed(9)}
      data-power-balance-error-w={format(state.powerBalanceErrorW, 9)}
    >
      <svg
        className="senior-physics-svg senior-ideal-rl-energizing-svg"
        viewBox="0 0 930 430"
        role="img"
        aria-label={`理想串联RL通电：时间 ${timeLabel}，电流 ${format(state.currentA)} 安，电阻电压 ${format(state.resistorVoltageV)} 伏，电感端电压 ${format(state.inductorVoltageV)} 伏，储能 ${format(state.inductorEnergyJ)} 焦耳`}
      >
        <defs>
          <marker id="ideal-rl-current-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0 0L10 5L0 10z" fill="#70d8c0" />
          </marker>
        </defs>
        <text x="24" y="28" className="senior-physics-title">理想串联 RL · 恒定直流接通</text>
        <text x="26" y="50" className="senior-physics-small">I(0)=0 · 固定 R、L · 进度只映射 0–5τ 模型时间</text>

        <circle cx="74" cy="157" r="27" className="ideal-rl-source" />
        <text x="69" y="149" className="ideal-rl-source-sign">+</text>
        <text x="70" y="171" className="ideal-rl-source-sign">−</text>
        <line x1="74" y1="130" x2="74" y2="89" className="ideal-rl-wire" />
        <line x1="74" y1="184" x2="74" y2="272" className="ideal-rl-wire" />
        <line x1="74" y1="89" x2="210" y2="89" className="ideal-rl-wire" />
        <line x1="74" y1="272" x2="556" y2="272" className="ideal-rl-wire" />
        <line x1="556" y1="89" x2="556" y2="272" className="ideal-rl-wire" />
        <text x="27" y="218" className="senior-physics-small">直流源 ε={format(sourceVoltageV, 0)} V</text>

        <polyline points="210,89 226,71 242,107 258,71 274,107 290,71 306,107 322,71 338,107 354,89" className="ideal-rl-resistor" />
        <line x1="354" y1="89" x2="417" y2="89" className="ideal-rl-wire" />
        <text x="250" y="62" className="senior-physics-small">R={format(resistanceOhm, 0)} Ω</text>
        {currentIsVisible && <line x1="130" y1="89" x2="186" y2="89" className="ideal-rl-current" strokeWidth={currentStrokeWidth} markerEnd="url(#ideal-rl-current-arrow)" data-testid="rl-current-arrow" />}
        <text x="128" y="72" className="senior-physics-small">I(t) →</text>

        <path d="M417 89 C417 57 443 57 443 89 C443 57 469 57 469 89 C469 57 495 57 495 89 C495 57 521 57 521 89" className="ideal-rl-inductor" data-testid="rl-inductor-coil" />
        <line x1="417" y1="89" x2="417" y2="108" className="ideal-rl-polarity" />
        <line x1="521" y1="89" x2="521" y2="108" className="ideal-rl-polarity" />
        <text x="414" y="126" className="senior-physics-small">+</text>
        <text x="518" y="126" className="senior-physics-small">−</text>
        <text x="450" y="51" className="senior-physics-small">L={format(inductanceH, 2)} H</text>
        <text x="402" y="145" className="ideal-rl-formula">V_L=+L dI/dt</text>
        <text x="401" y="164" className="senior-physics-caption">反电动势 ε_L=−L dI/dt</text>
        <text x="234" y="139" className="ideal-rl-formula">ε−L dI/dt−IR=0</text>

        <text x="27" y="318" className="senior-physics-small">τ=L/R={format(state.timeConstantS, 3)} s</text>
        <text x="27" y="343" className="senior-physics-small">I∞=ε/R={format(state.steadyStateCurrentA, 3)} A</text>
        <text x="27" y="382" className="senior-physics-small">U_L/U∞</text>
        <rect x="111" y="368" width="190" height="16" rx="3" className="ideal-rl-energy-track" />
        <rect x="111" y="368" width={energyBarWidth} height="16" rx="3" className="ideal-rl-energy-fill" data-testid="rl-energy-fill" />
        <text x="313" y="382" className="senior-physics-caption">储能按 U_L=½LI² 增长</text>

        <text x="650" y="53" className="senior-physics-small">归一化瞬态曲线（横轴为 τ 倍数）</text>
        <line x1={GRAPH_X} y1="259" x2={GRAPH_X} y2={GRAPH_BASELINE_Y} className="ideal-rl-graph-axis" />
        <line x1={GRAPH_X} y1={GRAPH_BASELINE_Y} x2={GRAPH_X + GRAPH_WIDTH} y2={GRAPH_BASELINE_Y} className="ideal-rl-graph-axis" />
        <line x1={GRAPH_X} y1="259" x2={GRAPH_X + GRAPH_WIDTH} y2="259" className="ideal-rl-graph-guide" />
        <text x="628" y="264" className="senior-physics-caption">1</text>
        <text x="628" y="350" className="senior-physics-caption">0</text>
        {[1, 2, 3, 4, 5].map((tick) => {
          const x = GRAPH_X + (tick / 5) * GRAPH_WIDTH;
          return <g key={tick}><line x1={x} y1={GRAPH_BASELINE_Y} x2={x} y2="350" className="ideal-rl-graph-axis" /><text x={x - 4} y="366" className="senior-physics-caption">{tick}</text></g>;
        })}
        <path d={curvePath('current')} className="ideal-rl-current-curve" data-testid="rl-current-curve" />
        <path d={curvePath('inductor-voltage')} className="ideal-rl-voltage-curve" data-testid="rl-voltage-curve" />
        <line x1={cursorX} y1="256" x2={cursorX} y2="349" className="ideal-rl-phase-cursor" />
        <circle cx={cursorX} cy={currentY} r="4" className="ideal-rl-current-point" data-testid="rl-current-point" />
        <circle cx={cursorX} cy={inductorVoltageY} r="4" className="ideal-rl-voltage-point" data-testid="rl-voltage-point" />
        <text x="650" y="391" className="ideal-rl-legend-current">I/I∞</text>
        <text x="714" y="391" className="ideal-rl-legend-voltage">V_L/ε</text>
        <text x="795" y="391" className="senior-physics-caption">t/τ={format(state.timeS / state.timeConstantS, 2)}</text>

        <text x="27" y="414" className="senior-physics-caption">5τ 时电流约为稳态值的 99.326%，并非达到精确稳态；曲线均为归一化示意。</text>
      </svg>
      <div className="senior-physics-readouts ideal-rl-readouts" aria-live="polite">
        <div><span>物理时间 t</span><strong data-testid="rl-time">{timeLabel}</strong></div>
        <div><span>时间常数 τ=L/R</span><strong data-testid="rl-time-constant">{format(state.timeConstantS, 3)} s</strong></div>
        <div><span>电流 I(t)</span><strong data-testid="rl-current">{format(state.currentA)} A</strong></div>
        <div><span>电阻电压 V_R</span><strong data-testid="rl-resistor-voltage">{format(state.resistorVoltageV)} V</strong></div>
        <div><span>电感端电压 V_L</span><strong data-testid="rl-inductor-voltage">{format(state.inductorVoltageV)} V</strong></div>
        <div><span>反电动势 ε_L</span><strong data-testid="rl-induced-emf">{format(state.inducedEmfV)} V</strong></div>
        <div><span>电感储能 U_L</span><strong data-testid="rl-inductor-energy">{format(state.inductorEnergyJ)} J</strong></div>
        <div><span>稳态储能 U∞</span><strong>{format(state.steadyStateEnergyJ)} J</strong></div>
        <div><span>瞬时功率平衡误差</span><strong>{format(state.powerBalanceErrorW, 6)} W</strong></div>
      </div>
      <p className="senior-physics-note">理想串联回路从 I(0)=0 开始，ε−L dI/dt−IR=0；电感端电压按电流被动符号约定为 V_L=L dI/dt，反电动势 ε_L=−L dI/dt。进度映射 t=5τp，不代表真实播放时间；电流和储能在有限时刻仍未精确达到渐近终值。忽略线圈电阻、磁芯损耗、饱和、寄生参数及断电衰减。</p>
    </div>
  );
}
