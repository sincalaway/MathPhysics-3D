import { seniorIdealLcOscillationState } from '../lib/seniorIdealLcOscillation';
import type { AnimationProps } from './types';

const clamp = (value: number | undefined, fallback: number, min: number, max: number) => {
  const number = Number.isFinite(value) ? value as number : fallback;
  return Math.min(max, Math.max(min, number));
};
const format = (value: number, digits = 3) => (Math.abs(value) < 0.0005 ? '0' : value.toFixed(digits).replace('-', '−'));
const energyCurve = (component: 'capacitor' | 'inductor') => {
  const points = Array.from({ length: 65 }, (_, index) => {
    const phase = (2 * Math.PI * index) / 64;
    const energyFraction = component === 'capacitor' ? Math.cos(phase) ** 2 : Math.sin(phase) ** 2;
    const x = 100 + (780 * index) / 64;
    const y = 505 - 64 * energyFraction;
    return `${index === 0 ? 'M' : 'L'}${x.toFixed(2)} ${y.toFixed(2)}`;
  });
  return points.join(' ');
};

export default function SeniorIdealLcOscillationAnimation({ params, progress }: AnimationProps) {
  const inductanceH = clamp(params.inductanceH, 2, 0.5, 4);
  const capacitanceF = clamp(params.capacitanceF, 0.005, 0.001, 0.01);
  const initialChargeC = clamp(params.initialChargeC, 0.02, 0.005, 0.04);
  const normalizedProgress = Math.min(1, Math.max(0, Number.isFinite(progress) ? progress : 0));
  const state = seniorIdealLcOscillationState(inductanceH, capacitanceF, initialChargeC, normalizedProgress);
  const chargeIsZero = Math.abs(state.chargeFraction) < 1e-12;
  const positiveTopPlate = state.chargeC >= 0;
  const positiveChargeLabel = chargeIsZero ? '0' : positiveTopPlate ? '+' : '−';
  const negativeChargeLabel = chargeIsZero ? '0' : positiveTopPlate ? '−' : '+';
  const topPlateClass = chargeIsZero ? 'ideal-lc-plate' : positiveTopPlate ? 'ideal-lc-plate ideal-lc-positive-plate' : 'ideal-lc-plate ideal-lc-negative-plate';
  const bottomPlateClass = chargeIsZero ? 'ideal-lc-plate' : positiveTopPlate ? 'ideal-lc-plate ideal-lc-negative-plate' : 'ideal-lc-plate ideal-lc-positive-plate';
  const currentIsPositive = state.currentA >= 0;
  const curveX = 100 + 780 * normalizedProgress;
  const energyCapY = 505 - 64 * state.capacitorEnergyFraction;
  const energyIndY = 505 - 64 * state.inductorEnergyFraction;
  const phaseFraction = state.phaseRad / Math.PI;
  const phaseText = `${format(phaseFraction, 2)}π`;
  const timeLabel = `${format(state.timeS)} s / ${format(state.periodS)} s`;
  const ariaLabel = `理想 LC 电路一个周期的第 ${format(normalizedProgress * 100, 0)}%：相位 ${phaseText}，时间 ${timeLabel}，电荷 ${format(state.chargeC * 1000)} mC，电流 ${format(state.currentA)} A，电容能量 ${format(state.capacitorEnergyJ)} J，电感能量 ${format(state.inductorEnergyJ)} J，总能量 ${format(state.initialEnergyJ)} J`;

  return (
    <div className="senior-ideal-lc-stage" role="region" tabIndex={0} data-testid="senior-ideal-lc-oscillation-2d" data-time-s={state.timeS.toFixed(6)} data-period-s={state.periodS.toFixed(6)} data-charge-c={state.chargeC.toFixed(6)} data-current-a={state.currentA.toFixed(6)} data-capacitor-energy-j={state.capacitorEnergyJ.toFixed(6)} data-inductor-energy-j={state.inductorEnergyJ.toFixed(6)} data-energy-balance-error-j={state.energyBalanceErrorJ.toFixed(9)} data-power-balance-error-w={state.powerBalanceErrorW.toFixed(9)} aria-label="理想串联LC闭合电路，一个周期的电荷、电流与能量振荡；可横向滚动，聚焦后使用左右方向键查看">
      <svg className="senior-ideal-lc-svg" viewBox="0 0 980 575" role="img" aria-label={ariaLabel}>
        <defs>
          <marker id="ideal-lc-current-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="#70d8c0" /></marker>
          <marker id="ideal-lc-reference-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#edc879" /></marker>
        </defs>
        <text x="28" y="34" className="senior-ideal-lc-title">理想 LC 闭合振荡 · 无电阻、无外源</text>
        <text x="28" y="60" className="senior-ideal-lc-formula">ω₀=1/√(LC)={format(state.angularFrequencyRadPerS, 3)} rad/s　T=2π/ω₀={format(state.periodS, 3)} s</text>

        <g aria-hidden="true">
          <line data-testid="lc-wire-top" x1="250" y1="145" x2="650" y2="145" className="ideal-lc-wire" />
          <line data-testid="lc-wire-bottom" x1="250" y1="360" x2="650" y2="360" className="ideal-lc-wire" />
          <line data-testid="lc-wire-capacitor-upper" x1="250" y1="145" x2="250" y2="224" className="ideal-lc-wire" />
          <line data-testid="lc-wire-capacitor-lower" x1="250" y1="276" x2="250" y2="360" className="ideal-lc-wire" />
          <line data-testid="lc-wire-inductor-upper" x1="650" y1="145" x2="650" y2="190" className="ideal-lc-wire" />
          <line data-testid="lc-wire-inductor-lower" x1="650" y1="315" x2="650" y2="360" className="ideal-lc-wire" />
          <line data-testid="lc-current-reference" x1="500" y1="105" x2="340" y2="105" className="ideal-lc-reference-arrow" markerEnd="url(#ideal-lc-reference-arrow)" />
          <text x="354" y="91" className="ideal-lc-reference-label">i&gt;0：流入所选 + 极板</text>
          {Math.abs(state.currentA) > 0.0005 && <line data-testid="lc-current-arrow" x1={currentIsPositive ? 485 : 335} y1="126" x2={currentIsPositive ? 335 : 485} y2="126" className="ideal-lc-current-arrow" markerEnd="url(#ideal-lc-current-arrow)" />}
          <text x="492" y="129" className="ideal-lc-small">瞬时方向</text>
          <line data-testid="lc-capacitor-upper-plate" x1="218" y1="224" x2="282" y2="224" className={topPlateClass} />
          <line data-testid="lc-capacitor-lower-plate" x1="218" y1="276" x2="282" y2="276" className={bottomPlateClass} />
          <text data-testid="lc-top-plate-sign" x="288" y="231" className="ideal-lc-charge-sign">{positiveChargeLabel}</text>
          <text data-testid="lc-bottom-plate-sign" x="288" y="283" className="ideal-lc-charge-sign">{negativeChargeLabel}</text>
          <rect data-testid="lc-charge-fill" x="226" y="229" width="48" height="42" rx="4" opacity={0.48 * Math.abs(state.chargeFraction)} className={positiveTopPlate ? 'ideal-lc-charge-fill ideal-lc-charge-positive' : 'ideal-lc-charge-fill ideal-lc-charge-negative'} />
          <text x="194" y="207" className="ideal-lc-small">C={format(capacitanceF * 1000, 2)} mF</text>
          <text x="150" y="254" className="ideal-lc-small">V<tspan baselineShift="sub" fontSize="9">C</tspan>={format(state.capacitorVoltageV)} V</text>
          <path data-testid="lc-inductor-coil" d="M650 190 C622 190 622 215 650 215 C678 215 678 240 650 240 C622 240 622 265 650 265 C678 265 678 290 650 290 C622 290 622 315 650 315" className="ideal-lc-coil" />
          <text x="692" y="234" className="ideal-lc-small">L={format(inductanceH, 2)} H</text>
          <text x="692" y="258" className="ideal-lc-small">V<tspan baselineShift="sub" fontSize="9">L</tspan>={format(state.inductorVoltageV)} V</text>
          <text x="355" y="191" className="ideal-lc-equation">q(t)=q₀ cos(ω₀t)</text>
          <text x="355" y="215" className="ideal-lc-equation">i(t)=dq/dt=−ω₀q₀ sin(ω₀t)</text>
          <text x="352" y="320" className="ideal-lc-small">q₀={format(initialChargeC * 1000, 2)} mC；正电流参考方向流入上方所选正极板</text>
          <text x="352" y="340" className="ideal-lc-small">V<tspan baselineShift="sub" fontSize="9">C</tspan>+V<tspan baselineShift="sub" fontSize="9">L</tspan>=0；电流箭头随 i 的正负改变</text>
        </g>

        <g aria-hidden="true">
          <text x="28" y="416" className="senior-ideal-lc-subtitle">一个周期内的能量交换（相对总能量）</text>
          <line x1="100" y1="505" x2="880" y2="505" className="ideal-lc-axis" />
          <line x1="100" y1="440" x2="100" y2="505" className="ideal-lc-axis" />
          <line x1="100" y1="441" x2="880" y2="441" className="ideal-lc-guide" />
          <text x="72" y="447" className="ideal-lc-axis-label">1</text><text x="80" y="510" className="ideal-lc-axis-label">0</text>
          <path data-testid="lc-capacitor-energy-curve" d={energyCurve('capacitor')} className="ideal-lc-capacitor-curve" />
          <path data-testid="lc-inductor-energy-curve" d={energyCurve('inductor')} className="ideal-lc-inductor-curve" />
          <line data-testid="lc-energy-cursor" x1={curveX} y1="436" x2={curveX} y2="510" className="ideal-lc-cursor" />
          <circle data-testid="lc-capacitor-energy-point" cx={curveX} cy={energyCapY} r="5" className="ideal-lc-capacitor-point" />
          <circle data-testid="lc-inductor-energy-point" cx={curveX} cy={energyIndY} r="5" className="ideal-lc-inductor-point" />
          <text x="105" y="532" className="ideal-lc-axis-label">0</text><text x="475" y="532" className="ideal-lc-axis-label">T/2</text><text x="850" y="532" className="ideal-lc-axis-label">T</text>
          <line x1="664" y1="404" x2="688" y2="404" className="ideal-lc-capacitor-curve" /><text x="695" y="408" className="ideal-lc-legend-capacitor">U<tspan baselineShift="sub" fontSize="9">C</tspan>/U₀</text>
          <line x1="775" y1="404" x2="799" y2="404" className="ideal-lc-inductor-curve" /><text x="806" y="408" className="ideal-lc-legend-inductor">U<tspan baselineShift="sub" fontSize="9">L</tspan>/U₀</text>
        </g>
      </svg>

      <div className="senior-ideal-lc-readouts">
        <div><span>一个周期内的模型时间 t</span><strong data-testid="lc-time">{timeLabel}</strong></div>
        <div><span>相位 φ=ω₀t</span><strong data-testid="lc-phase">{phaseText}</strong></div>
        <div><span>电荷 q</span><strong data-testid="lc-charge">{format(state.chargeC * 1000)} mC</strong></div>
        <div><span>电流 i=dq/dt</span><strong data-testid="lc-current">{format(state.currentA)} A</strong></div>
        <div><span>电容能量 U<sub>C</sub></span><strong data-testid="lc-capacitor-energy">{format(state.capacitorEnergyJ)} J（{format(state.capacitorEnergyFraction * 100, 1)}%）</strong></div>
        <div><span>电感能量 U<sub>L</sub></span><strong data-testid="lc-inductor-energy">{format(state.inductorEnergyJ)} J（{format(state.inductorEnergyFraction * 100, 1)}%）</strong></div>
        <div><span>总能量 U₀</span><strong data-testid="lc-total-energy">{format(state.initialEnergyJ)} J</strong></div>
        <div><span>瞬时能量误差</span><strong data-testid="lc-energy-error">{format(state.energyBalanceErrorJ, 6)} J</strong></div>
      </div>
      <p className="senior-ideal-lc-note">进度 0–100% 映射模型时间 t=0–T；播放速度只控制演示节奏，不是物理时间。理想模型满足 U<sub>C</sub>+U<sub>L</sub>=U₀；不含电阻、阻尼、外源驱动、寄生参数或能量耗散。</p>
    </div>
  );
}
