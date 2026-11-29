import type { AnimationProps } from './types';
import { floatingEquilibriumState } from '../lib/floatingEquilibrium';

const kindLabels = {
  floating: '漂浮平衡',
  neutral: '中性悬浮',
  'no-floating-equilibrium': '无自由漂浮平衡',
} as const;

const stepLabels = [
  '① 比较物体与液体平均密度',
  '② 求排开液体体积',
  '③ 比较浮力与物重',
  '④ 判断静态平衡条件',
];

const n2 = (value: number) => value.toFixed(2);
const liters = (valueM3: number) => (valueM3 * 1000).toFixed(2);

export default function FloatingEquilibriumAnimation({ params, progress }: AnimationProps) {
  const fluidDensity = params.fluidDensity ?? 1000;
  const objectDensity = params.objectDensity ?? 600;
  const volumeLiters = params.volumeLiters ?? 2;
  const state = floatingEquilibriumState(fluidDensity, objectDensity, volumeLiters / 1000, 9.8);
  const forceMax = Math.max(state.buoyantForceN, state.weightN);
  const buoyancyLength = 54 * state.buoyantForceN / forceMax;
  const weightLength = 54 * state.weightN / forceMax;
  const step = Math.min(3, Math.floor(Math.max(0, Math.min(1, progress)) * 4));
  const submergedPercent = Math.round(state.submergedFraction * 100);
  const fluidSurface = state.kind === 'no-floating-equilibrium' ? 88 : 76 + 116 * (1 - state.submergedFraction);
  const objectY = state.kind === 'no-floating-equilibrium' ? 104 : 76;
  const objectCenter = objectY + 58;
  const status = state.kind === 'floating'
    ? `漂浮平衡：浸没 ${submergedPercent}%，排开液体 ${liters(state.displacedVolumeM3)} 升；浮力和物重均为 ${n2(state.weightN)} 牛。`
    : state.kind === 'neutral'
      ? `完全浸没中性悬浮：浮力和物重均为 ${n2(state.weightN)} 牛，净力为零；不判断平衡稳定性。`
      : `没有无外力支撑的自由漂浮平衡；图示只比较完全浸没受力，浮力 ${n2(state.buoyantForceN)} 牛，物重 ${n2(state.weightN)} 牛，净力向下 ${n2(Math.abs(state.netForceN))} 牛。`;
  const ariaLabel = `液体密度 ${fluidDensity} 千克每立方米，物体平均密度 ${objectDensity} 千克每立方米，总体积 ${volumeLiters.toFixed(1)} 升。${status}`;
  const relation = objectDensity < fluidDensity ? 'ρ物 < ρ液' : objectDensity === fluidDensity ? 'ρ物 = ρ液' : 'ρ物 > ρ液';
  const stepTitle = [
    `密度关系：${relation}`,
    `排开液体体积 V排 = ${liters(state.displacedVolumeM3)} L`,
    `F浮 = ${n2(state.buoyantForceN)} N；G = ${n2(state.weightN)} N`,
    status,
  ][step];

  return (
    <div className="physics-model-stage floating-equilibrium-stage">
      <div className="senior-physics-stage floating-equilibrium-scroll" role="region" tabIndex={0} aria-label="漂浮与悬浮平衡示意图；可横向滚动，聚焦后使用左右方向键查看" onKeyDown={(event) => {
        if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
          event.preventDefault();
          event.currentTarget.scrollLeft += event.key === 'ArrowRight' ? 48 : -48;
        }
      }}>
        <svg className="senior-physics-svg floating-equilibrium-svg" viewBox="0 0 760 286" role="img" aria-label={ariaLabel}>
          <defs>
            <marker id="floating-equilibrium-arrow-up" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" fill="#70d8c0" /></marker>
            <marker id="floating-equilibrium-arrow-down" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" fill="#edc879" /></marker>
          </defs>
          <text x="28" y="24" className="senior-physics-title">静止液体 · {kindLabels[state.kind]}</text>
          <rect x="28" y="40" width="244" height="208" rx="11" className="object-buoyancy-tank" />
          <rect x="31" y={fluidSurface} width="238" height={Math.max(1, 242 - fluidSurface)} className="object-buoyancy-water" />
          <path d={`M32 ${fluidSurface} Q45 ${fluidSurface - 6} 58 ${fluidSurface} T84 ${fluidSurface} T110 ${fluidSurface} T136 ${fluidSurface} T162 ${fluidSurface} T188 ${fluidSurface} T214 ${fluidSurface} T240 ${fluidSurface} T270 ${fluidSurface}`} className="object-buoyancy-waterline" />
          <text x="42" y="61" className="senior-physics-small">均匀、静止液体</text>
          <rect x="116" y={objectY} width="68" height="116" rx="5" className="floating-equilibrium-body" />
          <text x="150" y={objectY + 48} textAnchor="middle" className="object-buoyancy-body-label">ρ物</text>
          <text x="150" y={objectY + 66} textAnchor="middle" className="object-buoyancy-body-small">{state.kind === 'floating' ? `${submergedPercent}% 浸没` : state.kind === 'neutral' ? '完全浸没' : '完全浸没比较'}</text>
          <g className="object-buoyancy-force object-buoyancy-force--up">
            <line x1="94" y1={objectCenter} x2="94" y2={objectCenter - buoyancyLength} markerEnd="url(#floating-equilibrium-arrow-up)" />
            <text x="47" y={objectCenter - buoyancyLength - 8} className="object-buoyancy-force-label">F浮 ↑</text>
          </g>
          <g className="object-buoyancy-force object-buoyancy-force--down">
            <line x1="208" y1={objectCenter} x2="208" y2={objectCenter + weightLength} markerEnd="url(#floating-equilibrium-arrow-down)" />
            <text x="214" y={Math.min(232, objectCenter + weightLength + 15)} className="object-buoyancy-force-label">G ↓</text>
          </g>
          <text x="150" y="264" textAnchor="middle" className="senior-physics-caption">图示为静态受力，不模拟运动或容器支撑</text>

          <rect x="300" y="40" width="430" height="208" rx="11" className="object-buoyancy-panel" />
          <text x="321" y="65" className="senior-physics-title">浮力与物重（N）</text>
          <text x="321" y="91" className="senior-physics-small">F浮 = {n2(state.buoyantForceN)} N</text>
          <rect x="321" y="98" width="375" height="12" rx="6" className="object-buoyancy-track" />
          <rect x="321" y="98" width={375 * state.buoyantForceN / forceMax} height="12" rx="6" className="object-buoyancy-bar object-buoyancy-bar--buoyancy" />
          <text x="321" y="133" className="senior-physics-small">G = {n2(state.weightN)} N</text>
          <rect x="321" y="140" width="375" height="12" rx="6" className="object-buoyancy-track" />
          <rect x="321" y="140" width={375 * state.weightN / forceMax} height="12" rx="6" className="object-buoyancy-bar object-buoyancy-bar--weight" />
          <text x="321" y="176" className="senior-physics-small">密度关系：{relation}</text>
          <text x="321" y="199" className="floating-equilibrium-result">{state.kind === 'no-floating-equilibrium' ? `完全浸没：V排/V物 = ${state.submergedFraction.toFixed(2)}` : `V排 / V物 = ${state.submergedFraction.toFixed(2)}`}</text>
          <text x="321" y="222" className="object-buoyancy-result-small">{stepTitle}</text>
          {step >= 3 && state.kind !== 'no-floating-equilibrium' && <path d="M697 176 l8 8 15 -18" className="object-buoyancy-check" />}
          {step >= 3 && state.kind === 'no-floating-equilibrium' && <text x="701" y="183" className="floating-equilibrium-warning">!</text>}
        </svg>
      </div>
      <div className="buoyancy-condition-steps floating-equilibrium-steps" aria-label="讲解步骤">
        {stepLabels.map((label, index) => <span key={label} data-testid={index === step ? 'floating-equilibrium-step' : undefined} className={index === step ? 'buoyancy-condition-step is-active' : 'buoyancy-condition-step'} aria-current={index === step ? 'step' : undefined}>{label}</span>)}
      </div>
      <div className="senior-physics-readouts floating-equilibrium-readouts" data-testid="floating-equilibrium-readout">
        <div><span>液体密度 ρ液</span><strong>{fluidDensity} kg/m³</strong></div>
        <div><span>物体平均密度 ρ物</span><strong>{objectDensity} kg/m³</strong></div>
        <div><span>浸没体积分数</span><strong>{submergedPercent}%</strong></div>
        <div><span>排开液体体积 V排</span><strong>{liters(state.displacedVolumeM3)} L</strong></div>
        <div><span>浮力 F浮</span><strong>{n2(state.buoyantForceN)} N</strong></div>
        <div><span>物重 G</span><strong>{n2(state.weightN)} N</strong></div>
      </div>
      <p className="senior-physics-note">平衡条件只适用于均匀静止液体中无其他支撑的静态情形。密度较大的情形仅显示完全浸没时的受力比较；不模拟下沉、沉底或平衡稳定性。讲解进度只切换说明步骤，不表示物理时间。</p>
    </div>
  );
}
