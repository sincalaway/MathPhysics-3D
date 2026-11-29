import { thermalEquilibriumMixingState, WATER_SPECIFIC_HEAT_J_PER_KG_C } from '../lib/thermalEquilibriumMixing';
import type { AnimationProps } from './types';

const temperature = new Intl.NumberFormat('en-US', { maximumFractionDigits: 1 });
const energy = new Intl.NumberFormat('en-US', { maximumFractionDigits: 0 });
const mass = new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const steps = [
  '第 1 步 / 3 · 比较两份水的初始温度',
  '第 2 步 / 3 · 绝热条件下热水放出的能量等于冷水吸收的能量',
  '第 3 步 / 3 · 同种水的比热容抵消，得到共同平衡温度',
];

export default function ThermalEquilibriumMixingAnimation({ params, progress }: AnimationProps) {
  const hotMassKg = params.hotMassKg ?? 0.2;
  const coldMassKg = params.coldMassKg ?? 0.4;
  const hotTemperatureC = params.hotTemperatureC ?? 80;
  const coldTemperatureC = params.coldTemperatureC ?? 20;
  const state = thermalEquilibriumMixingState(hotMassKg, coldMassKg, hotTemperatureC, coldTemperatureC);
  const boundedProgress = Number.isFinite(progress) ? Math.min(1, Math.max(0, progress)) : 0;
  const stepIndex = Math.min(2, Math.floor(boundedProgress * 3));
  const finalTemperature = temperature.format(state.finalTemperatureC);
  const heatLost = energy.format(state.heatLostJ);
  const heatGained = energy.format(state.heatGainedJ);
  const equation = [
    `初始：m_h=${mass.format(hotMassKg)} kg、T_h=${temperature.format(hotTemperatureC)}°C；m_c=${mass.format(coldMassKg)} kg、T_c=${temperature.format(coldTemperatureC)}°C`,
    `绝热热平衡：Q_h=Q_c；m_h c(T_h−T_f)=m_c c(T_f−T_c)`,
    `同种水的 c 抵消：T_f=(m_h T_h+m_c T_c)/(m_h+m_c)=${finalTemperature}°C`,
  ][stepIndex];
  const ariaLabel = `同种水绝热混合示意：热水 ${mass.format(hotMassKg)} 千克、${temperature.format(hotTemperatureC)}°C，冷水 ${mass.format(coldMassKg)} 千克、${temperature.format(coldTemperatureC)}°C；达到热平衡后的共同温度为 ${finalTemperature}°C。热水放出 ${heatLost} 焦耳，冷水吸收 ${heatGained} 焦耳。器皿和颜色仅为示意，假设比热容近似恒定且无外界热交换。`;

  return (
    <div className="physics-model-stage thermal-equilibrium-stage">
      <svg className="physics-visual thermal-equilibrium-visual" viewBox="0 0 720 360" role="img" aria-label={ariaLabel}>
        <defs>
          <marker id="thermal-equilibrium-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#edb861" />
          </marker>
          <linearGradient id="thermal-equilibrium-mixture" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0%" stopColor="#d65c4c" />
            <stop offset="100%" stopColor="#378bb7" />
          </linearGradient>
        </defs>
        <text x="360" y="26" textAnchor="middle" className="thermal-equilibrium-title">同种水混合后的热平衡</text>

        <text x="121" y="66" textAnchor="middle" className="thermal-equilibrium-label">热水 · T_h={temperature.format(hotTemperatureC)}°C</text>
        <rect x="56" y="82" width="130" height="130" rx="10" className="thermal-equilibrium-vessel" />
        <path d="M58 133 H184 V202 Q184 210 176 210 H66 Q58 210 58 202 Z" fill="#d65c4c" fillOpacity="0.78" />
        <text x="121" y="164" textAnchor="middle" className="thermal-equilibrium-liquid-text">m_h={mass.format(hotMassKg)} kg</text>

        <text x="270" y="66" textAnchor="middle" className="thermal-equilibrium-label">冷水 · T_c={temperature.format(coldTemperatureC)}°C</text>
        <rect x="205" y="82" width="130" height="130" rx="10" className="thermal-equilibrium-vessel" />
        <path d="M207 133 H333 V202 Q333 210 325 210 H215 Q207 210 207 202 Z" fill="#378bb7" fillOpacity="0.82" />
        <text x="270" y="164" textAnchor="middle" className="thermal-equilibrium-liquid-text">m_c={mass.format(coldMassKg)} kg</text>

        <line x1="190" y1="147" x2="201" y2="147" className="thermal-equilibrium-heat-arrow" markerEnd="url(#thermal-equilibrium-arrow)" />
        <text x="196" y="126" textAnchor="middle" className="thermal-equilibrium-small">传热</text>
        <text x="195" y="239" textAnchor="middle" className="thermal-equilibrium-small">热量由高温水传向低温水</text>

        <line x1="354" y1="147" x2="493" y2="147" className="thermal-equilibrium-process-arrow" markerEnd="url(#thermal-equilibrium-arrow)" />
        <text x="422" y="126" textAnchor="middle" className="thermal-equilibrium-small">绝热混合</text>

        <text x="588" y="66" textAnchor="middle" className="thermal-equilibrium-label">共同温度 · T_f={finalTemperature}°C</text>
        <rect x="523" y="82" width="130" height="130" rx="10" className="thermal-equilibrium-vessel" />
        <path d="M525 133 H651 V202 Q651 210 643 210 H533 Q525 210 525 202 Z" fill="url(#thermal-equilibrium-mixture)" fillOpacity="0.82" />
        <text x="588" y="164" textAnchor="middle" className="thermal-equilibrium-liquid-text">m={mass.format(state.totalMassKg)} kg</text>

        <text x="360" y="272" textAnchor="middle" className="thermal-equilibrium-equation" data-testid="thermal-equilibrium-equation">{equation}</text>
        <text x="360" y="306" textAnchor="middle" className="thermal-equilibrium-small">Q_h={heatLost} J 放出　=　Q_c={heatGained} J 吸收</text>
        <text x="360" y="338" textAnchor="middle" className="thermal-equilibrium-caption">容器、液量与颜色仅为示意；进度只切换推导步骤，不表示真实混合时间</text>
      </svg>

      <div className="thermal-equilibrium-readouts" data-testid="thermal-equilibrium-readout" aria-live="polite">
        <div><span>热水质量与初温</span><strong>{mass.format(hotMassKg)} kg · {temperature.format(hotTemperatureC)}°C</strong></div>
        <div><span>冷水质量与初温</span><strong>{mass.format(coldMassKg)} kg · {temperature.format(coldTemperatureC)}°C</strong></div>
        <div><span>平衡温度 T_f</span><strong>{finalTemperature}°C</strong></div>
        <div><span>比热容 c（近似）</span><strong>{energy.format(WATER_SPECIFIC_HEAT_J_PER_KG_C)} J/(kg·°C)</strong></div>
        <div><span>热水放热 Q_h</span><strong>{heatLost} J</strong></div>
        <div><span>冷水吸热 Q_c</span><strong>{heatGained} J</strong></div>
      </div>
      <p className="thermal-equilibrium-step" data-testid="thermal-equilibrium-step" aria-live="polite">{steps[stepIndex]}</p>
      <p className="thermal-equilibrium-note">模型限同种液态水、比热容近似恒定且外界绝热；忽略杯壁热容、散热、蒸发与相变。质量、温度和动画进度的取值仅为教学示例。</p>
    </div>
  );
}
