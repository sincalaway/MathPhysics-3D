import { seniorUnderdampedSeriesRlcState } from '../lib/seniorUnderdampedSeriesRlc';
import type { AnimationProps } from './types';

const clamp = (value: number | undefined, fallback: number, min: number, max: number) => {
  const number = Number.isFinite(value) ? value as number : fallback;
  return Math.min(max, Math.max(min, number));
};
const format = (value: number, digits = 3) => (Math.abs(value) < 0.5 * 10 ** -digits ? '0' : value.toFixed(digits).replace('-', '−'));
const normalizedProgress = (value: number) => Math.min(1, Math.max(0, Number.isFinite(value) ? value : 0));

function curvePath(
  component: 'charge' | 'current' | 'capacitor' | 'inductor' | 'dissipated',
  values: { inductanceH: number; capacitanceF: number; resistanceOhm: number; initialChargeC: number },
) {
  return Array.from({ length: 161 }, (_, index) => {
    const progress = index / 160;
    const state = seniorUnderdampedSeriesRlcState(values.inductanceH, values.capacitanceF, values.resistanceOhm, values.initialChargeC, progress);
    const x = 100 + (780 * index) / 160;
    const y = component === 'charge' ? 407 - 44 * state.chargeFraction
      : component === 'current' ? 407 - 44 * state.currentFraction
        : 582 - 58 * (component === 'capacitor' ? state.capacitorEnergyFraction
          : component === 'inductor' ? state.inductorEnergyFraction : state.dissipatedEnergyFraction);
    return `${index === 0 ? 'M' : 'L'}${x.toFixed(2)} ${y.toFixed(2)}`;
  }).join(' ');
}

