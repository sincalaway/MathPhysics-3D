import { electricPowerEnergyState } from '../lib/electricPowerEnergy';
import type { AnimationProps } from './types';

const significant = new Intl.NumberFormat('en-US', {
  minimumSignificantDigits: 3,
  maximumSignificantDigits: 3,
});

const steps = [
  '第 1 步 / 3 · 欧姆定律：先求通过电阻的电流',
  '第 2 步 / 3 · P=UI；I²R 与 U²/R 仅用于本欧姆电阻',
  '第 3 步 / 3 · 恒功率下 E=PΔt，并换算能量单位',
];

export default function ElectricPowerEnergyAnimation({ params, progress }: AnimationProps) {
  const voltage = params.voltage ?? 6;
  const resistance = params.resistance ?? 20;
  const durationMinutes = params.durationMinutes ?? 1;
  const durationSeconds = durationMinutes * 60;
  const state = electricPowerEnergyState(voltage, resistance, durationSeconds);
  const stepIndex = Math.min(2, Math.floor(Math.min(1, Math.max(0, progress)) * 3));
  const stepEquation = [
    `欧姆定律：I = U/R = ${significant.format(state.currentA)} A`,
    `恒定欧姆电阻：P = UI = I²R = U²/R = ${significant.format(state.powerW)} W`,
    `电阻吸收电能：E = PΔt = ${significant.format(state.energyJ)} J = ${significant.format(state.energyWh)} Wh`,
  ][stepIndex];
  const ariaLabel = `直流电功率与电能示意：外电路常规电流方向从正极经电阻流向负极；理想电源 ${voltage.toFixed(2)} 伏，恒定欧姆电阻 ${resistance.toFixed(1)} 欧姆；电流 ${significant.format(state.currentA)} 安培，电阻吸收功率 ${significant.format(state.powerW)} 瓦；持续 ${durationMinutes} 分钟即 ${durationSeconds} 秒，电阻吸收电能 ${significant.format(state.energyJ)} 焦耳、${significant.format(state.energyWh)} 瓦时。`;

  return (
    <div className="physics-model-stage electric-power-energy-stage">
      <svg className="physics-visual electric-power-energy-visual" viewBox="0 0 620 236" role="img" aria-label={ariaLabel}>
        <defs>
          <marker id="electric-power-energy-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#70d8c0" />
          </marker>
        </defs>
        <text x="310" y="22" textAnchor="middle" className="physics-svg-title">理想直流电源 · 单个恒定欧姆电阻</text>
        <path d="M 120 57 H 230 M 390 57 H 480 V 137 H 120 V 98 M 120 72 V 57" className="electric-power-energy-wire" />
        <path d="M 230 57 L 244 57 L 254 43 L 268 71 L 282 43 L 296 71 L 310 43 L 324 71 L 338 43 L 352 71 L 366 43 L 376 57 L 390 57" className="electric-power-energy-resistor" />
        <line x1="104" y1="72" x2="136" y2="72" className="electric-power-energy-battery electric-power-energy-battery--positive" />
        <line x1="111" y1="98" x2="129" y2="98" className="electric-power-energy-battery" />
        <text x="141" y="77" className="electric-power-energy-polarity">+</text>
        <text x="135" y="103" className="electric-power-energy-polarity">−</text>
        <text x="70" y="88" textAnchor="middle" className="physics-svg-label">电源 U</text>
        <text x="310" y="39" textAnchor="middle" className="electric-power-energy-load-label">欧姆电阻 R = {resistance.toFixed(1)} Ω</text>
        <line x1="158" y1="57" x2="198" y2="57" className="electric-power-energy-direction" markerEnd="url(#electric-power-energy-arrow)" />
        <line x1="480" y1="78" x2="480" y2="111" className="electric-power-energy-direction" markerEnd="url(#electric-power-energy-arrow)" />
        <line x1="425" y1="137" x2="385" y2="137" className="electric-power-energy-direction" markerEnd="url(#electric-power-energy-arrow)" />
        <text x="310" y="164" textAnchor="middle" className="electric-power-energy-current">外电路常规电流方向：电源正极 → 电阻 → 电源负极</text>
        <line x1="65" y1="181" x2="555" y2="181" className="electric-power-energy-divider" />
        <text x="310" y="203" textAnchor="middle" className="electric-power-energy-equation">{stepEquation}</text>
        <text x="310" y="224" textAnchor="middle" className="electric-power-energy-small">电能读数对应所选持续时间；功率和电阻在该时间段内视为恒定</text>
      </svg>
      <div className="electric-power-energy-readouts" data-testid="electric-power-energy-readout" aria-live="polite">
        <div><span>电阻两端电压 U</span><strong>{voltage.toFixed(2)} V</strong></div>
        <div><span>恒定电阻 R</span><strong>{resistance.toFixed(1)} Ω</strong></div>
        <div><span>电流 I = U/R</span><strong>{significant.format(state.currentA)} A</strong></div>
        <div><span>电阻吸收功率 P = UI</span><strong>{significant.format(state.powerW)} W</strong></div>
        <div><span>持续时间 Δt</span><strong>{durationMinutes} min（{durationSeconds} s）</strong></div>
        <div><span>电阻吸收电能 E</span><strong>{significant.format(state.energyJ)} J</strong></div>
      </div>
      <p className="electric-power-energy-conversion" data-testid="electric-power-energy-conversion">
        单位换算：{significant.format(state.energyJ)} J = {significant.format(state.energyWh)} Wh = {significant.format(state.energyKWh)} kWh（1 Wh = 3600 J）
      </p>
      <p className="electric-power-energy-step" data-testid="electric-power-energy-step" aria-live="polite">{steps[stepIndex]}</p>
      <p className="physics-caption">图中箭头表示外电路常规电流方向；进度只切换公式讲解步骤，不表示真实通电时间、电子漂移速度或温度变化。本模型只描述该欧姆电阻吸收电能并转化为内能，不推广到其他用电器。</p>
    </div>
  );
}
