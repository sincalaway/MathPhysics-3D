import { specificHeatState } from '../lib/specificHeat';
import type { AnimationProps } from './types';

const number = new Intl.NumberFormat('en-US', { maximumFractionDigits: 1 });
const kilojoules = new Intl.NumberFormat('en-US', { maximumFractionDigits: 2 });
const steps = [
  '第 1 步 / 3 · 确定物质、质量与温度变化',
  '第 2 步 / 3 · 读取比热容，并代入 Q = mcΔT',
  '第 3 步 / 3 · 计算传入物体的能量 Q',
];

export default function SpecificHeatAnimation({ params, progress }: AnimationProps) {
  const materialSpecificHeat = params.materialSpecificHeat ?? 4184;
  const massKg = params.massKg ?? 0.5;
  const temperatureChangeC = params.temperatureChangeC ?? 50;
  const state = specificHeatState(massKg, materialSpecificHeat, temperatureChangeC);
  const boundedProgress = Number.isFinite(progress) ? Math.min(1, Math.max(0, progress)) : 0;
  const stepIndex = Math.min(2, Math.floor(boundedProgress * 3));
  const material = materialSpecificHeat === 4184 ? '水' : materialSpecificHeat === 385 ? '铜' : '所选物质';
  const initialTemperatureC = 20;
  const finalTemperatureC = initialTemperatureC + temperatureChangeC;
  const thermometerFillHeight = 132 * temperatureChangeC / 80;
  const finalMarkerY = 226 - thermometerFillHeight;
  const stepEquation = [
    `样品：m = ${massKg.toFixed(2)} kg，ΔT = ${temperatureChangeC.toFixed(0)} °C`,
    `代入：Q = ${massKg.toFixed(2)} × ${number.format(materialSpecificHeat)} × ${temperatureChangeC.toFixed(0)}`,
    `传入能量：Q = ${number.format(state.heatJ)} J = ${kilojoules.format(state.heatKJ)} kJ`,
  ][stepIndex];
  const ariaLabel = `比热容与温度变化示意：${material}，质量 ${massKg.toFixed(2)} 千克，比热容 ${number.format(materialSpecificHeat)} 焦耳每千克每摄氏度；从 ${initialTemperatureC} 摄氏度升高 ${temperatureChangeC} 摄氏度至 ${finalTemperatureC} 摄氏度，传入能量 Q 等于 ${number.format(state.heatJ)} 焦耳。仅为无物态变化、比热容近似恒定的模型。`;
  const materialFill = material === '水' ? '#2479a9' : '#ad6d36';

  return (
    <div className="physics-model-stage specific-heat-stage">
      <svg className="physics-visual specific-heat-visual" viewBox="0 0 680 320" role="img" aria-label={ariaLabel}>
        <defs>
          <marker id="specific-heat-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#edb861" />
          </marker>
        </defs>
        <text x="340" y="24" textAnchor="middle" className="specific-heat-title">比热容与温度变化 · Q = mcΔT</text>
        <text x="180" y="67" textAnchor="middle" className="specific-heat-small">能量传入</text>
        {state.heatJ > 0
          ? <line x1="44" y1="147" x2="105" y2="147" className="specific-heat-energy-arrow" markerEnd="url(#specific-heat-arrow)" />
          : <line x1="44" y1="147" x2="105" y2="147" className="specific-heat-no-energy" />}
        <text x="73" y="174" textAnchor="middle" className="specific-heat-small">Q = {number.format(state.heatJ)} J</text>

        <rect x="120" y="88" width="264" height="142" rx="16" fill={materialFill} fillOpacity="0.24" stroke={materialFill} strokeWidth="2" />
        <rect x="132" y="100" width="240" height="118" rx="11" fill={materialFill} fillOpacity="0.16" />
        <circle cx="165" cy="132" r="5" fill={materialFill} fillOpacity="0.9" />
        <circle cx="203" cy="174" r="5" fill={materialFill} fillOpacity="0.85" />
        <circle cx="241" cy="132" r="5" fill={materialFill} fillOpacity="0.8" />
        <circle cx="279" cy="176" r="5" fill={materialFill} fillOpacity="0.9" />
        <circle cx="318" cy="136" r="5" fill={materialFill} fillOpacity="0.8" />
        <text x="252" y="115" textAnchor="middle" className="specific-heat-label">{material} 样品（示意）</text>
        <text x="252" y="204" textAnchor="middle" className="specific-heat-small">m = {massKg.toFixed(2)} kg</text>

        <text x="508" y="64" textAnchor="middle" className="specific-heat-small">温度计示意</text>
        <line x1="500" y1="94" x2="500" y2="226" className="specific-heat-thermometer-track" />
        <line x1="500" y1="226" x2="500" y2={finalMarkerY} className="specific-heat-thermometer-fill" />
        <circle cx="500" cy="226" r="7" className="specific-heat-thermometer-bulb" />
        <line x1="488" y1="226" x2="512" y2="226" className="specific-heat-tick" />
        <line x1="488" y1={finalMarkerY} x2="512" y2={finalMarkerY} className="specific-heat-tick" />
        <text x="522" y="231" className="specific-heat-small">Tᵢ = 20°C</text>
        <text x="522" y={finalMarkerY + 5} className="specific-heat-small">T_f = {finalTemperatureC}°C</text>
        <text x="502" y="255" textAnchor="middle" className="specific-heat-small">ΔT = {temperatureChangeC}°C</text>

        <text x="340" y="273" textAnchor="middle" className="specific-heat-equation" data-testid="specific-heat-equation">{stepEquation}</text>
        <text x="340" y="302" textAnchor="middle" className="specific-heat-caption">进度只切换讲解步骤；温度计、物体颜色和能量箭头均为示意</text>
      </svg>

      <div className="specific-heat-readouts" data-testid="specific-heat-readout" aria-live="polite">
        <div><span>物质（近似）</span><strong>{material}</strong></div>
        <div><span>质量 m</span><strong>{massKg.toFixed(2)} kg</strong></div>
        <div><span>比热容 c</span><strong>{number.format(materialSpecificHeat)} J/(kg·°C)</strong></div>
        <div><span>升高温度 ΔT</span><strong>{temperatureChangeC.toFixed(0)} °C</strong></div>
        <div><span>传入能量 Q</span><strong>{number.format(state.heatJ)} J</strong></div>
        <div><span>千焦换算</span><strong>{kilojoules.format(state.heatKJ)} kJ</strong></div>
      </div>
      <p className="specific-heat-step" data-testid="specific-heat-step" aria-live="polite">{steps[stepIndex]}</p>
      <p className="specific-heat-note">ΔT=T_f−T_i；Q 表示传入物体的能量，不是物体储存的“热量”。本模型固定物态并把 c 视为常量，不含相变、做功、散热或温度分布；升温范围仅为演示选值。</p>
    </div>
  );
}
