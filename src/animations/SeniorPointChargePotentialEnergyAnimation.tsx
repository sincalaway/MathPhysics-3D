import { seniorPointChargePotentialEnergyState } from '../lib/seniorPointChargePotentialEnergy';
import type { AnimationProps } from './types';

const clamp = (value: number | undefined, fallback: number, min: number, max: number) => {
  const n = Number.isFinite(value) ? (value as number) : fallback;
  return Math.min(max, Math.max(min, n));
};

const format = (value: number, digits = 2) => {
  if (value === 0) return '0';
  return value.toFixed(digits).replace(/\.0+$/, '').replace(/(\.\d*?)0+$/, '$1').replace('-', '−');
};
const signed = (value: number, digits = 2) => value > 0 ? `+${format(value, digits)}` : format(value, digits);
const signGlyph = (value: number) => value > 0 ? '+' : value < 0 ? '−' : '0';
const chargeColor = (value: number) => value > 0 ? '#e39b63' : value < 0 ? '#668cc7' : '#8b96a4';

export default function SeniorPointChargePotentialEnergyAnimation({ params, progress }: AnimationProps) {
  const sourceChargeMicroC = clamp(params.sourceChargeMicroC, 2, -5, 5);
  const testChargeMicroC = clamp(params.testChargeMicroC, 1, -5, 5);
  const distanceCm = clamp(params.distanceCm, 30, 10, 60);
  const state = seniorPointChargePotentialEnergyState(sourceChargeMicroC, testChargeMicroC, distanceCm);
  const p = Number.isFinite(progress) ? Math.max(0, Math.min(1, progress as number)) : 0;
  const step = p < 1 / 3 ? 1 : p < 2 / 3 ? 2 : 3;
  const sourceX = 132;
  const centerY = 174;
  const testX = 240 + ((distanceCm - 10) / 50) * 116;
  const potentialText = signed(state.potentialV, 2);
  const energyText = signed(state.potentialEnergyJ, 6);
  const ariaLabel = `真空中单个点电荷 Q=${signed(sourceChargeMicroC, 1)} 微库仑，试探电荷 q=${signed(testChargeMicroC, 1)} 微库仑，间距 r=${format(distanceCm, 1)} 厘米；无穷远处取零，电势 V=${potentialText} 伏，电势能 U=${energyText} 焦；电势与电势能均为标量，图示不表示力或运动`;
  const stepText = step === 1
    ? '步骤 1/3：标出源电荷 Q、试探电荷 q、距离 r，并选无穷远为零参考'
    : step === 2
      ? '步骤 2/3：计算点电荷电势 V=kₑQ/r；V 是标量且不依赖 q'
      : '步骤 3/3：计算 U=qV=kₑQq/r；U 的正负由 Qq 的符号决定';

  return (
    <div
      className="senior-physics-stage senior-point-charge-potential-energy-stage"
      role="region"
      aria-label="单个点电荷的电势与试探电荷电势能示意；可横向滚动，聚焦后使用左右方向键查看；图示不表示力或运动"
      tabIndex={0}
      data-testid="senior-point-charge-potential-energy-2d"
      data-step={step}
      data-potential-sign={state.potentialSign}
      data-energy-sign={state.energySign}
      data-potential-v={state.potentialV.toFixed(6)}
      data-potential-energy-j={state.potentialEnergyJ.toFixed(9)}
    >
      <svg className="senior-physics-svg" viewBox="0 0 760 350" role="img" aria-label={ariaLabel}>
        <text x="24" y="30" className="senior-physics-title">点电荷的电势与电势能</text>
        <text x="24" y="55" className="senior-physics-small">无穷远参考：V(∞)=0，U(∞)=0</text>
        <line x1={sourceX + 28} y1={centerY + 2} x2={testX - 20} y2={centerY + 2} stroke="#edc879" strokeWidth="1.5" strokeDasharray="5 5" />
        <line x1={sourceX + 28} y1={centerY - 5} x2={sourceX + 28} y2={centerY + 9} stroke="#edc879" />
        <line x1={testX - 20} y1={centerY - 5} x2={testX - 20} y2={centerY + 9} stroke="#edc879" />
        <text x={(sourceX + testX) / 2 + 4} y={centerY + 24} textAnchor="middle" className="senior-physics-small">r={format(distanceCm, 1)} cm</text>
        <circle cx={sourceX} cy={centerY} r="25" fill={chargeColor(sourceChargeMicroC)} stroke="#d7e2ec" strokeWidth="2" />
        <text x={sourceX} y={centerY + 7} textAnchor="middle" fill="#fff" fontSize="23" fontWeight="700">{signGlyph(sourceChargeMicroC)}</text>
        <text x={sourceX} y={centerY + 48} textAnchor="middle" className="senior-physics-small">源电荷 Q</text>
        <circle cx={testX} cy={centerY} r="19" fill={chargeColor(testChargeMicroC)} stroke="#d7e2ec" strokeWidth="2" />
        <text x={testX} y={centerY + 6} textAnchor="middle" fill="#fff" fontSize="19" fontWeight="700">{signGlyph(testChargeMicroC)}</text>
        <text x={testX} y={centerY + 43} textAnchor="middle" className="senior-physics-small">试探电荷 q</text>
        <text x="472" y="105" className="senior-physics-small">电势（标量）</text>
        <text x="472" y="135" className="senior-physics-caption" data-testid="point-charge-potential-v">V={potentialText} V</text>
        <text x="472" y="185" className="senior-physics-small">电势能</text>
        <text x="472" y="215" className="senior-physics-caption" data-testid="point-charge-potential-u">U={energyText} J</text>
        {step === 1 && <text x="24" y="320" className="senior-physics-caption">源电荷产生电势；q 是用于计算两电荷相互作用电势能的试探电荷。</text>}
        {step === 2 && <text x="24" y="320" className="senior-physics-caption">V(r)=kₑQ/r　·　Q＞0 时 V＞0，Q＜0 时 V＜0。</text>}
        {step === 3 && <text x="24" y="320" className="senior-physics-caption">U=qV=kₑQq/r　·　Qq＞0 时 U＞0，Qq＜0 时 U＜0。</text>}
        {step >= 2 && <text x="472" y="265" className="senior-physics-small">kₑ≈8.99×10⁹ N·m²/C²</text>}
        {step === 3 && <text x="472" y="292" className="senior-physics-small">1 V = 1 J/C</text>}
      </svg>
      <div className="senior-physics-readouts" aria-live="polite">
        <div><span>源电荷 Q</span><strong data-testid="point-charge-potential-source">{signed(sourceChargeMicroC, 1)} μC</strong></div>
        <div><span>试探电荷 q</span><strong data-testid="point-charge-potential-test">{signed(testChargeMicroC, 1)} μC</strong></div>
        <div><span>距离 r</span><strong data-testid="point-charge-potential-distance">{format(distanceCm, 1)} cm</strong></div>
        <div><span>电势 V</span><strong>{potentialText} V</strong></div>
        <div><span>电势能 U</span><strong>{energyText} J</strong></div>
      </div>
      <p className="senior-physics-note">{stepText}。只讨论真空中一个固定点电荷与一个试探电荷，r&gt;0；电势和电势能均无方向。图中间距为示意，进度只切换讲解步骤，不表示时间或真实运动。</p>
    </div>
  );
}
