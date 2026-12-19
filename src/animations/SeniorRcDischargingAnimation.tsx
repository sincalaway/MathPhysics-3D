import { seniorRcDischargingState } from '../lib/seniorRcDischarging';
import type { AnimationProps } from './types';

const clamp = (value: number | undefined, fallback: number, min: number, max: number) => {
  const n = Number.isFinite(value) ? (value as number) : fallback;
  return Math.min(max, Math.max(min, n));
};
const format = (value: number, digits = 3) => (Math.abs(value) < 0.0005 ? '0' : value.toFixed(digits).replace('-', '−'));
const curvePath = (fn: (fraction: number) => number, x0: number, y0: number, width: number, height: number) =>
  Array.from({ length: 101 }, (_, index) => {
    const fraction = index / 100;
    const x = x0 + fraction * width;
    const y = y0 + (1 - fn(fraction * 5)) * height;
    return `${index === 0 ? 'M' : 'L'}${x.toFixed(2)},${y.toFixed(2)}`;
  }).join(' ');

export default function SeniorRcDischargingAnimation({ params, progress }: AnimationProps) {
  const resistanceOhm = clamp(params.resistanceOhm, 1_000, 100, 10_000);
  const capacitanceF = clamp(params.capacitanceF, 0.001, 0.0001, 0.01);
  const initialVoltageV = clamp(params.initialVoltageV, 10, 1, 24);
  const state = seniorRcDischargingState(resistanceOhm, capacitanceF, initialVoltageV, Math.min(1, Math.max(0, progress)));
  const timeLabel = `${format(state.timeS, 3)} s = ${format(state.timeS / state.timeConstantS, 2)}τ`;
  const plotX = 350;
  const plotWidth = 385;
  const normalizedTime = state.timeS / state.timeConstantS;
  const cursorX = plotX + (normalizedTime / 5) * plotWidth;
  const stageData = {
    'data-time-s': state.timeS.toFixed(9),
    'data-time-constant-s': state.timeConstantS.toFixed(9),
    'data-charge-c': state.chargeC.toFixed(12),
    'data-capacitor-voltage-v': state.capacitorVoltageV.toFixed(12),
    'data-discharge-current-a': state.dischargeCurrentA.toFixed(12),
    'data-stored-energy-j': state.storedEnergyJ.toFixed(12),
    'data-dissipated-energy-j': state.dissipatedEnergyJ.toFixed(12),
    'data-resistor-power-w': state.resistorPowerW.toFixed(12),
    'data-energy-balance-error-j': state.energyBalanceErrorJ.toFixed(12),
    'data-power-balance-error-w': state.powerBalanceErrorW.toFixed(12),
  };

  return (
    <div className="senior-physics-stage rc-discharging-stage" role="region" tabIndex={0} data-testid="senior-rc-discharging-2d" aria-label="理想单电阻 RC 电容放电动画；可横向滚动，聚焦后使用左右方向键查看" {...stageData}>
      <svg className="senior-physics-svg" viewBox="0 0 760 390" role="img" aria-label={`RC 放电电路：时间 ${timeLabel}，电容电压 ${format(state.capacitorVoltageV)} V，放电电流 ${format(state.dischargeCurrentA * 1000)} mA，电容储能 ${format(state.storedEnergyJ * 1000)} mJ`}>
        <defs>
          <marker id="rc-discharge-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#70d8c0" /></marker>
        </defs>
        <text x="24" y="30" className="senior-physics-title">理想 RC 电容放电 · 无电源闭合回路</text>

        <line data-testid="rc-discharge-wire-top" x1="90" y1="125" x2="280" y2="125" stroke="#d9e2ec" strokeWidth="4" />
        <line data-testid="rc-discharge-wire-left-upper" x1="90" y1="125" x2="90" y2="145" stroke="#d9e2ec" strokeWidth="4" />
        <line data-testid="rc-discharge-wire-left-lower" x1="90" y1="245" x2="90" y2="260" stroke="#d9e2ec" strokeWidth="4" />
        <line data-testid="rc-discharge-wire-bottom" x1="90" y1="260" x2="280" y2="260" stroke="#d9e2ec" strokeWidth="4" />
        <line data-testid="rc-discharge-wire-capacitor-upper" x1="280" y1="125" x2="280" y2="165" stroke="#70d8c0" strokeWidth="4" />
        <line data-testid="rc-discharge-wire-capacitor-lower" x1="280" y1="225" x2="280" y2="260" stroke="#70d8c0" strokeWidth="4" />
        <polyline data-testid="rc-discharge-resistor" points="90,145 72,155 108,165 72,175 108,185 72,195 108,205 72,215 108,225 90,245" fill="none" stroke="#e39b63" strokeWidth="4" />
        <text x="28" y="198" className="senior-physics-small">R={format(resistanceOhm, 0)} Ω</text>
        <line data-testid="rc-discharge-capacitor-upper-plate" x1="245" y1="165" x2="315" y2="165" stroke="#70d8c0" strokeWidth="5" />
        <line data-testid="rc-discharge-capacitor-lower-plate" x1="245" y1="225" x2="315" y2="225" stroke="#70d8c0" strokeWidth="5" />
        <text x="258" y="158" className="senior-physics-small" fill="#f5b36a">+</text>
        <text x="258" y="249" className="senior-physics-small" fill="#8ab4ff">−</text>
        <text x="320" y="160" className="senior-physics-small">C={format(capacitanceF * 1000, 3)} mF</text>
        <text x="320" y="180" className="senior-physics-small">V₀={format(initialVoltageV, 0)} V</text>
        <line data-testid="rc-discharge-current-arrow" x1="250" y1="105" x2="150" y2="105" stroke="#70d8c0" strokeWidth="3" markerEnd="url(#rc-discharge-arrow)" />
        <text x="160" y="91" className="senior-physics-small">I<tspan baselineShift="sub" fontSize="8">d</tspan>(t) ←</text>
        <text x="22" y="292" className="senior-physics-caption">无电源；+→R→− 为正放电电流</text>
        <text x="22" y="310" className="senior-physics-caption">极板符号透明度表示 |q|/Q₀</text>
        <text x="22" y="328" className="senior-physics-caption">图示不按器件尺寸或电流比例绘制</text>

        <text x="350" y="58" className="senior-physics-small">电荷、电压与电流相对量</text>
        <line x1={plotX} y1="90" x2={plotX} y2="205" stroke="#9ca9b9" strokeWidth="1.5" />
        <line x1={plotX} y1="205" x2={plotX + plotWidth} y2="205" stroke="#9ca9b9" strokeWidth="1.5" />
        <path d={curvePath((x) => Math.exp(-x), plotX, 90, plotWidth, 115)} fill="none" stroke="#70d8c0" strokeWidth="3" />
        <text x="354" y="84" className="senior-physics-tiny">q/Q₀ = Vc/V₀ = Id/I₀</text>
        {[0, 1, 2, 3, 4, 5].map((tick) => {
          const x = plotX + (tick / 5) * plotWidth;
          return <g key={`charge-tick-${tick}`}><line x1={x} y1="205" x2={x} y2="210" stroke="#9ca9b9" /><text x={x} y="224" textAnchor="middle" className="senior-physics-tiny">{tick}τ</text></g>;
        })}
        <line data-testid="rc-discharge-cursor-charge" x1={cursorX} y1="90" x2={cursorX} y2="205" stroke="#f5b36a" strokeWidth="1.5" strokeDasharray="4 4" />

        <text x="350" y="258" className="senior-physics-small">电容储能与电阻累计耗散（相对 U₀）</text>
        <line x1={plotX} y1="276" x2={plotX} y2="360" stroke="#9ca9b9" strokeWidth="1.5" />
        <line x1={plotX} y1="360" x2={plotX + plotWidth} y2="360" stroke="#9ca9b9" strokeWidth="1.5" />
        <path d={curvePath((x) => Math.exp(-2 * x), plotX, 276, plotWidth, 84)} fill="none" stroke="#f5b36a" strokeWidth="2.5" />
        <path d={curvePath((x) => 1 - Math.exp(-2 * x), plotX, 276, plotWidth, 84)} fill="none" stroke="#8ab4ff" strokeWidth="2.5" />
        <text x="357" y="290" className="senior-physics-tiny" fill="#f5b36a">U_C/U₀</text>
        <text x="430" y="290" className="senior-physics-tiny" fill="#8ab4ff">E_R/U₀</text>
        {[0, 1, 2, 3, 4, 5].map((tick) => {
          const x = plotX + (tick / 5) * plotWidth;
          return <g key={`energy-tick-${tick}`}><line x1={x} y1="360" x2={x} y2="365" stroke="#9ca9b9" /><text x={x} y="379" textAnchor="middle" className="senior-physics-tiny">{tick}τ</text></g>;
        })}
        <line data-testid="rc-discharge-cursor-energy" x1={cursorX} y1="276" x2={cursorX} y2="360" stroke="#70d8c0" strokeWidth="1.5" strokeDasharray="4 4" />
      </svg>
      <div className="senior-physics-readouts" aria-live="polite">
        <div><span>物理时间 t</span><strong data-testid="rc-discharge-time">{timeLabel}</strong></div>
        <div><span>时间常数 τ=RC</span><strong data-testid="rc-discharge-time-constant">{format(state.timeConstantS, 3)} s</strong></div>
        <div><span>电荷 q</span><strong data-testid="rc-discharge-charge">{format(state.chargeC * 1000)} mC</strong></div>
        <div><span>电容电压 Vc</span><strong data-testid="rc-discharge-capacitor-voltage">{format(state.capacitorVoltageV)} V</strong></div>
        <div><span>放电电流 Id</span><strong data-testid="rc-discharge-current">{format(state.dischargeCurrentA * 1000)} mA</strong></div>
        <div><span>电容储能 Uc</span><strong data-testid="rc-discharge-stored-energy">{format(state.storedEnergyJ * 1000)} mJ</strong></div>
        <div><span>累计耗散 Er</span><strong data-testid="rc-discharge-dissipated-energy">{format(state.dissipatedEnergyJ * 1000)} mJ</strong></div>
        <div><span>电阻功率 Pr</span><strong data-testid="rc-discharge-resistor-power">{format(state.resistorPowerW * 1000)} mW</strong></div>
      </div>
      <p className="senior-physics-note">进度 0–100% 映射 t=0–5τ。放电电流 Id 定义为从电容正极经电阻流向负极的正值，Vc=IdR；q=Q₀e⁻ᵗ⁄ᵗᵃᵘ，Uc=U₀e⁻²ᵗ⁄ᵗᵃᵘ，Pr=Id²R，dUc/dt=−Pr，Er=U₀−Uc。5τ 时仍余约 0.674% 的初始电荷、0.00454% 的初始储能；累计耗散约 99.9955%，不等于数学上的完全放电。仅模拟理想已充电电容与固定纯电阻构成的无源闭合单回路（R&gt;0、C&gt;0、V₀&gt;0），无电源；不含电阻/电容非理想性、泄漏、寄生元件或复杂网络。</p>
    </div>
  );
}
