import { seniorTwoPointChargeElectricPotentialSuperpositionState } from '../lib/seniorTwoPointChargeElectricPotentialSuperposition';
import type { AnimationProps } from './types';

const clamp = (value: number | undefined, fallback: number, min: number, max: number) => {
  const n = Number.isFinite(value) ? (value as number) : fallback;
  return Math.min(max, Math.max(min, n));
};

const format = (value: number, digits = 2) => {
  if (value === 0) return '0';
  return value.toFixed(digits).replace(/\.0+$/, '').replace(/(\.\d*?)0+$/, '$1').replace('-', '−');
};
const signed = (value: number) => value > 0 ? `+${format(value, 1)}` : format(value, 1);

export default function SeniorTwoPointChargeElectricPotentialSuperpositionAnimation({ params, progress }: AnimationProps) {
  const charge1MicroC = clamp(params.charge1MicroC, 2, -5, 5);
  const charge2MicroC = clamp(params.charge2MicroC, -1, -5, 5);
  const distance1Cm = clamp(params.distance1Cm, 20, 10, 60);
  const distance2Cm = clamp(params.distance2Cm, 40, 10, 60);
  const state = seniorTwoPointChargeElectricPotentialSuperpositionState(
    charge1MicroC,
    charge2MicroC,
    distance1Cm,
    distance2Cm,
  );
  const p = Number.isFinite(progress) ? Math.max(0, Math.min(1, progress)) : 0;
  const step = p < 1 / 3 ? 1 : p < 2 / 3 ? 2 : 3;
  const leftX = 125;
  const rightX = 635;
  const pointX = leftX + (rightX - leftX) * distance1Cm / (distance1Cm + distance2Cm);
  const chargeColor = (charge: number) => charge > 0 ? '#e39b63' : charge < 0 ? '#668cc7' : '#8b96a4';
  const chargeSign = (charge: number) => charge > 0 ? '+' : charge < 0 ? '−' : '0';
  const ariaLabel = `真空中同一直线两个静止点电荷的标量电势叠加；q₁=${signed(charge1MicroC)} 微库仑在左，q₂=${signed(charge2MicroC)} 微库仑在右；场点 P 严格位于两者之间，r₁=${format(distance1Cm, 1)} 厘米、r₂=${format(distance2Cm, 1)} 厘米；V₁=${format(state.potential1V)} 伏，V₂=${format(state.potential2V)} 伏，总电势 V=${format(state.totalPotentialV)} 伏；电势是标量，各项按带符号代数相加，不表示方向；无穷远取零电势`;
  const stepText = step === 1
    ? '步骤 1/3：定位两个固定源电荷与严格位于其间的场点 P。'
    : step === 2
      ? '步骤 2/3：分别计算每个源电荷在 P 处产生的标量电势。'
      : '步骤 3/3：将带符号的两个电势作代数相加；结果正负不表示方向。';

  return (
    <div
      className="senior-physics-stage senior-two-point-charge-potential-stage"
      role="region"
      aria-label="两点电荷标量电势叠加示意；场点位于两源之间；可横向滚动，聚焦后使用左右方向键查看；电势是标量，不画方向箭头"
      tabIndex={0}
      data-testid="senior-two-point-charge-electric-potential-superposition-2d"
      data-step={step}
      data-total-potential={format(state.totalPotentialV)}
    >
      <svg className="senior-physics-svg" viewBox="0 0 760 350" role="img" aria-label={ariaLabel}>
        <text x="24" y="28" className="senior-physics-title">同一直线上两个点电荷的标量电势叠加</text>
        <text x="24" y="51" className="senior-physics-small">真空 · q₁ 在左，q₂ 在右 · P 严格位于两者之间 · V(∞)=0</text>
        <line x1="82" y1="137" x2="680" y2="137" className="senior-physics-axis" />
        <text x="687" y="141" className="senior-physics-small">位置轴</text>
        <text x={leftX} y="91" textAnchor="middle" className="senior-physics-small">q₁</text>
        <text x={rightX} y="91" textAnchor="middle" className="senior-physics-small">q₂</text>
        <circle cx={leftX} cy="137" r="22" fill={chargeColor(charge1MicroC)} stroke="#d7e2ec" strokeWidth="2" />
        <text x={leftX} y="144" textAnchor="middle" fill="#fff" fontSize="20" fontWeight="700">{chargeSign(charge1MicroC)}</text>
        <circle cx={rightX} cy="137" r="22" fill={chargeColor(charge2MicroC)} stroke="#d7e2ec" strokeWidth="2" />
        <text x={rightX} y="144" textAnchor="middle" fill="#fff" fontSize="20" fontWeight="700">{chargeSign(charge2MicroC)}</text>
        <circle cx={pointX} cy="137" r="5" fill="#edc879" stroke="#fff1ba" strokeWidth="1.4" data-testid="two-point-potential-observation-point" />
        <text x={pointX} y="117" textAnchor="middle" className="senior-physics-small">P</text>
        <line x1={leftX} y1="184" x2={pointX} y2="184" stroke="#edc879" strokeWidth="1.2" strokeDasharray="4 4" />
        <line x1={pointX} y1="184" x2={rightX} y2="184" stroke="#edc879" strokeWidth="1.2" strokeDasharray="4 4" />
        <line x1={leftX} y1="178" x2={leftX} y2="190" stroke="#edc879" />
        <line x1={pointX} y1="178" x2={pointX} y2="190" stroke="#edc879" />
        <line x1={rightX} y1="178" x2={rightX} y2="190" stroke="#edc879" />
        <text x={(leftX + pointX) / 2} y="204" textAnchor="middle" className="senior-physics-small">r₁={format(distance1Cm, 1)} cm</text>
        <text x={(pointX + rightX) / 2} y="204" textAnchor="middle" className="senior-physics-small">r₂={format(distance2Cm, 1)} cm</text>
        {step === 1 && (
          <text x="70" y="260" className="senior-physics-caption">两段距离均大于零；电荷符号决定各自电势的正负。</text>
        )}
        {step >= 2 && (
          <g>
            <text x="70" y="246" className="senior-physics-caption">V₁=kₑq₁/r₁ = {format(state.potential1V)} V</text>
            <text x="70" y="270" className="senior-physics-caption">V₂=kₑq₂/r₂ = {format(state.potential2V)} V</text>
            <text x="70" y="294" className="senior-physics-small">电势为带符号标量；正、负号不表示空间方向。</text>
          </g>
        )}
        {step === 3 && (
          <g>
            <line x1="70" y1="305" x2="690" y2="305" className="senior-physics-guide" />
            <text data-testid="two-point-potential-sum-equation" x="70" y="326" className="senior-physics-caption">V=V₁+V₂=kₑ(q₁/r₁+q₂/r₂) = {format(state.totalPotentialV)} V</text>
            {state.totalPotentialV === 0 && <text x="70" y="344" className="senior-physics-small">零电势表示代数抵消，不据此推定电场为零。</text>}
          </g>
        )}
      </svg>
      <div className="senior-physics-readouts senior-two-point-charge-potential-readouts" aria-live="polite">
        <div><span>q₁ 的电势贡献 V₁</span><strong data-testid="two-point-potential-v1">{format(state.potential1V)} V</strong></div>
        <div><span>q₂ 的电势贡献 V₂</span><strong data-testid="two-point-potential-v2">{format(state.potential2V)} V</strong></div>
        <div><span>合电势 V=V₁+V₂</span><strong data-testid="two-point-total-potential">{format(state.totalPotentialV)} V</strong></div>
      </div>
      <p className="senior-physics-note">{stepText} 两个源电荷均固定且 P 不与源重合；无穷远取零电势。电势是标量，进度只切换讲解步骤，不表示运动。</p>
    </div>
  );
}
