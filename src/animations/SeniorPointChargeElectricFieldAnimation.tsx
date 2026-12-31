import { seniorPointChargeElectricFieldState } from '../lib/seniorPointChargeElectricField';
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

export default function SeniorPointChargeElectricFieldAnimation({ params, progress }: AnimationProps) {
  const chargeMicroC = clamp(params.chargeMicroC, 2, -5, 5);
  const distanceCm = clamp(params.distanceCm, 30, 10, 100);
  const state = seniorPointChargeElectricFieldState(chargeMicroC, distanceCm);
  const p = Number.isFinite(progress) ? Math.max(0, Math.min(1, progress)) : 0;
  const step = p < 1 / 3 ? 1 : p < 2 / 3 ? 2 : 3;
  const centerX = 250;
  const centerY = 170;
  const pointRadius = 56 + ((distanceCm - 10) / 90) * 76;
  const pointX = centerX + pointRadius;
  const rayAngles = [45, 90, 135, 180, 225, 270, 315];
  const directionLabel = state.direction === 'outward' ? '径向向外' : state.direction === 'inward' ? '径向向内' : '方向无定义';
  const chargeColor = chargeMicroC > 0 ? '#e39b63' : chargeMicroC < 0 ? '#668cc7' : '#8b96a4';
  const chargeSign = chargeMicroC > 0 ? '+' : chargeMicroC < 0 ? '−' : '0';
  const vectorStart = state.radialDirection > 0 ? pointX + 13 : pointX - 13;
  const vectorEnd = state.radialDirection > 0 ? pointX + 63 : pointX - 63;
  const ariaLabel = `真空中单个静止点电荷 Q=${signed(chargeMicroC)} 微库仑；场点 P 距源电荷 ${format(distanceCm, 1)} 厘米，电场强度大小 ${format(state.fieldMagnitudeNPerC)} 牛每库仑，${directionLabel}；图示为三维球对称电场的二维截面，箭头长度不表示场强大小`;
  const stepText = step === 1
    ? '步骤 1/3：确定源电荷 Q、场点 P 和距离 r'
    : step === 2
      ? `步骤 2/3：以正试探电荷受力方向定义电场方向；当前为${directionLabel}`
      : '步骤 3/3：场强按距离平方反比变化';

  return (
    <div
      className="senior-physics-stage senior-point-charge-electric-field-stage"
      role="region"
      aria-label="单个点电荷电场二维截面示意；可横向滚动，聚焦后使用左右方向键查看；箭头长度和图示不按比例"
      tabIndex={0}
      data-testid="senior-point-charge-electric-field-2d"
      data-step={step}
      data-direction={state.direction}
    >
      <svg className="senior-physics-svg" viewBox="0 0 760 350" role="img" aria-label={ariaLabel}>
        <defs>
          <marker id="point-charge-electric-field-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M0 0L10 5L0 10z" fill="#70d8c0" />
          </marker>
        </defs>
        <text x="24" y="30" className="senior-physics-title">单个点电荷的电场 · 场强与方向</text>
        <text x="24" y="55" className="senior-physics-small">Q={signed(chargeMicroC)} μC　r={format(distanceCm, 1)} cm</text>
        <circle cx={centerX} cy={centerY} r={pointRadius} fill="none" stroke="#edc879" strokeOpacity=".5" strokeDasharray="5 5" data-testid="point-charge-field-distance-ring" />
        {step >= 2 && state.direction !== 'undefined' && <g stroke="#70d8c0" strokeWidth="2" markerEnd="url(#point-charge-electric-field-arrow)" aria-label={state.direction === 'outward' ? '电场径向向外' : '电场径向向内'}>
          {rayAngles.map((angle) => {
            const radians = angle * Math.PI / 180;
            const ux = Math.cos(radians);
            const uy = Math.sin(radians);
            const innerX = centerX + ux * 38;
            const innerY = centerY + uy * 38;
            const outerX = centerX + ux * 145;
            const outerY = centerY + uy * 145;
            const outward = state.radialDirection > 0;
            return <line
              key={angle}
              data-testid="point-charge-field-line"
              data-angle={angle}
              x1={outward ? innerX : outerX}
              y1={outward ? innerY : outerY}
              x2={outward ? outerX : innerX}
              y2={outward ? outerY : innerY}
            />;
          })}
        </g>}
        <line x1={centerX} y1={centerY + 38} x2={pointX} y2={centerY + 38} stroke="#edc879" strokeWidth="1.2" strokeDasharray="4 4" />
        <line x1={centerX} y1={centerY + 32} x2={centerX} y2={centerY + 44} stroke="#edc879" />
        <line x1={pointX} y1={centerY + 32} x2={pointX} y2={centerY + 44} stroke="#edc879" />
        <text x={(centerX + pointX) / 2 - 4} y={centerY + 57} className="senior-physics-small">r</text>
        <circle cx={centerX} cy={centerY} r="26" fill={chargeColor} stroke="#d7e2ec" strokeWidth="2" />
        <text x={centerX} y={centerY + 6} textAnchor="middle" fill="#fff" fontSize="22" fontWeight="700">{chargeSign}</text>
        <text x={centerX} y={centerY + 49} textAnchor="middle" className="senior-physics-small">源电荷 Q</text>
        <circle cx={pointX} cy={centerY} r="6" fill="#edc879" stroke="#fff1ba" strokeWidth="1.4" data-testid="point-charge-field-point" />
        <text x={pointX} y={centerY - 15} textAnchor="middle" className="senior-physics-small">P</text>
        {step >= 2 && state.direction !== 'undefined' && <line
          data-testid="point-charge-field-vector"
          data-direction={state.radialDirection}
          x1={vectorStart}
          y1={centerY}
          x2={vectorEnd}
          y2={centerY}
          stroke="#70d8c0"
          strokeWidth="3"
          markerEnd="url(#point-charge-electric-field-arrow)"
        />}
        {step === 1 && <text x="24" y="320" className="senior-physics-caption">P 是场点，不是另一源电荷；r 从 Q 指向 P。</text>}
        {step === 2 && <text x="24" y="320" className="senior-physics-caption">{chargeMicroC > 0 ? 'Q＞0：正试探电荷受力背离 Q，电场向外。' : chargeMicroC < 0 ? 'Q＜0：正试探电荷受力指向 Q，电场向内。' : 'Q=0：电场强度为零，方向无定义。'}</text>}
        {step === 3 && <text x="24" y="320" className="senior-physics-caption">E = kₑ |Q| / r²　·　Q≠0 时 r 加倍，E 变为 ¼。</text>}
        <text x="492" y="102" className="senior-physics-small">电场方向</text>
        <text x="492" y="132" className="senior-physics-caption">{directionLabel}</text>
        {step === 3 && <>
          <text x="492" y="184" className="senior-physics-small">E = kₑ |Q| / r²</text>
          <text x="492" y="214" className="senior-physics-caption">kₑ ≈ 8.99×10⁹ N·m²/C²</text>
          <text x="492" y="244" className="senior-physics-caption">单位：N/C</text>
        </>}
      </svg>
      <div className="senior-physics-readouts" aria-live="polite">
        <div><span>源电荷 Q</span><strong data-testid="point-charge-field-q">{signed(chargeMicroC)} μC</strong></div>
        <div><span>场点距离 r</span><strong data-testid="point-charge-field-r">{format(distanceCm, 1)} cm</strong></div>
        <div><span>电场强度 E</span><strong data-testid="point-charge-field-magnitude">{format(state.fieldMagnitudeNPerC)} N/C</strong></div>
        <div><span>电场方向</span><strong data-testid="point-charge-field-direction">{directionLabel}</strong></div>
      </div>
      <p className="senior-physics-note">{stepText}。只含真空中一个静止点电荷，场点满足 r&gt;0。圆形场线是三维球对称的二维截面示意；方向箭头长度不表示电场强度大小，进度只切换讲解步骤。</p>
    </div>
  );
}
