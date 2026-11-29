import { linearThermalExpansionState } from '../lib/linearThermalExpansion';
import type { AnimationProps } from './types';

const formatLength = new Intl.NumberFormat('zh-CN', { minimumFractionDigits: 3, maximumFractionDigits: 3 });
const formatFinalLength = new Intl.NumberFormat('zh-CN', { minimumFractionDigits: 6, maximumFractionDigits: 6 });
const formatChange = new Intl.NumberFormat('zh-CN', { minimumFractionDigits: 3, maximumFractionDigits: 3 });
const materialNames: Record<number, string> = { 12: '铁', 17: '铜', 25: '铝' };

function signed(value: number, formatter: Intl.NumberFormat) {
  if (value === 0) return formatter.format(0);
  return `${value > 0 ? '+' : '−'}${formatter.format(Math.abs(value))}`;
}

export default function LinearThermalExpansionAnimation({ params, progress }: AnimationProps) {
  const alphaMicroPerC = params.alphaMicroPerC ?? 25;
  const initialLengthM = params.initialLengthM ?? 2;
  const temperatureChangeC = params.temperatureChangeC ?? 40;
  const safeProgress = Number.isFinite(progress) ? Math.min(1, Math.max(0, progress)) : 0;
  const targetState = linearThermalExpansionState(initialLengthM, alphaMicroPerC, temperatureChangeC);
  const currentState = linearThermalExpansionState(initialLengthM, alphaMicroPerC, temperatureChangeC * safeProgress);
  const material = materialNames[alphaMicroPerC] ?? '所选材料';
  const stateLabel = currentState.lengthChangeM > 0 ? '伸长' : currentState.lengthChangeM < 0 ? '收缩' : '长度不变';
  const targetLabel = targetState.lengthChangeM > 0 ? '升温伸长' : targetState.lengthChangeM < 0 ? '降温收缩' : '长度不变';
  const visualDeltaPx = Math.max(-60, Math.min(60, currentState.lengthChangeM * 10_000));
  const currentRodWidth = 250 + visualDeltaPx;
  const endX = 105 + currentRodWidth;
  const temperatureLabel = temperatureChangeC > 0
    ? `+${temperatureChangeC}°C`
    : temperatureChangeC < 0 ? `−${Math.abs(temperatureChangeC)}°C` : '0°C';
  const ariaLabel = `固体线膨胀示意，长度变化已视觉夸大。${material}代表线膨胀系数 ${alphaMicroPerC} 乘以 10 的负 6 次方每摄氏度，初始长度 ${formatLength.format(initialLengthM)} 米，温度变化 ${temperatureLabel}；完整变化为 ${signed(targetState.lengthChangeMm, formatChange)} 毫米，末长 ${formatFinalLength.format(targetState.finalLengthM)} 米。当前演示到 ${Math.round(safeProgress * 100)}%，状态：${stateLabel}。`;

  return (
    <div className="physics-model-stage linear-expansion-stage">
      <svg className="physics-visual linear-expansion-visual" viewBox="0 0 620 320" role="img" aria-label={ariaLabel}>
        <text x="310" y="25" textAnchor="middle" className="linear-expansion-heading">固体线膨胀 · 自由伸缩示意</text>
        <text x="310" y="48" textAnchor="middle" className="linear-expansion-caption">长度变化已视觉夸大；不按比例，也不代表伸缩时间</text>
        <text x="105" y="91" className="linear-expansion-label">初始长度 L₀ = {formatLength.format(initialLengthM)} m</text>
        <rect x="105" y="103" width="250" height="28" rx="7" className="linear-expansion-rod linear-expansion-rod--initial" data-testid="linear-expansion-initial-rod" />
        <line x1="105" y1="139" x2="355" y2="139" className="linear-expansion-guide" />
        <line x1="105" y1="134" x2="105" y2="144" className="linear-expansion-guide" />
        <line x1="355" y1="134" x2="355" y2="144" className="linear-expansion-guide" />
        <text x="105" y="179" className="linear-expansion-label">当前长度 L = {formatFinalLength.format(currentState.finalLengthM)} m</text>
        <rect x="105" y="191" width={currentRodWidth} height="28" rx="7" className="linear-expansion-rod linear-expansion-rod--current" data-testid="linear-expansion-current-rod" />
        <line x1="105" y1="227" x2={endX} y2="227" className="linear-expansion-guide linear-expansion-guide--current" />
        <line x1={endX} y1="222" x2={endX} y2="232" className="linear-expansion-guide linear-expansion-guide--current" />
        <line x1="355" y1="240" x2={endX} y2="240" className="linear-expansion-delta" data-testid="linear-expansion-delta-line" />
        <text x="355" y="257" textAnchor="middle" className="linear-expansion-delta-label">{safeProgress === 0 ? '原长' : stateLabel}</text>
        <text x="310" y="282" textAnchor="middle" className="linear-expansion-value">α = {alphaMicroPerC} × 10⁻⁶ /°C　·　ΔT = {temperatureLabel}</text>
        <text x="310" y="303" textAnchor="middle" className="linear-expansion-caption">{targetLabel}；温差可用 °C 或 K 表示，数值相同</text>
      </svg>

      <div className="linear-expansion-readouts" data-testid="linear-expansion-readout" aria-live="polite">
        <div><span>材料与代表系数 α</span><strong>{material} · {alphaMicroPerC} × 10⁻⁶/°C</strong></div>
        <div><span>初始长度 L₀</span><strong>{formatLength.format(initialLengthM)} m</strong></div>
        <div><span>温度变化 ΔT</span><strong>{temperatureLabel}</strong></div>
        <div><span>长度变化 ΔL</span><strong>{signed(currentState.lengthChangeMm, formatChange)} mm</strong></div>
        <div><span>最终长度 L</span><strong>{formatFinalLength.format(currentState.finalLengthM)} m</strong></div>
        <div><span>完整变化（目标）</span><strong>{signed(targetState.lengthChangeMm, formatChange)} mm</strong></div>
      </div>
      <p className="linear-expansion-equation" data-testid="linear-expansion-equation">ΔL = αL₀ΔT = {alphaMicroPerC}×10⁻⁶/°C × {formatLength.format(initialLengthM)} m × {temperatureLabel} = {signed(currentState.lengthChangeMm, formatChange)} mm</p>
      <p className="linear-expansion-note">α 随温度和材料成分略变；此处只用代表近似值示范小温差线性模型。动画进度仅逐步呈现计算结果，不是实际时间或真实尺寸比例。</p>
    </div>
  );
}
