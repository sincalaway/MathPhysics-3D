import { seniorIdealRlDischargingState } from '../lib/seniorIdealRlDischarging';
import type { AnimationProps } from './types';

const GRAPH_X = 650;
const GRAPH_WIDTH = 240;
const GRAPH_BASELINE_Y = 342;
const GRAPH_AMPLITUDE = 86;

const clamp = (value: number | undefined, fallback: number, min: number, max: number) => {
  const number = Number.isFinite(value) ? (value as number) : fallback;
  return Math.max(min, Math.min(max, number));
};

const format = (value: number, digits = 3) => {
  const threshold = 0.5 * 10 ** -digits;
  return (Math.abs(value) < threshold ? 0 : value).toFixed(digits).replace('-', '−');
};

function curvePath(kind: 'current' | 'energy' | 'dissipated') {
  return Array.from({ length: 101 }, (_, index) => {
    const progress = index / 100;
    const tauRatio = 5 * progress;
    const currentFraction = Math.exp(-tauRatio);
    const energyFraction = currentFraction ** 2;
    const fraction = kind === 'current' ? currentFraction : kind === 'energy' ? energyFraction : 1 - energyFraction;
    const x = GRAPH_X + progress * GRAPH_WIDTH;
    const y = GRAPH_BASELINE_Y - fraction * GRAPH_AMPLITUDE;
    return `${index === 0 ? 'M' : 'L'}${x.toFixed(2)} ${y.toFixed(2)}`;
  }).join(' ');
}

