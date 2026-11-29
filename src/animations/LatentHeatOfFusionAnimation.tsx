import { latentHeatOfFusionState } from '../lib/latentHeatOfFusion';
import type { AnimationProps } from './types';

const formatMass = new Intl.NumberFormat('zh-CN', { minimumFractionDigits: 3, maximumFractionDigits: 3 });
const formatHeat = new Intl.NumberFormat('zh-CN', { maximumFractionDigits: 0 });

const steps = [
  '第 1 阶段 / 3 · 未熔化：冰仍为固态，吸收热量用于熔化',
  '第 2 阶段 / 3 · 部分熔化：冰减少，液态水增加，温度仍为 0°C',
  '第 3 阶段 / 3 · 刚完成：冰恰好全部熔化为液态水，温度仍为 0°C',
];

export default function LatentHeatOfFusionAnimation({ params, progress }: AnimationProps) {
  const initialMassKg = params.initialMassKg ?? 0.5;
  const fraction = Number.isFinite(progress) ? Math.min(1, Math.max(0, progress)) : 0;
  const state = latentHeatOfFusionState(initialMassKg, fraction);
  const stepIndex = fraction === 0 ? 0 : fraction < 1 ? 1 : 2;
  const stage = fraction === 0 ? '未熔化' : fraction < 1 ? '部分熔化' : '刚完成';
  const ariaLabel = `冰在熔点熔化的潜热示意。常压下温度恒定为 0 摄氏度，不表示时间或温升。初始冰质量 ${formatMass.format(state.initialMassKg)} 千克，熔化分数 ${Math.round(state.fraction * 100)}%，已熔化 ${formatMass.format(state.meltedMassKg)} 千克，剩余冰 ${formatMass.format(state.remainingIceMassKg)} 千克，吸收热量 ${formatHeat.format(state.absorbedHeatJ)} 焦耳，完全熔化所需热量 ${formatHeat.format(state.completeHeatJ)} 焦耳。`;

  return (
    <div className="physics-model-stage latent-fusion-stage">
      <svg className="physics-visual latent-fusion-visual" viewBox="0 0 620 310" role="img" aria-label={ariaLabel}>
        <text x="310" y="24" textAnchor="middle" className="latent-fusion-heading">冰在熔点熔化 · 潜热</text>
        <text x="310" y="48" textAnchor="middle" className="latent-fusion-temperature">常压下温度恒定：0°C</text>
        <rect x="72" y="78" width="210" height="150" rx="8" className="latent-fusion-ice-tray" />
        <rect x="360" y="78" width="188" height="150" rx="8" className="latent-fusion-water-tray" />
        <rect x="83" y={228 - 150 * (1 - fraction)} width="188" height={150 * (1 - fraction)} rx="5" className="latent-fusion-ice" data-testid="latent-fusion-ice" />
        <rect x="369" y={228 - 150 * fraction} width="170" height={150 * fraction} rx="5" className="latent-fusion-water" data-testid="latent-fusion-water" />
        <text x="177" y="256" textAnchor="middle" className="latent-fusion-label">{fraction === 1 ? '冰已融尽' : '冰'}</text>
        <text x="454" y="256" textAnchor="middle" className="latent-fusion-label">{fraction === 0 ? '尚无液态水' : '液态水'}</text>
        <text x="177" y="276" textAnchor="middle" className="latent-fusion-caption">示意体积，不按真实比例</text>
        <text x="454" y="276" textAnchor="middle" className="latent-fusion-caption">已熔化质量增加</text>
        <text x="310" y="112" textAnchor="middle" className="latent-fusion-arrow">→</text>
        <text x="310" y="134" textAnchor="middle" className="latent-fusion-fraction">{Math.round(state.fraction * 100)}%</text>
        <text x="310" y="153" textAnchor="middle" className="latent-fusion-caption">熔化分数</text>
      </svg>

      <div className="latent-fusion-readouts" data-testid="latent-fusion-readout" aria-live="polite">
        <div><span>初始冰质量 m₀</span><strong>{formatMass.format(state.initialMassKg)} kg</strong></div>
        <div><span>熔化分数</span><strong>{Math.round(state.fraction * 100)}%</strong></div>
        <div><span>已熔化质量 m_melt</span><strong>{formatMass.format(state.meltedMassKg)} kg</strong></div>
        <div><span>剩余冰质量</span><strong>{formatMass.format(state.remainingIceMassKg)} kg</strong></div>
        <div><span>吸收热量 Q</span><strong>{formatHeat.format(state.absorbedHeatJ)} J</strong></div>
        <div><span>完全熔化热量</span><strong>{formatHeat.format(state.completeHeatJ)} J</strong></div>
      </div>
      <p className="latent-fusion-step" data-testid="latent-fusion-step" aria-live="polite">{steps[stepIndex]} · 当前状态：{stage}</p>
      <p className="latent-fusion-equation" data-testid="latent-fusion-equation">Q = m_melt L_f = {formatMass.format(state.meltedMassKg)} kg × {formatHeat.format(state.latentHeatJPerKg)} J/kg = {formatHeat.format(state.absorbedHeatJ)} J</p>
      <p className="latent-fusion-note">这里的进度代表熔化分数，不代表时间；模型只描述冰在 0°C 熔化时的潜热，不涉及混合、温升或真实体积比例。</p>
    </div>
  );
}
