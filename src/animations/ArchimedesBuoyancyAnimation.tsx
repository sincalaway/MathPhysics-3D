import { archimedesBuoyancyState } from '../lib/physics';
import type { AnimationProps } from './types';

const gravity = 9.8;
const waterline = 121;
const objectHeight = 86;

export default function ArchimedesBuoyancyAnimation({ params, progress }: AnimationProps) {
  const fluidDensity = params.fluidDensity ?? 1000;
  const objectVolumeLiters = params.objectVolumeLiters ?? 2;
  const immersion = Math.max(0, Math.min(1, progress));
  const displacedVolumeLiters = objectVolumeLiters * immersion;
  const state = archimedesBuoyancyState(fluidDensity, displacedVolumeLiters, gravity);
  const objectTop = waterline - objectHeight + objectHeight * immersion;
  const equivalentFluidHeight = 70 * immersion;
  const step = progress < 0.34 ? 0 : progress < 0.99 ? 1 : 2;
  const immersionPercent = Math.round(immersion * 100);

  return (
    <div className="physics-model-stage buoyancy-stage">
      <svg
        className="physics-visual buoyancy-visual"
        viewBox="0 0 620 252"
        role="img"
        aria-label={`阿基米德原理示意：液体密度 ${fluidDensity.toFixed(0)} 千克每立方米，物体浸入 ${immersionPercent}%，排开液体体积 ${displacedVolumeLiters.toFixed(2)} 升，浮力 ${state.buoyantForceN.toFixed(2)} 牛，排开液体重量 ${state.displacedFluidWeightN.toFixed(2)} 牛`}
      >
        <defs>
          <linearGradient id="buoyancy-water" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#73c8ff" stopOpacity=".72" />
            <stop offset="100%" stopColor="#398bb9" stopOpacity=".35" />
          </linearGradient>
          <linearGradient id="buoyancy-object" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#a299ff" />
            <stop offset="100%" stopColor="#5f70c5" />
          </linearGradient>
          <marker id="buoyancy-up-arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M 0 10 L 5 0 L 10 10 z" fill="#70d8c0" />
          </marker>
          <marker id="buoyancy-down-arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M 0 0 L 5 10 L 10 0 z" fill="#edc879" />
          </marker>
        </defs>

        <text x="54" y="25" className="physics-svg-title">① 物体浸入液体</text>
        <rect x="48" y="49" width="218" height="178" rx="7" className="buoyancy-tank" />
        <rect x="52" y={waterline} width="210" height="102" className="buoyancy-water" />
        <line x1="52" y1={waterline} x2="262" y2={waterline} className="buoyancy-waterline" />
        <text x="58" y="111" className="buoyancy-label">液面</text>
        <rect x="128" y={objectTop} width="58" height={objectHeight} rx="4" className="buoyancy-object" />
        <text x="157" y={objectTop + objectHeight / 2 + 4} textAnchor="middle" className="buoyancy-object-label">物体</text>
        {immersion > 0 && (
          <>
            <line x1="202" y1={waterline + 58} x2="202" y2={waterline + 18} className="buoyancy-force-arrow" markerEnd="url(#buoyancy-up-arrow)" />
            <text x="209" y={waterline + 38} className="buoyancy-force-label">F浮 ↑</text>
          </>
        )}
        <text x="69" y="245" className="buoyancy-note">浸入比例 {immersionPercent}% · 总体积 {objectVolumeLiters.toFixed(1)} L</text>

        <text x="322" y="25" className="physics-svg-title">② 等体积液体的重量</text>
        <line x1="304" y1="49" x2="304" y2="226" className="buoyancy-divider" />
        <rect x="375" y={210 - equivalentFluidHeight} width="84" height={equivalentFluidHeight} rx="4" fill="url(#buoyancy-water)" className="buoyancy-displaced-fluid" />
        <rect x="375" y="135" width="84" height="75" rx="4" className="buoyancy-measure-outline" />
        <text x="417" y="126" textAnchor="middle" className="buoyancy-label">V排 = V液</text>
        {immersion > 0 && (
          <>
            <line x1="351" y1="193" x2="351" y2="153" className="buoyancy-force-arrow" markerEnd="url(#buoyancy-up-arrow)" />
            <text x="316" y="145" className="buoyancy-force-label">F浮 ↑</text>
            <line x1="486" y1="153" x2="486" y2="193" className="buoyancy-weight-arrow" markerEnd="url(#buoyancy-down-arrow)" />
            <text x="497" y="177" className="buoyancy-weight-label">G排 ↓</text>
          </>
        )}
        <text x="417" y="226" textAnchor="middle" className="buoyancy-label">同一液体 · 同一体积</text>
        <text x="321" y="246" className="buoyancy-equation">F浮 = G排 = m排g = ρ液gV排</text>
      </svg>

      <div className="density-steps" aria-label="阿基米德原理演示步骤">
        <span className={step === 0 ? 'density-step is-active' : 'density-step'}>01 逐步浸入</span>
        <span className={step === 1 ? 'density-step is-active' : 'density-step'}>02 确定排液体积</span>
        <span className={step === 2 ? 'density-step is-active' : 'density-step'}>03 比较两种重量</span>
      </div>
      <div className="physics-readouts buoyancy-readouts" data-testid="buoyancy-readout" aria-live="polite">
        <div><span>排开液体体积 V排</span><strong>{displacedVolumeLiters.toFixed(2)} L</strong></div>
        <div><span>排开液体质量 m排</span><strong>{state.displacedFluidMassKg.toFixed(2)} kg</strong></div>
        <div><span>浮力 F浮 = G排</span><strong>{state.buoyantForceN.toFixed(2)} N</strong></div>
      </div>
      <p className="physics-caption">计算使用 V排（m³）与 ρ液（kg/m³），1 L = 0.001 m³，g = 9.8 m/s²。进度仅表示浸入比例，不模拟自由下落或浮沉平衡；图形比例与箭头长度不是严格尺度。</p>
    </div>
  );
}
