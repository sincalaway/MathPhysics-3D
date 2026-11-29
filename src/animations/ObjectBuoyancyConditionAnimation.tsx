import type { AnimationProps } from './types';
import { objectBuoyancyState } from '../lib/objectBuoyancy';

const tendencyLabels = {
  rising: '上浮趋势（初始加速度向上）',
  neutral: '中性（初始加速度为零）',
  sinking: '下沉趋势（初始加速度向下）',
} as const;

const stepLabels = [
  '① 确认完全浸没：V排 = V',
  '② 计算向上的浮力 F浮',
  '③ 比较向下的物重 G',
  '④ 判断合力与初始加速度',
];

function n2(value: number): string {
  return value.toFixed(2);
}

export default function ObjectBuoyancyConditionAnimation({ params, progress }: AnimationProps) {
  const fluidDensity = params.fluidDensity ?? 1000;
  const objectDensity = params.objectDensity ?? 800;
  const volumeLiters = params.volumeLiters ?? 2;
  const state = objectBuoyancyState(fluidDensity, objectDensity, volumeLiters / 1000, 9.8);
  const maxForce = Math.max(state.buoyantForceN, state.weightN);
  const buoyancyLength = 82 * state.buoyantForceN / maxForce;
  const weightLength = 82 * state.weightN / maxForce;
  const step = Math.min(3, Math.floor(Math.max(0, Math.min(1, progress)) * 4));
  const relation = state.tendency === 'rising'
    ? 'ρ液 > ρ物'
    : state.tendency === 'sinking' ? 'ρ液 < ρ物' : 'ρ液 = ρ物';
  const signedNetForce = state.netForceN > 0 ? `+${n2(state.netForceN)}` : n2(state.netForceN);
  const netDirection = state.tendency === 'rising' ? '向上' : state.tendency === 'sinking' ? '向下' : '为零';
  const forceAria = `完全浸没受力示意：液体密度 ${fluidDensity} 千克每立方米，物体密度 ${objectDensity} 千克每立方米，体积 ${volumeLiters} 升；浮力 ${n2(state.buoyantForceN)} 牛，物重 ${n2(state.weightN)} 牛，合力 ${signedNetForce} 牛，${tendencyLabels[state.tendency]}。`;

  return (
    <div className="physics-model-stage buoyancy-condition-stage">
      <div className="senior-physics-stage buoyancy-condition-scroll" role="region" tabIndex={0} aria-label="浮沉受力示意图；可横向滚动，聚焦后使用左右方向键查看">
        <svg className="senior-physics-svg buoyancy-condition-svg" viewBox="0 0 760 270" role="img" aria-label={forceAria}>
          <defs>
            <marker id="object-buoyancy-arrow-up" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#70d8c0" /></marker>
            <marker id="object-buoyancy-arrow-down" viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" fill="#edc879" /></marker>
          </defs>
          <text x="30" y="25" className="senior-physics-title">完全浸没 · 从静止释放前</text>
          <rect x="28" y="42" width="246" height="203" rx="11" className="object-buoyancy-tank" />
          <rect x="31" y="76" width="240" height="166" className="object-buoyancy-water" />
          <path d="M32 76 Q45 70 58 76 T84 76 T110 76 T136 76 T162 76 T188 76 T214 76 T240 76 T270 76" className="object-buoyancy-waterline" />
          <text x="43" y="64" className="senior-physics-small">静止、均匀液体</text>
          <rect x="119" y="116" width="68" height="64" rx="5" className="object-buoyancy-body" />
          <text x="153" y="144" textAnchor="middle" className="object-buoyancy-body-label">ρ物</text>
          <text x="153" y="161" textAnchor="middle" className="object-buoyancy-body-small">完全浸没</text>
          {step >= 1 && <g className="object-buoyancy-force object-buoyancy-force--up">
            <line x1="96" y1="148" x2="96" y2={148 - buoyancyLength} markerEnd="url(#object-buoyancy-arrow-up)" />
            <text x="54" y={Math.max(57, 148 - buoyancyLength - 9)} className="object-buoyancy-force-label">F浮 ↑</text>
          </g>}
          {step >= 2 && <g className="object-buoyancy-force object-buoyancy-force--down">
            <line x1="210" y1="148" x2="210" y2={148 + weightLength} markerEnd="url(#object-buoyancy-arrow-down)" />
            <text x="216" y={Math.min(233, 148 + weightLength + 15)} className="object-buoyancy-force-label">G ↓</text>
          </g>}
          <text x="151" y="264" textAnchor="middle" className="senior-physics-caption">物体位置固定；不表示运动轨迹</text>

          <rect x="306" y="42" width="423" height="203" rx="11" className="object-buoyancy-panel" />
          <text x="326" y="67" className="senior-physics-title">浮力与物重（同一体积，N）</text>
          <text x="326" y="94" className="senior-physics-small">F浮 = {n2(state.buoyantForceN)} N</text>
          <rect x="326" y="101" width="370" height="12" rx="6" className="object-buoyancy-track" />
          <rect x="326" y="101" width={370 * state.buoyantForceN / maxForce} height="12" rx="6" className="object-buoyancy-bar object-buoyancy-bar--buoyancy" />
          <text x="326" y="137" className="senior-physics-small">G = {n2(state.weightN)} N</text>
          <rect x="326" y="144" width="370" height="12" rx="6" className="object-buoyancy-track" />
          <rect x="326" y="144" width={370 * state.weightN / maxForce} height="12" rx="6" className="object-buoyancy-bar object-buoyancy-bar--weight" />
          <text x="326" y="182" className="senior-physics-small">密度关系：{relation}</text>
          <text x="326" y="203" className="object-buoyancy-result">F合 = {signedNetForce} N（向上为正）</text>
          <text x="326" y="226" className="object-buoyancy-result-small">初始加速度：{netDirection} · {tendencyLabels[state.tendency]}</text>
          {step >= 3 && <path d="M695 181 l8 8 15 -18" className="object-buoyancy-check" />}
        </svg>
      </div>
      <div className="buoyancy-condition-steps" aria-label="讲解步骤">
        {stepLabels.map((label, index) => <span key={label} data-testid={index === step ? 'buoyancy-condition-step' : undefined} className={index === step ? 'buoyancy-condition-step is-active' : 'buoyancy-condition-step'} aria-current={index === step ? 'step' : undefined}>{label}</span>)}
      </div>
      <div className="senior-physics-readouts buoyancy-condition-readouts" data-testid="buoyancy-condition-readout">
        <div><span>液体密度 ρ液</span><strong>{fluidDensity} kg/m³</strong></div>
        <div><span>物体密度 ρ物</span><strong>{objectDensity} kg/m³</strong></div>
        <div><span>体积 V排=V</span><strong>{volumeLiters.toFixed(1)} L</strong></div>
        <div><span>浮力 F浮</span><strong>{n2(state.buoyantForceN)} N</strong></div>
        <div><span>物重 G</span><strong>{n2(state.weightN)} N</strong></div>
        <div><span>合力 F合</span><strong>{signedNetForce} N · {netDirection}</strong></div>
      </div>
      <p className="senior-physics-note">箭头与条形在共同线性比例尺上表示两力大小；讲解进度只切换说明步骤，不代表物理时间。浮沉结论仅指静止释放瞬间的合力和初始加速度，不模拟后续运动或最终平衡。</p>
    </div>
  );
}
