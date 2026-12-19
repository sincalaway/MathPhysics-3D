import { seniorCriticalOverdampedSeriesRlcState } from '../lib/seniorCriticalOverdampedSeriesRlc';
import type { AnimationProps } from './types';

const clamp = (value: number | undefined, fallback: number, min: number, max: number) => {
  const number = Number.isFinite(value) ? value as number : fallback;
  return Math.min(max, Math.max(min, number));
};
const format = (value: number, digits = 3) => (Math.abs(value) < 0.5 * 10 ** -digits ? '0' : value.toFixed(digits).replace('-', '−'));
const normalizedProgress = (value: number) => Math.min(1, Math.max(0, Number.isFinite(value) ? value : 0));

type CurveComponent = 'charge' | 'current' | 'capacitor' | 'inductor' | 'dissipated';
type CurveValues = { inductanceH: number; capacitanceF: number; dampingRatio: number; initialChargeC: number };

function curvePath(component: CurveComponent, values: CurveValues) {
  return Array.from({ length: 161 }, (_, index) => {
    const progress = index / 160;
    const state = seniorCriticalOverdampedSeriesRlcState(values.inductanceH, values.capacitanceF, values.dampingRatio, values.initialChargeC, progress);
    const x = 100 + (780 * index) / 160;
    const y = component === 'charge' ? 420 - 44 * state.chargeFraction
      : component === 'current' ? 420 - 44 * state.currentFraction
        : 600 - 64 * (component === 'capacitor' ? state.capacitorEnergyFraction
          : component === 'inductor' ? state.inductorEnergyFraction : state.dissipatedEnergyFraction);
    return `${index === 0 ? 'M' : 'L'}${x.toFixed(2)} ${y.toFixed(2)}`;
  }).join(' ');
}

