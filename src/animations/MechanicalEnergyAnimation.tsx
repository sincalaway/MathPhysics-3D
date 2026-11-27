import { mechanicalEnergyDropState } from '../lib/physics';
import type { AnimationProps } from './types';

function format(value: number, digits = 2): string {
  const stable = Math.abs(value) < 0.0005 ? 0 : value;
  return stable.toFixed(digits);
}

export default function MechanicalEnergyAnimation({ params, progress }: AnimationProps) {
  const massKg = params.massKg ?? 2;
  const initialHeight = params.initialHeight ?? 10;
  const fraction = Math.max(0, Math.min(1, progress));
  const state = mechanicalEnergyDropState(massKg, initialHeight, fraction);
  const chartBottom = 244;
  const chartHeight = 145;
  const energyScale = state.totalEnergy > 0 ? chartHeight / state.totalEnergy : 0;
  const potentialHeight = state.potentialEnergy * energyScale;
  const kineticHeight = state.kineticEnergy * energyScale;
  const sceneGround = 244;
  const sceneScale = 130 / Math.max(initialHeight, 1);
  const objectY = sceneGround - state.height * sceneScale;

  return (
    <div className="senior-physics-stage" role="region" aria-label="机械能转化图，可横向滚动查看；聚焦后使用左右方向键" tabIndex={0}>
      <svg className="senior-physics-svg" viewBox="0 0 700 300" role="img" aria-label={`机械能守恒：质量 ${massKg.toFixed(1)} 千克，从 ${initialHeight.toFixed(1)} 米高处静止释放；当前高度 ${format(state.height)} 米，重力势能 ${format(state.potentialEnergy)} 焦耳，动能 ${format(state.kineticEnergy)} 焦耳，总机械能 ${format(state.totalEnergy)} 焦耳，竖直速度 ${format(state.verticalVelocity)} 米每秒；向上为正，负速度表示向下`}>
        <defs>
          <marker id="energy-fall-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" fill="#edc879" /></marker>
        </defs>
        <text x="28" y="27" className="senior-physics-title">机械能转化 · 以地面为零势能面</text>
        <text x="42" y="58" className="senior-physics-small">能量（J）</text>
        <line x1="63" y1={chartBottom} x2="352" y2={chartBottom} className="senior-physics-axis" />
        <line x1="63" y1="82" x2="63" y2={chartBottom} className="senior-physics-axis" />
        <line x1="63" y1={chartBottom - chartHeight} x2="352" y2={chartBottom - chartHeight} className="senior-physics-guide" />
        <rect x="112" y={chartBottom - potentialHeight} width="52" height={potentialHeight} rx="3" className="energy-potential-bar" />
        <rect x="196" y={chartBottom - kineticHeight} width="52" height={kineticHeight} rx="3" className="energy-kinetic-bar" />
        <rect x="280" y={chartBottom - chartHeight} width="52" height={chartHeight} rx="3" className="energy-total-bar" />
        <text x="138" y={Math.max(77, chartBottom - potentialHeight - 8)} textAnchor="middle" className="senior-physics-small">{format(state.potentialEnergy)} J</text>
        <text x="222" y={Math.max(77, chartBottom - kineticHeight - 8)} textAnchor="middle" className="senior-physics-small">{format(state.kineticEnergy)} J</text>
        <text x="306" y="82" textAnchor="middle" className="senior-physics-small">{format(state.totalEnergy)} J</text>
        <text x="138" y="266" textAnchor="middle" className="senior-physics-small">Eₚ</text>
        <text x="222" y="266" textAnchor="middle" className="senior-physics-small">Eₖ</text>
        <text x="306" y="266" textAnchor="middle" className="senior-physics-small">Eₚ+Eₖ</text>
        <text x="424" y="58" className="senior-physics-small">下落位置（m）</text>
        <line x1="515" y1={sceneGround} x2="646" y2={sceneGround} className="senior-physics-ground" />
        <line x1="533" y1={sceneGround - initialHeight * sceneScale} x2="533" y2={sceneGround} className="energy-height-guide" />
        <line x1="533" y1={sceneGround - initialHeight * sceneScale} x2="610" y2={sceneGround - initialHeight * sceneScale} className="senior-physics-guide" />
        <line x1="533" y1={objectY} x2="610" y2={objectY} className="energy-current-height" />
        <circle cx="575" cy={objectY} r="13" className="energy-falling-object" />
        {fraction > 0 && <line x1="575" y1={objectY + 18} x2="575" y2={Math.min(sceneGround - 6, objectY + 49)} className="energy-fall-arrow" markerEnd="url(#energy-fall-arrow)" />}
        <text x="543" y={Math.max(79, objectY - 21)} className="senior-physics-small">h={format(state.height)} m</text>
        <text x="544" y="284" className="senior-physics-small">h₀={format(initialHeight, 1)} m</text>
        <text x="419" y="112" className="senior-physics-caption">进度增加：Eₚ ↓，Eₖ ↑</text>
        <text x="419" y="130" className="senior-physics-caption">下落方向：−y</text>
      </svg>
      <div className="senior-physics-readouts" aria-live="polite">
        <div><span>重力势能 Eₚ</span><strong>{format(state.potentialEnergy)} J</strong></div>
        <div><span>动能 Eₖ</span><strong>{format(state.kineticEnergy)} J</strong></div>
        <div><span>总机械能</span><strong>{format(state.totalEnergy)} J</strong></div>
        <div><span>竖直速度 vᵧ（向上为正）</span><strong>{format(state.verticalVelocity)} m/s</strong></div>
      </div>
      <p className="senior-physics-note">忽略空气阻力和摩擦，物体从静止下落且只考虑重力；不模拟落地碰撞。图中速度方向向下，Eₚ+Eₖ 在本理想模型中保持为 mgh₀。</p>
    </div>
  );
}
