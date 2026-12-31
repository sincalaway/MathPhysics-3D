import { seniorCoulombsLawState } from '../lib/seniorCoulombsLaw';
import type { AnimationProps } from './types';

const clamp = (value: number | undefined, fallback: number, min: number, max: number) => {
  const n = Number.isFinite(value) ? (value as number) : fallback;
  return Math.min(max, Math.max(min, n));
};

const format = (value: number, digits = 3) => {
  if (value === 0) return '0';
  return value.toFixed(digits).replace(/\.0+$/, '').replace(/(\.\d*?)0+$/, '$1').replace('-', '−');
};
const signed = (value: number) => value > 0 ? `+${format(value, 1)}` : format(value, 1);

export default function SeniorCoulombsLawAnimation({ params, progress }: AnimationProps) {
  const charge1MicroC = clamp(params.charge1MicroC, 2, -5, 5);
  const charge2MicroC = clamp(params.charge2MicroC, -3, -5, 5);
  const separationCm = clamp(params.separationCm, 30, 10, 100);
  const state = seniorCoulombsLawState(charge1MicroC, charge2MicroC, separationCm);
  const p = Number.isFinite(progress) ? Math.max(0, Math.min(1, progress)) : 0;
  const step = p < 1 / 3 ? 1 : p < 2 / 3 ? 2 : 3;
  const leftX = 172;
  const rightX = leftX + 132 + ((separationCm - 10) / 90) * 144;
  const axisY = 190;
  const forceLength = 72;
  const chargeColor = (charge: number) => charge > 0 ? '#e39b63' : charge < 0 ? '#668cc7' : '#8b96a4';
  const interactionLabel = state.interaction === 'attractive' ? '相互吸引' : state.interaction === 'repulsive' ? '相互排斥' : '至少一电荷为零，静电力为零';
  const directionLabel = (direction: number) => direction < 0 ? '向左' : direction > 0 ? '向右' : '无方向';
  const ariaLabel = `真空中两个点电荷沿直线相距 ${format(separationCm, 1)} 厘米，q₁=${signed(charge1MicroC)} 微库仑，q₂=${signed(charge2MicroC)} 微库仑；${interactionLabel}，力大小 ${format(state.forceMagnitudeN, 5)} 牛，q₁ 所受力${directionLabel(state.forceOnCharge1Direction)}、q₂ 所受力${directionLabel(state.forceOnCharge2Direction)}，两力大小相等、方向相反`;
  const q1Text = charge1MicroC > 0 ? '+' : charge1MicroC < 0 ? '−' : '0';
  const q2Text = charge2MicroC > 0 ? '+' : charge2MicroC < 0 ? '−' : '0';
  const stepText = step === 1
    ? '步骤 1/3：标出两点电荷和中心距 r'
    : step === 2
      ? `步骤 2/3：${interactionLabel}；两电荷受力大小相等、方向相反`
      : '步骤 3/3：代入库仑定律计算力的大小';

  return (
    <div
      className="senior-physics-stage senior-coulombs-law-stage"
      role="region"
      aria-label="库仑定律示意；可横向滚动，聚焦后使用左右方向键查看；图示不按比例"
      tabIndex={0}
      data-testid="senior-coulombs-law-2d"
      data-step={step}
      data-interaction={state.interaction}
    >
      <svg className="senior-physics-svg" viewBox="0 0 760 350" role="img" aria-label={ariaLabel}>
        <defs>
          <marker id="coulombs-force-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M0 0L10 5L0 10z" fill="#70d8c0" />
          </marker>
        </defs>
        <text x="24" y="30" className="senior-physics-title">库仑定律 · 两个点电荷之间的静电力</text>
        <text x="24" y="55" className="senior-physics-small">q₁={signed(charge1MicroC)} μC　q₂={signed(charge2MicroC)} μC　r={format(separationCm, 1)} cm</text>
        <line x1={leftX} y1={axisY} x2={rightX} y2={axisY} stroke="#8295a7" strokeWidth="2" />
        <circle cx={leftX} cy={axisY} r="27" fill={chargeColor(charge1MicroC)} stroke="#d7e2ec" strokeWidth="2" />
        <circle cx={rightX} cy={axisY} r="27" fill={chargeColor(charge2MicroC)} stroke="#d7e2ec" strokeWidth="2" />
        <text x={leftX} y={axisY + 7} textAnchor="middle" fill="#fff" fontSize="24" fontWeight="700">{q1Text}</text>
        <text x={rightX} y={axisY + 7} textAnchor="middle" fill="#fff" fontSize="24" fontWeight="700">{q2Text}</text>
        <text x={leftX} y="238" textAnchor="middle" className="senior-physics-small">q₁</text>
        <text x={rightX} y="238" textAnchor="middle" className="senior-physics-small">q₂</text>
        <line x1={leftX} y1="258" x2={rightX} y2="258" stroke="#92a4b6" strokeDasharray="5 4" />
        <line x1={leftX} y1="251" x2={leftX} y2="265" stroke="#92a4b6" />
        <line x1={rightX} y1="251" x2={rightX} y2="265" stroke="#92a4b6" />
        <text x={(leftX + rightX) / 2 - 18} y="282" className="senior-physics-small">r</text>
        {step >= 2 && state.interaction !== 'neutral' && <g stroke="#70d8c0" strokeWidth="3" markerEnd="url(#coulombs-force-arrow)">
          <line data-testid="coulombs-force-on-q1" data-direction={state.forceOnCharge1Direction} x1={leftX + state.forceOnCharge1Direction * 31} y1="113" x2={leftX + state.forceOnCharge1Direction * (31 + forceLength)} y2="113" />
          <line data-testid="coulombs-force-on-q2" data-direction={state.forceOnCharge2Direction} x1={rightX + state.forceOnCharge2Direction * 31} y1="113" x2={rightX + state.forceOnCharge2Direction * (31 + forceLength)} y2="113" />
          <text x={leftX} y="95" textAnchor="middle" fill="#70d8c0" fontSize="13">q₁ 所受力</text>
          <text x={rightX} y="95" textAnchor="middle" fill="#70d8c0" fontSize="13">q₂ 所受力</text>
        </g>}
        {step === 1 && <text x="24" y="320" className="senior-physics-caption">先确定两电荷间距；中心距 r 越大，作用力越小。</text>}
        {step === 2 && <text x="24" y="320" className="senior-physics-caption">{interactionLabel} · 方向由电荷符号决定，不表示运动轨迹。</text>}
        {step === 3 && <text x="24" y="320" className="senior-physics-caption">F = kₑ |q₁q₂| / r²　·　kₑ ≈ 8.99×10⁹ N·m²/C²</text>}
        <text x="574" y="124" className="senior-physics-small">相互作用：{state.interaction === 'attractive' ? '吸引' : state.interaction === 'repulsive' ? '排斥' : '零力'}</text>
        <text x="574" y="158" className="senior-physics-caption">方向沿两电荷连线</text>
        {step === 3 && <text x="574" y="192" className="senior-physics-small">|F| = {format(state.forceMagnitudeN, 5)} N</text>}
        <text x="574" y="228" className="senior-physics-caption">两个作用力等大反向</text>
      </svg>
      <div className="senior-physics-readouts" aria-live="polite">
        <div><span>电荷 q₁</span><strong data-testid="coulombs-q1">{signed(charge1MicroC)} μC</strong></div>
        <div><span>电荷 q₂</span><strong data-testid="coulombs-q2">{signed(charge2MicroC)} μC</strong></div>
        <div><span>中心距 r</span><strong data-testid="coulombs-r">{format(separationCm, 1)} cm</strong></div>
        <div><span>静电力大小 |F|</span><strong data-testid="coulombs-force">{format(state.forceMagnitudeN, 5)} N</strong></div>
      </div>
      <p className="senior-physics-note">{stepText}。模型只含真空中两个点电荷的一维静电相互作用；电荷若为零则力为零。动画方向箭头不按力大小缩放，图示不按比例。</p>
    </div>
  );
}