export default function SeniorIdealRlDischargingAnimation({ params, progress }: AnimationProps) {
  const resistanceOhm = Math.round(clamp(params.resistanceOhm, 4, 1, 10));
  const inductanceH = clamp(params.inductanceH, 2, 0.5, 4);
  const initialCurrentA = clamp(params.initialCurrentA, 3, 0.5, 5);
  const safeProgress = Math.max(0, Math.min(1, Number.isFinite(progress) ? progress : 0));
  const state = seniorIdealRlDischargingState(resistanceOhm, inductanceH, initialCurrentA, safeProgress);
  const tauRatio = state.timeS / state.timeConstantS;
  const timeLabel = `${format(state.timeS, 3)} s = ${format(tauRatio, 2)}τ`;
  const cursorX = GRAPH_X + safeProgress * GRAPH_WIDTH;
  const currentY = GRAPH_BASELINE_Y - state.currentFraction * GRAPH_AMPLITUDE;
  const energyY = GRAPH_BASELINE_Y - state.energyFraction * GRAPH_AMPLITUDE;
  const dissipatedFraction = state.dissipatedEnergyJ / state.initialEnergyJ;
  const dissipatedY = GRAPH_BASELINE_Y - dissipatedFraction * GRAPH_AMPLITUDE;
  const barWidth = 190;
  const currentVisible = state.currentA > 0;

  return (
    <div
      className="senior-physics-stage senior-ideal-rl-discharging-stage"
      role="region"
      tabIndex={0}
      aria-label="理想串联RL电路断电暂态示意图：电源已断开，电阻与电感仍构成闭合回路，可横向滚动查看；聚焦后使用左右方向键"
      data-testid="senior-ideal-rl-discharging-2d"
      data-time-constant-s={state.timeConstantS.toFixed(6)}
      data-time-s={state.timeS.toFixed(6)}
      data-tau-ratio={tauRatio.toFixed(6)}
      data-initial-current-a={state.initialCurrentA.toFixed(6)}
      data-current-a={state.currentA.toFixed(6)}
      data-current-fraction={state.currentFraction.toFixed(9)}
      data-resistor-voltage-v={state.resistorVoltageV.toFixed(6)}
      data-inductor-voltage-v={state.inductorVoltageV.toFixed(6)}
      data-induced-emf-v={state.inducedEmfV.toFixed(6)}
      data-initial-energy-j={state.initialEnergyJ.toFixed(6)}
      data-inductor-energy-j={state.inductorEnergyJ.toFixed(6)}
      data-energy-fraction={state.energyFraction.toFixed(9)}
      data-dissipated-energy-j={state.dissipatedEnergyJ.toFixed(6)}
      data-power-balance-error-w={format(state.powerBalanceErrorW, 9)}
      data-energy-balance-error-j={format(state.energyBalanceErrorJ, 9)}
    >
      <svg
        className="senior-physics-svg senior-ideal-rl-discharging-svg"
        viewBox="0 0 930 430"
        role="img"
        aria-label={`理想串联RL断电：电源已断开而R、L闭合；时间 ${timeLabel}，电流 ${format(state.currentA)} 安，电感被动端电压 ${format(state.inductorVoltageV)} 伏，续流感应电动势 ${format(state.inducedEmfV)} 伏，剩余储能 ${format(state.inductorEnergyJ)} 焦耳，电阻已耗散 ${format(state.dissipatedEnergyJ)} 焦耳`}
      >
        <defs>
          <marker id="ideal-rl-discharge-current-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0 0L10 5L0 10z" fill="#70d8c0" />
          </marker>
        </defs>
        <text x="24" y="28" className="senior-physics-title">理想串联 RL · 电源断开后的续流</text>
        <text x="26" y="50" className="senior-physics-small">电源已隔离 · R、L 保持闭合 · 初始电流 I₀ 连续衰减</text>

        <line x1="74" y1="89" x2="210" y2="89" className="ideal-rl-discharge-wire" />
        <line x1="74" y1="89" x2="74" y2="272" className="ideal-rl-discharge-wire" />
        <line x1="74" y1="272" x2="556" y2="272" className="ideal-rl-discharge-wire" />
        <line x1="556" y1="89" x2="556" y2="272" className="ideal-rl-discharge-wire" />
        <line x1="354" y1="89" x2="417" y2="89" className="ideal-rl-discharge-wire" />
        <line x1="521" y1="89" x2="556" y2="89" className="ideal-rl-discharge-wire" />
        <polyline points="210,89 226,71 242,107 258,71 274,107 290,71 306,107 322,71 338,107 354,89" className="ideal-rl-discharge-resistor" />
        <text x="250" y="62" className="senior-physics-small">R={format(resistanceOhm, 0)} Ω</text>
        {currentVisible && <line x1="112" y1="89" x2="184" y2="89" className="ideal-rl-discharge-current" strokeWidth={1.5 + 2 * state.currentFraction} markerEnd="url(#ideal-rl-discharge-current-arrow)" data-testid="rl-discharge-current-arrow" />}
        <text x="121" y="72" className="senior-physics-small">I(t) →</text>

        <path d="M417 89 C417 57 443 57 443 89 C443 57 469 57 469 89 C469 57 495 57 495 89 C495 57 521 57 521 89" className="ideal-rl-discharge-inductor" data-testid="rl-discharge-inductor-coil" />
        <text x="449" y="51" className="senior-physics-small">L={format(inductanceH, 2)} H</text>
        <text x="400" y="126" className="ideal-rl-discharge-polarity">+</text>
        <text x="520" y="126" className="ideal-rl-discharge-polarity">−</text>
        <text x="386" y="146" className="ideal-rl-discharge-formula">V_L=L dI/dt</text>
        <text x="386" y="165" className="senior-physics-caption">被动参考：V_L={format(state.inductorVoltageV)} V</text>
        <text x="228" y="142" className="ideal-rl-discharge-formula">L dI/dt + RI = 0</text>
        <text x="228" y="163" className="senior-physics-caption">ε_ind=−L dI/dt，与 I 同向</text>
        <text x="27" y="218" className="senior-physics-small">闭合续流回路</text>

        <text x="27" y="315" className="senior-physics-small">τ=L/R={format(state.timeConstantS, 3)} s</text>
        <text x="27" y="340" className="senior-physics-small">I₀={format(initialCurrentA, 2)} A · U₀={format(state.initialEnergyJ)} J</text>
        <text x="27" y="382" className="senior-physics-small">剩余储能 U_L/U₀</text>
        <rect x="180" y="368" width={barWidth} height="14" rx="3" className="ideal-rl-discharge-energy-track" />
        <rect x="180" y="368" width={barWidth * state.energyFraction} height="14" rx="3" className="ideal-rl-discharge-energy-fill" data-testid="rl-discharge-energy-fill" />
        <text x="27" y="410" className="senior-physics-small">电阻耗散 Q_R/U₀</text>
        <rect x="180" y="396" width={barWidth} height="14" rx="3" className="ideal-rl-discharge-energy-track" />
        <rect x="180" y="396" width={barWidth * dissipatedFraction} height="14" rx="3" className="ideal-rl-discharge-heat-fill" data-testid="rl-discharge-heat-fill" />

        <text x="650" y="53" className="senior-physics-small">归一化衰减曲线（横轴 t/τ）</text>
        <line x1={GRAPH_X} y1="256" x2={GRAPH_X} y2={GRAPH_BASELINE_Y} className="ideal-rl-discharge-graph-axis" />
        <line x1={GRAPH_X} y1={GRAPH_BASELINE_Y} x2={GRAPH_X + GRAPH_WIDTH} y2={GRAPH_BASELINE_Y} className="ideal-rl-discharge-graph-axis" />
        <line x1={GRAPH_X} y1="256" x2={GRAPH_X + GRAPH_WIDTH} y2="256" className="ideal-rl-discharge-graph-guide" />
        <text x="628" y="261" className="senior-physics-caption">1</text>
        <text x="628" y="347" className="senior-physics-caption">0</text>
        {[1, 2, 3, 4, 5].map((tick) => {
          const x = GRAPH_X + (tick / 5) * GRAPH_WIDTH;
          return <g key={tick}><line x1={x} y1={GRAPH_BASELINE_Y} x2={x} y2="350" className="ideal-rl-discharge-graph-axis" /><text x={x - 4} y="366" className="senior-physics-caption">{tick}</text></g>;
        })}
        <path d={curvePath('current')} className="ideal-rl-discharge-current-curve" data-testid="rl-discharge-current-curve" />
        <path d={curvePath('energy')} className="ideal-rl-discharge-energy-curve" data-testid="rl-discharge-energy-curve" />
        <path d={curvePath('dissipated')} className="ideal-rl-discharge-heat-curve" data-testid="rl-discharge-heat-curve" />
        <line x1={cursorX} y1="252" x2={cursorX} y2="349" className="ideal-rl-discharge-cursor" />
        <circle cx={cursorX} cy={currentY} r="4" className="ideal-rl-discharge-current-point" data-testid="rl-discharge-current-point" />
        <circle cx={cursorX} cy={energyY} r="4" className="ideal-rl-discharge-energy-point" data-testid="rl-discharge-energy-point" />
        <circle cx={cursorX} cy={dissipatedY} r="4" className="ideal-rl-discharge-heat-point" data-testid="rl-discharge-heat-point" />
        <text x="650" y="391" className="ideal-rl-discharge-legend-current">I/I₀</text>
        <text x="700" y="391" className="ideal-rl-discharge-legend-energy">U_L/U₀</text>
        <text x="770" y="391" className="ideal-rl-discharge-legend-heat">Q_R/U₀</text>
        <text x="843" y="391" className="senior-physics-caption">t/τ={format(tauRatio, 2)}</text>
        <text x="650" y="414" className="senior-physics-caption">5τ 时仍有 0.674% I₀；剩余储能约 0.00454% U₀。</text>
      </svg>
      <div className="senior-physics-readouts ideal-rl-discharge-readouts" aria-live="polite">
        <div><span>物理时间 t</span><strong data-testid="rl-discharge-time">{timeLabel}</strong></div>
        <div><span>时间常数 τ=L/R</span><strong data-testid="rl-discharge-time-constant">{format(state.timeConstantS, 3)} s</strong></div>
        <div><span>电流 I(t)</span><strong data-testid="rl-discharge-current">{format(state.currentA)} A</strong></div>
        <div><span>电阻电压 V_R</span><strong data-testid="rl-discharge-resistor-voltage">{format(state.resistorVoltageV)} V</strong></div>
        <div><span>电感端电压 V_L（被动参考）</span><strong data-testid="rl-discharge-inductor-voltage">{format(state.inductorVoltageV)} V</strong></div>
        <div><span>续流感应电动势 ε_ind</span><strong data-testid="rl-discharge-induced-emf">{format(state.inducedEmfV)} V</strong></div>
        <div><span>电感剩余储能 U_L</span><strong data-testid="rl-discharge-inductor-energy">{format(state.inductorEnergyJ)} J</strong></div>
        <div><span>电阻累计耗散 Q_R</span><strong data-testid="rl-discharge-dissipated-energy">{format(state.dissipatedEnergyJ)} J</strong></div>
        <div><span>储能与耗散之和误差</span><strong data-testid="rl-discharge-energy-balance-error">{format(state.energyBalanceErrorJ, 9)} J</strong></div>
      </div>
      <p className="senior-physics-note">电源切出后，R、L 仍处在闭合回路中，I₀ 连续并按 I(t)=I₀e^(−t/τ) 衰减。采用被动符号约定时 V_L=L dI/dt=−RI；续流感应电动势 ε_ind=−L dI/dt=RI，与电流同向。U_L=½LI²，电阻耗散 Q_R=U₀−U_L；有限的 5τ 进度仍保留指数尾项，不表示电流或储能严格归零。</p>
    </div>
  );
}