export default function SeniorUnderdampedSeriesRlcOscillationAnimation({ params, progress }: AnimationProps) {
  const inductanceH = clamp(params.inductanceH, 0.01, 0.01, 0.1);
  const capacitanceF = clamp(params.capacitanceF, 0.0001, 0.00001, 0.0001);
  const resistanceOhm = clamp(params.resistanceOhm, 2, 0.1, 5);
  const initialChargeC = clamp(params.initialChargeC, 0.005, 0.001, 0.01);
  const normalized = normalizedProgress(progress);
  const values = { inductanceH, capacitanceF, resistanceOhm, initialChargeC };
  const state = seniorUnderdampedSeriesRlcState(inductanceH, capacitanceF, resistanceOhm, initialChargeC, normalized);
  const cursorX = 100 + 780 * normalized;
  const actualCurrentIsPositive = state.currentA > 0;
  const showActualCurrent = Math.abs(state.currentA) > 0.0005;
  const phaseText = `${format(state.phaseRad / Math.PI, 2)}π`;
  const ariaLabel = `欠阻尼串联 RLC 自由响应第 ${format(normalized * 100, 0)}%：模型时间 ${format(state.timeS, 6)} 秒，相位 ${phaseText}，阻尼振荡角频率 ${format(state.dampedAngularFrequencyRadPerS, 3)} rad/s，电荷 ${format(state.chargeC * 1000)} mC，电流 ${format(state.currentA)} A，电容能量 ${format(state.capacitorEnergyJ, 6)} J，电感能量 ${format(state.inductorEnergyJ, 6)} J，电阻累计耗散 ${format(state.dissipatedEnergyJ, 6)} J`;

  return (
    <div className="senior-underdamped-rlc-stage" role="region" tabIndex={0} data-testid="senior-underdamped-series-rlc-oscillation-2d" data-time-s={state.timeS.toFixed(9)} data-period-s={state.dampedPeriodS.toFixed(9)} data-charge-c={state.chargeC.toFixed(9)} data-current-a={state.currentA.toFixed(9)} data-capacitor-energy-j={state.capacitorEnergyJ.toFixed(9)} data-inductor-energy-j={state.inductorEnergyJ.toFixed(9)} data-stored-energy-j={state.storedEnergyJ.toFixed(9)} data-dissipated-energy-j={state.dissipatedEnergyJ.toFixed(9)} data-energy-balance-error-j={state.energyBalanceErrorJ.toFixed(12)} data-power-balance-error-w={state.powerBalanceErrorW.toFixed(9)} aria-label="欠阻尼串联 RLC 自由振荡图，可横向滚动；聚焦后使用左右方向键查看">
      <svg className="senior-underdamped-rlc-svg" viewBox="0 0 980 655" role="img" aria-label={ariaLabel}>
        <text x="28" y="34" className="senior-underdamped-rlc-title">欠阻尼串联 RLC 自由振荡 · 无外源</text>
        <text x="28" y="60" className="senior-underdamped-rlc-formula">γ=R/(2L)={format(state.dampingRatePerS, 3)} s⁻¹　ωd=√(1/LC−γ²)={format(state.dampedAngularFrequencyRadPerS, 3)} rad/s</text>

        <g aria-hidden="true">
          <line x1="250" y1="142" x2="390" y2="142" className="senior-rlc-wire" />
          <path d="M390 142 L408 142 L420 122 L438 162 L456 122 L474 162 L492 142 L510 142" className="senior-rlc-resistor" />
          <line x1="510" y1="142" x2="650" y2="142" className="senior-rlc-wire" />
          <line x1="650" y1="142" x2="650" y2="176" className="senior-rlc-wire" />
          <path d="M650 176 C620 176 620 200 650 200 C680 200 680 224 650 224 C620 224 620 248 650 248 C680 248 680 272 650 272 C620 272 620 296 650 296" className="senior-rlc-coil" />
          <line x1="650" y1="296" x2="650" y2="334" className="senior-rlc-wire" />
          <line x1="650" y1="334" x2="250" y2="334" className="senior-rlc-wire" />
          <line x1="250" y1="142" x2="250" y2="207" className="senior-rlc-wire" />
          <line x1="219" y1="207" x2="281" y2="207" className={state.chargeC >= 0 ? 'senior-rlc-plate senior-rlc-positive' : 'senior-rlc-plate senior-rlc-negative'} />
          <line x1="219" y1="259" x2="281" y2="259" className={state.chargeC >= 0 ? 'senior-rlc-plate senior-rlc-negative' : 'senior-rlc-plate senior-rlc-positive'} />
          <line x1="250" y1="259" x2="250" y2="334" className="senior-rlc-wire" />
          <text x="288" y="212" className="senior-rlc-sign">{Math.abs(state.chargeC) < 1e-12 ? '0' : state.chargeC >= 0 ? '+' : '−'}</text>
          <text x="288" y="264" className="senior-rlc-sign">{Math.abs(state.chargeC) < 1e-12 ? '0' : state.chargeC >= 0 ? '−' : '+'}</text>
          <text x="298" y="236" className="senior-rlc-small">C={format(capacitanceF * 1e6, 1)} μF</text>
          <text x="428" y="107" className="senior-rlc-small">R={format(resistanceOhm, 1)} Ω</text>
          <text x="692" y="213" className="senior-rlc-small">L={format(inductanceH * 1000, 1)} mH</text>
          <text x="684" y="237" className="senior-rlc-small">V<tspan baselineShift="sub" fontSize="9">L</tspan>={format(state.inductorVoltageV)} V</text>
          <line x1="548" y1="362" x2="456" y2="362" className="senior-rlc-reference" />
          <path d="M456 362 L466 356 L466 368 Z" className="senior-rlc-reference-head" />
          <text x="470" y="383" className="senior-rlc-reference-label">参考 i=dq/dt：流入上方正极板</text>
          {showActualCurrent && <>
            <line x1={actualCurrentIsPositive ? 548 : 430} y1="334" x2={actualCurrentIsPositive ? 430 : 548} y2="334" className="senior-rlc-current" />
            <path d={actualCurrentIsPositive ? 'M430 334 L440 328 L440 340 Z' : 'M548 334 L538 328 L538 340 Z'} className="senior-rlc-current-head" />
          </>}
          <text x="80" y="169" className="senior-rlc-equation">q(0)=Q₀，i(0)=0</text>
          <text x="80" y="194" className="senior-rlc-equation">q(t)=Q₀e⁻ᵞᵗ[cos(ωdt)+(γ/ωd)sin(ωdt)]</text>
          <text x="80" y="218" className="senior-rlc-equation">i(t)=−Q₀ω₀²/ωd · e⁻ᵞᵗ sin(ωdt)</text>
          <text x="80" y="242" className="senior-rlc-small">欠阻尼条件：γ²&lt;1/(LC)；电阻通过焦耳热带走能量</text>
        </g>

        <g aria-hidden="true">
          <text x="28" y="420" className="senior-rlc-subtitle">归一化电荷与电流（横轴：0–5 个阻尼周期）</text>
          <line x1="100" y1="407" x2="880" y2="407" className="senior-rlc-axis" />
          <line x1="100" y1="360" x2="100" y2="454" className="senior-rlc-axis" />
          <line x1="100" y1="363" x2="880" y2="363" className="senior-rlc-guide" />
          <line x1="100" y1="451" x2="880" y2="451" className="senior-rlc-guide" />
          <text x="76" y="368" className="senior-rlc-axis-label">+1</text><text x="82" y="411" className="senior-rlc-axis-label">0</text><text x="76" y="455" className="senior-rlc-axis-label">−1</text>
          <path data-testid="rlc-charge-curve" d={curvePath('charge', values)} className="senior-rlc-charge-curve" />
          <path data-testid="rlc-current-curve" d={curvePath('current', values)} className="senior-rlc-current-curve" />
          <line data-testid="rlc-wave-cursor" x1={cursorX} y1="356" x2={cursorX} y2="458" className="senior-rlc-cursor" />
          <text x="100" y="474" className="senior-rlc-axis-label">0</text><text x="252" y="474" className="senior-rlc-axis-label">T<tspan baselineShift="sub" fontSize="8">d</tspan></text><text x="470" y="474" className="senior-rlc-axis-label">2.5T<tspan baselineShift="sub" fontSize="8">d</tspan></text><text x="850" y="474" className="senior-rlc-axis-label">5T<tspan baselineShift="sub" fontSize="8">d</tspan></text>
          <line x1="574" y1="385" x2="598" y2="385" className="senior-rlc-charge-curve" /><text x="605" y="389" className="senior-rlc-legend-charge">q/Q₀</text>
          <line x1="682" y1="385" x2="706" y2="385" className="senior-rlc-current-curve" /><text x="713" y="389" className="senior-rlc-legend-current">i/I包络</text>

          <text x="28" y="512" className="senior-rlc-subtitle">储能与累计电阻耗散（相对初始能量 U₀）</text>
          <line x1="100" y1="582" x2="880" y2="582" className="senior-rlc-axis" />
          <line x1="100" y1="518" x2="100" y2="582" className="senior-rlc-axis" />
          <line x1="100" y1="524" x2="880" y2="524" className="senior-rlc-guide" />
          <text x="78" y="529" className="senior-rlc-axis-label">1</text><text x="81" y="587" className="senior-rlc-axis-label">0</text>
          <path data-testid="rlc-capacitor-energy-curve" d={curvePath('capacitor', values)} className="senior-rlc-capacitor-curve" />
          <path data-testid="rlc-inductor-energy-curve" d={curvePath('inductor', values)} className="senior-rlc-inductor-curve" />
          <path data-testid="rlc-dissipated-energy-curve" d={curvePath('dissipated', values)} className="senior-rlc-dissipated-curve" />
          <line data-testid="rlc-energy-cursor" x1={cursorX} y1="516" x2={cursorX} y2="588" className="senior-rlc-cursor" />
          <line x1="445" y1="500" x2="469" y2="500" className="senior-rlc-capacitor-curve" /><text x="476" y="504" className="senior-rlc-legend-capacitor">U<tspan baselineShift="sub" fontSize="8">C</tspan></text>
          <line x1="527" y1="500" x2="551" y2="500" className="senior-rlc-inductor-curve" /><text x="558" y="504" className="senior-rlc-legend-inductor">U<tspan baselineShift="sub" fontSize="8">L</tspan></text>
          <line x1="613" y1="500" x2="637" y2="500" className="senior-rlc-dissipated-curve" /><text x="644" y="504" className="senior-rlc-legend-dissipated">E<tspan baselineShift="sub" fontSize="8">R</tspan></text>
        </g>
      </svg>

      <div className="senior-underdamped-rlc-readouts">
        <div><span>模型时间 t / T<sub>d</sub></span><strong data-testid="rlc-time">{format(state.timeS, 6)} s / {format(state.dampedPeriodS, 6)} s</strong></div>
        <div><span>阻尼比 ζ</span><strong data-testid="rlc-damping-ratio">{format(state.dampingRatio, 4)}</strong></div>
        <div><span>电荷 q</span><strong data-testid="rlc-charge">{format(state.chargeC * 1000)} mC</strong></div>
        <div><span>参考电流 i=dq/dt</span><strong data-testid="rlc-current">{format(state.currentA)} A</strong></div>
        <div><span>电容储能 U<sub>C</sub></span><strong data-testid="rlc-capacitor-energy">{format(state.capacitorEnergyJ, 6)} J</strong></div>
        <div><span>电感储能 U<sub>L</sub></span><strong data-testid="rlc-inductor-energy">{format(state.inductorEnergyJ, 6)} J</strong></div>
        <div><span>当前存储能 U<sub>C</sub>+U<sub>L</sub></span><strong data-testid="rlc-stored-energy">{format(state.storedEnergyJ, 6)} J</strong></div>
        <div><span>电阻累计耗散 E<sub>R</sub></span><strong data-testid="rlc-dissipated-energy">{format(state.dissipatedEnergyJ, 6)} J</strong></div>
      </div>
      <p className="senior-underdamped-rlc-note">进度 0–100% 映射 0–5T<sub>d</sub> 的模型时间；播放速度只控制演示节奏。U<sub>C</sub>+U<sub>L</sub> 随振荡衰减，E<sub>R</sub>=U₀−U<sub>C</sub>−U<sub>L</sub> 为累计耗散，不是瞬时功率；有限 5T<sub>d</sub> 时仍保留非零储能。</p>
    </div>
  );
}