export default function SeniorCriticalOverdampedSeriesRlcAnimation({ params, progress }: AnimationProps) {
  const inductanceH = clamp(params.inductanceH, 0.01, 0.005, 0.05);
  const capacitanceF = clamp(params.capacitanceF, 0.0001, 0.00001, 0.0001);
  const dampingRatio = clamp(params.dampingRatio, 1, 1, 3);
  const initialChargeC = clamp(params.initialChargeC, 0.005, 0.001, 0.01);
  const normalized = normalizedProgress(progress);
  const values: CurveValues = { inductanceH, capacitanceF, dampingRatio, initialChargeC };
  const state = seniorCriticalOverdampedSeriesRlcState(inductanceH, capacitanceF, dampingRatio, initialChargeC, normalized);
  const cursorX = 100 + 780 * normalized;
  const regimeText = state.regime === 'critical' ? '临界阻尼' : '过阻尼';
  const phaseValue = state.regime === 'critical' ? 'α=0' : `α=${format(state.overdampedRatePerS, 3)} rad/s`;
  const ariaLabel = `临界与过阻尼串联 RLC 自由响应第 ${format(normalized * 100, 0)}%：${regimeText}，模型时间 ${format(state.timeS, 6)} 秒，慢衰减时间常数 ${format(state.slowTimeConstantS, 6)} 秒，${phaseValue}，电荷 ${format(state.chargeC * 1000)} mC，电流 ${format(state.currentA)} A，电容能量 ${format(state.capacitorEnergyJ, 6)} J，电感能量 ${format(state.inductorEnergyJ, 6)} J，电阻累计耗散 ${format(state.dissipatedEnergyJ, 6)} J`;
  const showActualCurrent = Math.abs(state.currentA) > 0.0005;

  return (
    <div className="senior-critical-overdamped-rlc-stage" role="region" tabIndex={0} data-testid="senior-critical-overdamped-series-rlc-response-2d" data-regime={state.regime} data-time-s={state.timeS.toFixed(9)} data-slow-time-constant-s={state.slowTimeConstantS.toFixed(9)} data-resistance-ohm={state.resistanceOhm.toFixed(9)} data-charge-c={state.chargeC.toFixed(9)} data-current-a={state.currentA.toFixed(9)} data-capacitor-energy-j={state.capacitorEnergyJ.toFixed(9)} data-inductor-energy-j={state.inductorEnergyJ.toFixed(9)} data-stored-energy-j={state.storedEnergyJ.toFixed(9)} data-dissipated-energy-j={state.dissipatedEnergyJ.toFixed(9)} data-energy-balance-error-j={state.energyBalanceErrorJ.toFixed(12)} data-power-balance-error-w={state.powerBalanceErrorW.toFixed(9)} aria-label="临界与过阻尼串联 RLC 自由响应图，可横向滚动；聚焦后使用左右方向键查看">
      <svg className="senior-critical-overdamped-rlc-svg" viewBox="0 0 1100 690" role="img" aria-label={ariaLabel}>
        <text x="28" y="34" className="senior-critical-overdamped-rlc-title">临界与过阻尼串联 RLC 自由响应 · 无外源</text>
        <text x="28" y="60" className="senior-rlc-equation">γ=R/(2L)={format(state.dampingRatePerS, 2)} s⁻¹　ω₀=1/√(LC)={format(state.undampedAngularFrequencyRadPerS, 2)} rad/s　ζ={format(state.dampingRatio, 2)}</text>
        <text x="28" y="104" className="senior-rlc-equation">Lq″+Rq′+q/C=0；q(0)=Q₀&gt;0，i(0)=dq/dt=0</text>
        <text x="28" y="142" className="senior-rlc-equation">临界 ζ=1：q=Q₀(1+ω₀t)e⁻ω₀ᵗ</text>
        <text x="52" y="164" className="senior-rlc-equation">i=−Q₀ω₀²t e⁻ω₀ᵗ</text>
        <text x="28" y="199" className="senior-rlc-equation">过阻尼 ζ&gt;1：α=√(γ²−ω₀²)</text>
        <text x="52" y="221" className="senior-rlc-equation">q=Q₀e⁻γᵗ[cosh(αt)+(γ/α)sinh(αt)]</text>
        <text x="52" y="243" className="senior-rlc-equation">i=−Q₀ω₀²/α · e⁻γᵗsinh(αt)</text>
        <text x="28" y="278" className="senior-rlc-small">U_C=q²/(2C)，U_L=Li²/2；d(U_C+U_L)/dt=−Ri²</text>
        <text x="28" y="299" className="senior-rlc-small">进度映射 0–5τslow；临界与过阻尼均不发生电荷反向振荡</text>

        <g aria-hidden="true">
          <line x1="760" y1="118" x2="800" y2="118" className="senior-rlc-wire" />
          <path d="M800 118 L815 118 L827 101 L843 135 L859 101 L875 135 L891 101 L907 135 L923 118 L945 118" className="senior-rlc-resistor" />
          <line x1="945" y1="118" x2="1032" y2="118" className="senior-rlc-wire" />
          <line x1="1032" y1="118" x2="1032" y2="145" className="senior-rlc-wire" />
          <path d="M1032 145 C1006 145 1006 164 1032 164 C1058 164 1058 183 1032 183 C1006 183 1006 202 1032 202 C1058 202 1058 221 1032 221 C1006 221 1006 240 1032 240" className="senior-rlc-coil" />
          <line x1="1032" y1="240" x2="1032" y2="276" className="senior-rlc-wire" />
          <line x1="1032" y1="276" x2="760" y2="276" className="senior-rlc-wire" />
          <line x1="760" y1="118" x2="760" y2="173" className="senior-rlc-wire" />
          <line x1="735" y1="173" x2="785" y2="173" className="senior-rlc-plate senior-rlc-positive" />
          <line x1="735" y1="218" x2="785" y2="218" className="senior-rlc-plate senior-rlc-negative" />
          <line x1="760" y1="218" x2="760" y2="276" className="senior-rlc-wire" />
          <text x="790" y="179" className="senior-rlc-sign">+</text>
          <text x="790" y="224" className="senior-rlc-sign">−</text>
          <text x="700" y="201" className="senior-rlc-small">q&gt;0</text>
          <text x="815" y="90" className="senior-rlc-small">R={format(state.resistanceOhm, 2)} Ω</text>
          <text x="1041" y="195" className="senior-rlc-small">L={format(inductanceH * 1000, 2)} mH</text>
          <text x="700" y="247" className="senior-rlc-small">C={format(capacitanceF * 1e6, 2)} μF</text>
          <line x1="830" y1="118" x2="780" y2="118" className="senior-rlc-reference" />
          <path d="M780 118 L790 112 L790 124 Z" className="senior-rlc-reference-head" />
          <text x="795" y="154" className="senior-rlc-reference-label">参考 i=dq/dt：流入正极板</text>
          {showActualCurrent && <>
            <line x1="775" y1="276" x2="835" y2="276" className="senior-rlc-current" />
            <path d="M835 276 L825 270 L825 282 Z" className="senior-rlc-current-head" />
            <text x="842" y="281" className="senior-rlc-reference-label">实际放电方向 i&lt;0</text>
          </>}
        </g>

        <g aria-hidden="true">
          <text x="28" y="355" className="senior-rlc-subtitle">归一化电荷与电流（横轴：0–5τslow）</text>
          <line x1="100" y1="420" x2="880" y2="420" className="senior-rlc-axis" />
          <line x1="100" y1="372" x2="100" y2="468" className="senior-rlc-axis" />
          <line x1="100" y1="376" x2="880" y2="376" className="senior-rlc-guide" />
          <line x1="100" y1="464" x2="880" y2="464" className="senior-rlc-guide" />
          <text x="76" y="381" className="senior-rlc-axis-label">+1</text><text x="82" y="424" className="senior-rlc-axis-label">0</text><text x="76" y="468" className="senior-rlc-axis-label">−1</text>
          <path data-testid="critical-rlc-charge-curve" d={curvePath('charge', values)} className="senior-rlc-charge-curve" />
          <path data-testid="critical-rlc-current-curve" d={curvePath('current', values)} className="senior-rlc-current-curve" />
          <line data-testid="critical-rlc-wave-cursor" x1={cursorX} y1="368" x2={cursorX} y2="472" className="senior-rlc-cursor" />
          <text x="100" y="488" className="senior-rlc-axis-label">0</text><text x="438" y="488" className="senior-rlc-axis-label">2.5τslow</text><text x="850" y="488" className="senior-rlc-axis-label">5τslow</text>
          <line x1="600" y1="346" x2="624" y2="346" className="senior-rlc-charge-curve" /><text x="631" y="350" className="senior-rlc-legend-charge">q/Q₀</text>
          <line x1="705" y1="346" x2="729" y2="346" className="senior-rlc-current-curve" /><text x="736" y="350" className="senior-rlc-legend-current">i/(Q₀ω₀)</text>

          <text x="28" y="532" className="senior-rlc-subtitle">储能与累计电阻耗散（相对初始能量 U₀）</text>
          <line x1="100" y1="600" x2="880" y2="600" className="senior-rlc-axis" />
          <line x1="100" y1="526" x2="100" y2="600" className="senior-rlc-axis" />
          <line x1="100" y1="536" x2="880" y2="536" className="senior-rlc-guide" />
          <text x="78" y="541" className="senior-rlc-axis-label">1</text><text x="81" y="605" className="senior-rlc-axis-label">0</text>
          <path data-testid="critical-rlc-capacitor-energy-curve" d={curvePath('capacitor', values)} className="senior-rlc-capacitor-curve" />
          <path data-testid="critical-rlc-inductor-energy-curve" d={curvePath('inductor', values)} className="senior-rlc-inductor-curve" />
          <path data-testid="critical-rlc-dissipated-energy-curve" d={curvePath('dissipated', values)} className="senior-rlc-dissipated-curve" />
          <line data-testid="critical-rlc-energy-cursor" x1={cursorX} y1="520" x2={cursorX} y2="606" className="senior-rlc-cursor" />
          <line x1="480" y1="514" x2="504" y2="514" className="senior-rlc-capacitor-curve" /><text x="511" y="518" className="senior-rlc-legend-capacitor">U<tspan baselineShift="sub" fontSize="8">C</tspan></text>
          <line x1="562" y1="514" x2="586" y2="514" className="senior-rlc-inductor-curve" /><text x="593" y="518" className="senior-rlc-legend-inductor">U<tspan baselineShift="sub" fontSize="8">L</tspan></text>
          <line x1="648" y1="514" x2="672" y2="514" className="senior-rlc-dissipated-curve" /><text x="679" y="518" className="senior-rlc-legend-dissipated">E<tspan baselineShift="sub" fontSize="8">R</tspan></text>
        </g>
      </svg>

      <div className="senior-critical-overdamped-rlc-readouts">
        <div><span>自由响应类型</span><strong data-testid="critical-rlc-regime">{regimeText}</strong></div>
        <div><span>电阻 R / 临界电阻</span><strong data-testid="critical-rlc-resistance">{format(state.resistanceOhm, 3)} / {format(2 * Math.sqrt(inductanceH / capacitanceF), 3)} Ω</strong></div>
        <div><span>慢衰减时间常数 τslow</span><strong data-testid="critical-rlc-time">{format(state.timeS, 6)} / {format(state.slowTimeConstantS, 6)} s</strong></div>
        <div><span>ζ、γ、α</span><strong data-testid="critical-rlc-damping">{format(state.dampingRatio, 3)}；{format(state.dampingRatePerS, 2)}；{format(state.overdampedRatePerS, 2)} s⁻¹</strong></div>
        <div><span>电荷 q</span><strong data-testid="critical-rlc-charge">{format(state.chargeC * 1000)} mC</strong></div>
        <div><span>参考电流 i=dq/dt</span><strong data-testid="critical-rlc-current">{format(state.currentA)} A</strong></div>
        <div><span>电容 / 电感储能</span><strong data-testid="critical-rlc-stored-components">{format(state.capacitorEnergyJ, 6)} / {format(state.inductorEnergyJ, 6)} J</strong></div>
        <div><span>当前存储能 U<sub>C</sub>+U<sub>L</sub></span><strong data-testid="critical-rlc-stored-energy">{format(state.storedEnergyJ, 6)} J</strong></div>
        <div><span>电阻累计耗散 E<sub>R</sub></span><strong data-testid="critical-rlc-dissipated-energy">{format(state.dissipatedEnergyJ, 6)} J</strong></div>
      </div>
      <p className="senior-critical-overdamped-rlc-note">电阻由 R=2ζ√(L/C) 随阻尼比联动；ζ=1 为临界阻尼，ζ&gt;1 为过阻尼。q 始终保持正值并趋近零，i=dq/dt≤0；U<sub>C</sub>+U<sub>L</sub> 随电阻耗散转为 E<sub>R</sub>=U₀−U<sub>C</sub>−U<sub>L</sub>。进度 0–100% 映射 0–5τ<sub>slow</sub>；有限终点仍有非零尾项。</p>
    </div>
  );
}
