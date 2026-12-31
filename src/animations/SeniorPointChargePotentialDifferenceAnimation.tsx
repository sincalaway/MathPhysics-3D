import { seniorPointChargePotentialDifferenceState } from '../lib/seniorPointChargePotentialDifference';
import type { AnimationProps } from './types';

const clamp = (value: number | undefined, fallback: number, min: number, max: number) => {
  const n = Number.isFinite(value) ? (value as number) : fallback;
  return Math.min(max, Math.max(min, n));
};
const format = (value: number, digits = 2) => value === 0 ? '0' : value.toFixed(digits).replace(/\.0+$/, '').replace(/(\.\d*?)0+$/, '$1').replace('-', '−');
const signed = (value: number, digits = 2) => value > 0 ? `+${format(value, digits)}` : format(value, digits);
const chargeSign = (value: number) => value > 0 ? '+' : value < 0 ? '−' : '0';
const chargeColor = (value: number) => value > 0 ? '#e39b63' : value < 0 ? '#668cc7' : '#8b96a4';

export default function SeniorPointChargePotentialDifferenceAnimation({ params, progress }: AnimationProps) {
  const sourceChargeMicroC = clamp(params.sourceChargeMicroC, 2, -5, 5);
  const distanceACm = clamp(params.distanceACm, 20, 10, 60);
  const distanceBCm = clamp(params.distanceBCm, 40, 10, 60);
  const state = seniorPointChargePotentialDifferenceState(sourceChargeMicroC, distanceACm, distanceBCm);
  const p = Number.isFinite(progress) ? Math.max(0, Math.min(1, progress)) : 0;
  const step = p < 1 / 3 ? 1 : p < 2 / 3 ? 2 : 3;
  const sourceX = 110;
  const pointAX = 300;
  const pointBX = 300;
  const sourceY = 130;
  const pointAY = 130;
  const pointBY = 245;
  const potentialAText = signed(state.potentialAV);
  const potentialBText = signed(state.potentialBV);
  const deltaText = signed(state.deltaVAB);
  const ariaLabel = `真空中一个固定点电荷 Q=${signed(sourceChargeMicroC, 1)} 微库仑；观察点 A 距源 ${format(distanceACm, 1)} 厘米，B 距源 ${format(distanceBCm, 1)} 厘米；以无穷远为零电势，V_A=${potentialAText} 伏，V_B=${potentialBText} 伏，按 ΔV_AB=V_B−V_A 得 ${deltaText} 伏；A、B 仅以距离指定，径向示意不表示运动或比例`;
  const stepText = step === 1
    ? '步骤 1/3：固定源 Q 与观察点 A、B；只用 r_A、r_B 指定距离，图示不表示运动或实际比例'
    : step === 2
      ? '步骤 2/3：以无穷远为共同零点，分别计算 V_A=kₑQ/r_A 与 V_B=kₑQ/r_B'
      : '步骤 3/3：按明确次序 ΔV_AB=V_B−V_A；正负号表示电势差代数符号，不是方向箭头';

  return (
    <div className="senior-physics-stage senior-point-charge-potential-difference-stage" role="region" aria-label="单个点电荷产生的两点间电势差示意；可横向滚动，聚焦后使用左右方向键查看；A、B 由距离指定且不表示运动或实际比例" tabIndex={0} data-testid="senior-point-charge-potential-difference-2d" data-step={step} data-delta-sign={state.deltaSign} data-potential-a={state.potentialAV.toFixed(6)} data-potential-b={state.potentialBV.toFixed(6)} data-delta-v={state.deltaVAB.toFixed(6)}>
      <svg className="senior-physics-svg" viewBox="0 0 760 350" role="img" aria-label={ariaLabel}>
        <text x="24" y="28" className="senior-physics-title">单个点电荷产生的两点间电势差</text>
        <text x="24" y="51" className="senior-physics-small">真空 · 固定源 Q · V(∞)=0 · A、B 以距离指定</text>
        <circle cx={sourceX} cy={sourceY} r="24" fill={chargeColor(sourceChargeMicroC)} stroke="#d7e2ec" strokeWidth="2" />
        <text x={sourceX} y={sourceY + 7} textAnchor="middle" fill="#fff" fontSize="21" fontWeight="700">{chargeSign(sourceChargeMicroC)}</text>
        <text x={sourceX} y={sourceY + 46} textAnchor="middle" className="senior-physics-small">源电荷 Q</text>
        <line x1={sourceX + 27} y1={sourceY} x2={pointAX - 20} y2={pointAY} stroke="#edc879" strokeDasharray="5 5" />
        <line x1={sourceX + 27} y1={sourceY + 8} x2={pointBX - 20} y2={pointBY} stroke="#edc879" strokeDasharray="5 5" />
        <circle cx={pointAX} cy={pointAY} r="6" fill="#70d8c0" stroke="#dff6ef" strokeWidth="1.5" />
        <circle cx={pointBX} cy={pointBY} r="6" fill="#70d8c0" stroke="#dff6ef" strokeWidth="1.5" />
        <text x={pointAX + 14} y={pointAY + 4} className="senior-physics-small">A</text>
        <text x={pointBX + 14} y={pointBY + 4} className="senior-physics-small">B</text>
        <text x="190" y="112" className="senior-physics-small">r_A={format(distanceACm, 1)} cm</text>
        <text x="190" y="228" className="senior-physics-small">r_B={format(distanceBCm, 1)} cm</text>
        {step >= 2 && <g><text x="390" y="105" className="senior-physics-small">V_A=kₑQ/r_A</text><text x="390" y="130" className="senior-physics-caption">V_A={potentialAText} V</text><text x="390" y="175" className="senior-physics-small">V_B=kₑQ/r_B</text><text x="390" y="200" className="senior-physics-caption">V_B={potentialBText} V</text></g>}
        {step === 1 && <text x="24" y="320" className="senior-physics-caption">两条径向连线只表示源到观察点的距离，不表示粒子运动、方向或实际比例。</text>}
        {step === 2 && <text x="24" y="320" className="senior-physics-caption">V_A、V_B 都以同一无穷远零电势参考计算；电势是标量。</text>}
        {step === 3 && <g><line x1="24" y1="275" x2="720" y2="275" className="senior-physics-guide" /><text data-testid="point-charge-potential-difference-equation" x="24" y="302" className="senior-physics-caption">ΔV_AB=V_B−V_A=kₑQ(1/r_B−1/r_A)={deltaText} V</text><text x="24" y="326" className="senior-physics-small">{state.deltaSign === 'zero' ? '零电荷或 r_A=r_B 时，ΔV_AB=0。' : '正负号只表示 ΔV_AB 的代数结果，不表示空间方向。'}</text></g>}
      </svg>
      <div className="senior-physics-readouts senior-point-charge-potential-difference-readouts" aria-live="polite">
        <div><span>源电荷 Q</span><strong data-testid="potential-difference-source">{signed(sourceChargeMicroC, 1)} μC</strong></div>
        <div><span>点 A：r_A / V_A</span><strong data-testid="potential-difference-a">{format(distanceACm, 1)} cm / {potentialAText} V</strong></div>
        <div><span>点 B：r_B / V_B</span><strong data-testid="potential-difference-b">{format(distanceBCm, 1)} cm / {potentialBText} V</strong></div>
        <div><span>ΔV_AB=V_B−V_A</span><strong data-testid="potential-difference-delta">{deltaText} V</strong></div>
      </div>
      <p className="senior-physics-note">{stepText}。不引入试探电荷、电势能、电场矢量、多源、介质或粒子运动；进度只切换讲解阶段。</p>
    </div>
  );
}
