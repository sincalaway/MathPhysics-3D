import { kineticFrictionState } from '../lib/kineticFriction';
import type { AnimationProps } from './types';

const explanationSteps = [
  '先确认物体已相对静止水平面滑动；这里不讨论尚未滑动时的静摩擦。',
  '水平面上竖直方向无加速度且只有重力与支持力，因此 N = mg。',
  '按接触面选取 μₖ，以经验近似 fₖ ≈ μₖN 求动摩擦力大小。',
  '摩擦力沿接触面，方向与物体相对水平面的滑动方向相反。',
  '默认例：N = 2×9.8 = 19.6 N，fₖ ≈ 0.30×19.6 = 5.88 N。',
];

function format(value: number, maximumFractionDigits = 2): string {
  return value.toLocaleString('en-US', { maximumFractionDigits });
}

export default function KineticFrictionAnimation({ params, progress }: AnimationProps) {
  const massKg = Number.isFinite(params.massKg) && params.massKg > 0 ? params.massKg : 2;
  const kineticCoefficient = Number.isFinite(params.kineticCoefficient) && params.kineticCoefficient >= 0
    ? params.kineticCoefficient
    : 0.3;
  const slidingDirection = params.slidingDirection === -1 ? -1 : 1;
  const fraction = Number.isFinite(progress) ? Math.max(0, Math.min(1, progress)) : 0;
  const stepIndex = Math.min(explanationSteps.length - 1, Math.floor(fraction * explanationSteps.length));
  const state = kineticFrictionState(massKg, kineticCoefficient, slidingDirection);
  const motionX1 = slidingDirection === 1 ? 145 : 285;
  const motionX2 = slidingDirection === 1 ? 285 : 145;
  const frictionX1 = slidingDirection === 1 ? 285 : 145;
  const frictionX2 = slidingDirection === 1 ? 145 : 285;
  const massText = format(massKg, 1);
  const coefficientText = format(kineticCoefficient, 2);
  const normalText = format(state.normalForceN);
  const frictionText = format(state.frictionMagnitudeN);
  const hasFriction = state.frictionMagnitudeN > 0;
  const accessibleLabel = `水平面上已发生相对滑动的物体：质量 ${massText} 千克，相对水平面${state.slidingDirectionLabel}滑动；取 g=9.8 米每二次方秒，支持力 N=${normalText} 牛，动摩擦因数 μk=${coefficientText}，按经验近似估算动摩擦力大小 ${frictionText} 牛，方向${state.frictionDirectionLabel}。箭头不按量值缩放；讲解进度不表示减速或真实时间。`;

  return (
    <div className="physics-model-stage kinetic-friction-stage">
      <svg className="physics-visual kinetic-friction-visual" viewBox="0 0 820 360" role="img" aria-label={accessibleLabel}>
        <defs>
          <marker id="kinetic-friction-motion-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#70d8c0" />
          </marker>
          <marker id="kinetic-friction-force-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#73c8ff" />
          </marker>
          <marker id="kinetic-friction-weight-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#ff8d8d" />
          </marker>
          <marker id="kinetic-friction-normal-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#edc879" />
          </marker>
        </defs>

        <text x="22" y="26" className="physics-svg-title">水平面上已经滑动 · 方向与大小分开看</text>
        <line x1="35" y1="260" x2="390" y2="260" className="lever-beam" />
        <line x1="35" y1="268" x2="390" y2="268" stroke="#314b63" strokeWidth="2" />
        <rect x="165" y="184" width="100" height="64" rx="7" fill="#173c60" stroke="#73c8ff" strokeWidth="2" />
        <text x="215" y="220" textAnchor="middle" className="lever-equation">m = {massText} kg</text>
        <text x="215" y="281" textAnchor="middle" className="physics-svg-caption">静止水平面；物体相对它滑动</text>

        <line x1={motionX1} y1="166" x2={motionX2} y2="166" stroke="#70d8c0" strokeWidth="3" markerEnd="url(#kinetic-friction-motion-arrow)" />
        <text x="215" y="151" textAnchor="middle" className="physics-svg-label">相对滑动 {state.slidingDirectionLabel}</text>
        {hasFriction ? (
          <>
            <line data-testid="kinetic-friction-force-arrow" x1={frictionX1} y1="231" x2={frictionX2} y2="231" stroke="#73c8ff" strokeWidth="3" markerEnd="url(#kinetic-friction-force-arrow)" />
            <text x="215" y="248" textAnchor="middle" className="physics-svg-label">fₖ {state.frictionDirectionLabel}</text>
          </>
        ) : (
          <text x="215" y="248" textAnchor="middle" className="physics-svg-label">fₖ = 0 N</text>
        )}

        <line x1="215" y1="183" x2="215" y2="133" stroke="#ff8d8d" strokeWidth="3" markerEnd="url(#kinetic-friction-weight-arrow)" />
        <text x="226" y="127" className="physics-svg-label">mg 向下</text>
        <line x1="215" y1="259" x2="215" y2="251" stroke="#edc879" strokeWidth="3" markerEnd="url(#kinetic-friction-normal-arrow)" />
        <text x="227" y="260" className="physics-svg-label">N 向上</text>
        <text x="46" y="316" className="physics-svg-caption">图中箭头表示方向，不按力的大小缩放；不表示物体减速过程</text>

        <line x1="420" y1="42" x2="420" y2="328" className="lever-divider" />
        <text x="447" y="68" className="physics-svg-title">水平受力条件与经验近似</text>
        <text x="450" y="111" className="lever-equation">竖直平衡：N = mg</text>
        <text x="450" y="146" className="lever-torque-label">N = {massText} × 9.8 = {normalText} N</text>
        <text x="450" y="193" className="lever-equation">大小：fₖ ≈ μₖN</text>
        <text x="450" y="228" className="lever-torque-label">μₖ = {coefficientText}；fₖ ≈ {frictionText} N</text>
        <text x="450" y="274" className="lever-net-label">方向：与相对滑动方向相反</text>
        <text x="450" y="306" className="physics-svg-caption">μₖ 取决于接触面；公式是经验近似</text>
      </svg>

      <div className="physics-readouts kinetic-friction-readouts" data-testid="kinetic-friction-readout" aria-live="polite">
        <div><span>竖直支持力 N=mg</span><strong>{normalText} N</strong></div>
        <div><span>动摩擦力大小 fₖ≈μₖN</span><strong>{frictionText} N</strong></div>
        <div><span>物体相对水平面滑动</span><strong>{state.slidingDirectionLabel}</strong></div>
        <div><span>水平面作用于物体的动摩擦力</span><strong>{state.frictionDirectionLabel}</strong></div>
      </div>
      <p className="physics-caption" data-testid="kinetic-friction-step" role="status">讲解步骤 {stepIndex + 1}/{explanationSteps.length}：{explanationSteps[stepIndex]}</p>
      <p className="physics-caption">仅限已相对静止水平面滑动、竖直方向无加速度且只有重力与支持力的模型。fₖ≈μₖN 是依赖接触面的经验近似，不限定 μₖ 必须小于 1。摩擦力方向与相对滑动相反，但不单独决定加速度；本页不模拟静摩擦、起停、减速、倾斜面、润滑或速度依赖。讲解进度不是物理时间。</p>
    </div>
  );
}
