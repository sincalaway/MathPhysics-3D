import { seniorRcChargingState } from '../lib/seniorRcCharging';
import type { AnimationProps } from './types';

const clamp = (value: number | undefined, fallback: number, min: number, max: number) => {
  const n = Number.isFinite(value) ? (value as number) : fallback;
  return Math.min(max, Math.max(min, n));
};
const format = (value: number, digits = 3) => (Math.abs(value) < 0.0005 ? '0' : value.toFixed(digits).replace('-', '−'));

export default function SeniorRcChargingAnimation({ params, progress }: AnimationProps) {
  const resistanceOhm = clamp(params.resistanceOhm, 1_000, 100, 10_000);
  const capacitanceF = clamp(params.capacitanceF, 0.001, 0.0001, 0.01);
  const sourceVoltageV = clamp(params.sourceVoltageV, 10, 1, 24);
  const state = seniorRcChargingState(resistanceOhm, capacitanceF, sourceVoltageV, Math.min(1, Math.max(0, progress)));
  const chargeHeight = 60 * state.chargeFraction;
  const timeLabel = `${format(state.timeS, 3)} s = ${format(state.timeS / state.timeConstantS, 2)}τ`;

  return (
    <div className="senior-physics-stage rc-charging-stage" role="region" tabIndex={0} data-testid="senior-rc-charging-2d" aria-label="理想单电源 RC 电路充电动画；可横向滚动，聚焦后使用左右方向键查看">
      <svg className="senior-physics-svg" viewBox="0 0 760 390" role="img" aria-label={`RC 充电电路：时间 ${timeLabel}，电容电压 ${format(state.capacitorVoltageV)} V，电流 ${format(state.currentA * 1000)} mA，电阻电压 ${format(state.resistorVoltageV)} V`}>
        <defs><marker id="rc-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#70d8c0" /></marker></defs>
        <text x="24" y="30" className="senior-physics-title">理想 RC 充电 · 单电源、单电阻</text>
        <line data-testid="rc-wire-top-left" x1="120" y1="105" x2="260" y2="105" stroke="#d9e2ec" strokeWidth="4" />
        <line data-testid="rc-wire-top-right" x1="440" y1="105" x2="550" y2="105" stroke="#d9e2ec" strokeWidth="4" />
        <line data-testid="rc-wire-bottom" x1="120" y1="285" x2="550" y2="285" stroke="#d9e2ec" strokeWidth="4" />
        <line data-testid="rc-wire-source-positive" x1="120" y1="105" x2="120" y2="178" stroke="#d9e2ec" strokeWidth="4" /><line data-testid="rc-wire-source-negative" x1="120" y1="212" x2="120" y2="285" stroke="#d9e2ec" strokeWidth="4" />
        <line data-testid="rc-wire-capacitor-upper" x1="550" y1="105" x2="550" y2="165" stroke="#70d8c0" strokeWidth="4" /><line data-testid="rc-wire-capacitor-lower" x1="550" y1="225" x2="550" y2="285" stroke="#70d8c0" strokeWidth="4" />
        <line data-testid="rc-source-positive-terminal" x1="92" y1="178" x2="148" y2="178" stroke="#f5b36a" strokeWidth="5" /><line data-testid="rc-source-negative-terminal" x1="102" y1="212" x2="138" y2="212" stroke="#f5b36a" strokeWidth="5" />
        <text x="65" y="162" className="senior-physics-small">+ ε</text><text x="65" y="250" className="senior-physics-small">−</text><text x="78" y="315" className="senior-physics-small">电源</text>
        <polyline data-testid="rc-resistor" points="260,105 280,86 300,124 320,86 340,124 360,86 380,124 400,86 420,124 440,105" fill="none" stroke="#e39b63" strokeWidth="4" />
        <text x="345" y="70" className="senior-physics-small">R={format(resistanceOhm, 0)} Ω</text>
        <line data-testid="rc-capacitor-upper-plate" x1="515" y1="165" x2="585" y2="165" stroke="#70d8c0" strokeWidth="5" /><line data-testid="rc-capacitor-lower-plate" x1="515" y1="225" x2="585" y2="225" stroke="#70d8c0" strokeWidth="5" />
        <rect data-testid="rc-charge-fill" x="520" y={225 - chargeHeight} width="60" height={chargeHeight} fill="#70d8c0" opacity="0.28" /><text x="595" y="155" className="senior-physics-small">C={format(capacitanceF * 1000, 3)} mF</text>
        <line data-testid="rc-current-arrow" x1="160" y1="78" x2="240" y2="78" stroke="#70d8c0" strokeWidth="3" markerEnd="url(#rc-arrow)" /><text x="162" y="62" className="senior-physics-small">I(t) →</text>
        <text x="24" y="350" className="senior-physics-caption">Vc(0)=q(0)=0；图示不按器件尺寸或电流大小比例，电容绿色填充表示充电比例。</text>
      </svg>
      <div className="senior-physics-readouts" aria-live="polite">
        <div><span>物理时间 t</span><strong data-testid="rc-time">{timeLabel}</strong></div>
        <div><span>时间常数 τ=RC</span><strong data-testid="rc-time-constant">{format(state.timeConstantS, 3)} s</strong></div>
        <div><span>电容电压 Vc</span><strong data-testid="rc-capacitor-voltage">{format(state.capacitorVoltageV)} V</strong></div>
        <div><span>电荷 q</span><strong data-testid="rc-charge">{format(state.chargeC * 1000)} mC</strong></div>
        <div><span>电流 I</span><strong data-testid="rc-current">{format(state.currentA * 1000)} mA</strong></div>
        <div><span>电阻电压 Vr</span><strong data-testid="rc-resistor-voltage">{format(state.resistorVoltageV)} V</strong></div>
      </div>
      <p className="senior-physics-note">进度 0–100% 映射物理时间 0–5τ；5τ 时约充至 99.326%，不是数学上的完全充满。初始电流为 ε/R。仅模拟理想单电源、单电阻 R&gt;0、单电容 C&gt;0 的充电过程，不含放电、交流、非理想器件或网络。</p>
    </div>
  );
}
