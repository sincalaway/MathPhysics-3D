import { seniorTwoPointChargeElectricFieldSuperpositionState } from '../lib/seniorTwoPointChargeElectricFieldSuperposition';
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

export default function SeniorTwoPointChargeElectricFieldSuperpositionAnimation({ params, progress }: AnimationProps) {
  const charge1MicroC = clamp(params.charge1MicroC, 2, -5, 5);
  const charge2MicroC = clamp(params.charge2MicroC, 1, -5, 5);
  const distance1Cm = clamp(params.distance1Cm, 20, 10, 60);
  const distance2Cm = clamp(params.distance2Cm, 40, 10, 60);
  const state = seniorTwoPointChargeElectricFieldSuperpositionState(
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
  const vectorScale = Math.max(
    Math.abs(state.field1X_NPerC),
    Math.abs(state.field2X_NPerC),
    Math.abs(state.netFieldX_NPerC),
    1,
  );
  const vectorLength = (value: number) => value === 0 ? 0 : Math.max(2, Math.abs(value) / vectorScale * 112);
  const directionLabel = state.netFieldDirection > 0
    ? '向右（沿 +x）'
    : state.netFieldDirection < 0 ? '向左（沿 −x）' : '方向无定义（合场为零）';
  const chargeColor = (charge: number) => charge > 0 ? '#e39b63' : charge < 0 ? '#668cc7' : '#8b96a4';
  const chargeSign = (charge: number) => charge > 0 ? '+' : charge < 0 ? '−' : '0';
  const ariaLabel = `真空中同一直线上两个静止点电荷；q1=${signed(charge1MicroC)} 微库仑在左，q2=${signed(charge2MicroC)} 微库仑在右；场点 P 在两者之间，r1=${format(distance1Cm, 1)} 厘米、r2=${format(distance2Cm, 1)} 厘米；E1x=${format(state.field1X_NPerC)} 牛每库仑，E2x=${format(state.field2X_NPerC)} 牛每库仑，合场 Ex=${format(state.netFieldX_NPerC)} 牛每库仑，${directionLabel}；矢量箭头长度仅为示意`;
  const stepText = step === 1
    ? '步骤 1/3：确定 q₁、q₂ 与位于二者之间的场点 P。'
    : step === 2
      ? '步骤 2/3：分别计算两源在 P 处的带符号 x 分量。'
      : '步骤 3/3：沿同一条 x 轴代数相加，合场方向由结果符号确定。';

  const vector = (testId: string, label: string, value: number, y: number, visible: boolean) => {
    if (!visible || value === 0) return null;
    const endX = pointX + Math.sign(value) * vectorLength(value);
    return (
      <line
        data-testid={testId}
        data-direction={Math.sign(value)}
        x1={pointX}
        y1={y}
        x2={endX}
        y2={y}
        stroke="#70d8c0"
        strokeWidth="3"
        markerEnd="url(#two-point-charge-field-arrow)"
        aria-label={`${label} ${format(value)} N/C，${value > 0 ? '向右' : '向左'}`}
      />
    );
  };

  return (
    <div
      className="senior-physics-stage senior-two-point-charge-field-stage"
      role="region"
      aria-label="两点电荷电场叠加一维示意；场点位于两源之间；可横向滚动，聚焦后使用左右方向键查看；箭头长度不表示绝对场强"
      tabIndex={0}
      data-testid="senior-two-point-charge-electric-field-superposition-2d"
      data-step={step}
      data-direction={state.netFieldDirection}
    >
      <svg className="senior-physics-svg" viewBox="0 0 760 350" role="img" aria-label={ariaLabel}>
        <defs>
          <marker id="two-point-charge-field-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M0 0L10 5L0 10z" fill="#70d8c0" />
          </marker>
        </defs>
        <text x="24" y="28" className="senior-physics-title">同一直线上两个点电荷的电场叠加</text>
        <text x="24" y="51" className="senior-physics-small">真空 · q₁ 在左，q₂ 在右 · 场点 P 严格位于两者之间</text>
        <line x1="82" y1="137" x2="680" y2="137" className="senior-physics-axis" />
        <text x="687" y="141" className="senior-physics-small">+x</text>
        <text x={leftX} y="91" textAnchor="middle" className="senior-physics-small">q₁</text>
        <text x={rightX} y="91" textAnchor="middle" className="senior-physics-small">q₂</text>
        <circle cx={leftX} cy="137" r="22" fill={chargeColor(charge1MicroC)} stroke="#d7e2ec" strokeWidth="2" />
        <text x={leftX} y="144" textAnchor="middle" fill="#fff" fontSize="20" fontWeight="700">{chargeSign(charge1MicroC)}</text>
        <circle cx={rightX} cy="137" r="22" fill={chargeColor(charge2MicroC)} stroke="#d7e2ec" strokeWidth="2" />
        <text x={rightX} y="144" textAnchor="middle" fill="#fff" fontSize="20" fontWeight="700">{chargeSign(charge2MicroC)}</text>
        <circle cx={pointX} cy="137" r="5" fill="#edc879" stroke="#fff1ba" strokeWidth="1.4" data-testid="two-point-charge-field-point" />
        <text x={pointX} y="117" textAnchor="middle" className="senior-physics-small">P</text>
        <line x1={leftX} y1="184" x2={pointX} y2="184" stroke="#edc879" strokeWidth="1.2" strokeDasharray="4 4" />
        <line x1={pointX} y1="184" x2={rightX} y2="184" stroke="#edc879" strokeWidth="1.2" strokeDasharray="4 4" />
        <line x1={leftX} y1="178" x2={leftX} y2="190" stroke="#edc879" />
        <line x1={pointX} y1="178" x2={pointX} y2="190" stroke="#edc879" />
        <line x1={rightX} y1="178" x2={rightX} y2="190" stroke="#edc879" />
        <text x={(leftX + pointX) / 2} y="204" textAnchor="middle" className="senior-physics-small">r₁={format(distance1Cm, 1)} cm</text>
        <text x={(pointX + rightX) / 2} y="204" textAnchor="middle" className="senior-physics-small">r₂={format(distance2Cm, 1)} cm</text>
        <text x="26" y="241" className="senior-physics-small">E₁</text>
        <text x="26" y="271" className="senior-physics-small">E₂</text>
        <text x="26" y="301" className="senior-physics-small">E₁+E₂</text>
        {vector('two-point-charge-e1-vector', 'E1x', state.field1X_NPerC, 237, step >= 2)}
        {vector('two-point-charge-e2-vector', 'E2x', state.field2X_NPerC, 267, step >= 2)}
        {vector('two-point-charge-net-vector', '合场 Ex', state.netFieldX_NPerC, 297, step >= 3)}
        {step === 1 && <text x="160" y="252" className="senior-physics-caption">先定位场点 P；两段距离均大于零。</text>}
        {step === 2 && <text x="160" y="326" className="senior-physics-caption">E₁ₓ=kₑq₁/r₁²　　E₂ₓ=−kₑq₂/r₂²</text>}
        {step === 3 && <text x="160" y="326" className="senior-physics-caption">Eₓ=E₁ₓ+E₂ₓ=kₑ(q₁/r₁²−q₂/r₂²)</text>}
      </svg>
      <div className="senior-physics-readouts" aria-live="polite">
        <div><span>q₁ 对 Eₓ 的贡献</span><strong data-testid="two-point-charge-e1">{format(state.field1X_NPerC)} N/C</strong></div>
        <div><span>q₂ 对 Eₓ 的贡献</span><strong data-testid="two-point-charge-e2">{format(state.field2X_NPerC)} N/C</strong></div>
        <div><span>合场 x 分量 Eₓ</span><strong data-testid="two-point-charge-net-field">{format(state.netFieldX_NPerC)} N/C</strong></div>
        <div><span>合场方向</span><strong data-testid="two-point-charge-net-direction">{directionLabel}</strong></div>
      </div>
      <p className="senior-physics-note">{stepText} q₁、q₂ 为带符号电荷；箭头表示方向，长度仅作示意。场点不与任一源电荷重合；合场为零时方向无定义，进度只切换讲解步骤。</p>
    </div>
  );
}
