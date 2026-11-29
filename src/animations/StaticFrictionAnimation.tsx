import { staticFrictionState } from '../lib/staticFriction';
import type { AnimationProps } from './types';

const explanationSteps = [
  '先确认物体仍相对水平面静止；此页只讨论尚未超过静摩擦上限的模型。',
  '若竖直方向只有重力与支持力且无加速度，则 N = mg。',
  '接触面决定经验上限 fₛ,max = μₛN；这不是实际静摩擦力的固定值。',
  '物体静止时，静摩擦按需要与单一水平外力平衡；超过上限后本模型停止。',
];

function format(value: number, maximumFractionDigits = 2): string {
  return value.toLocaleString('en-US', { maximumFractionDigits });
}

export default function StaticFrictionAnimation({ params, progress }: AnimationProps) {
  const massKg = Number.isFinite(params.massKg) && params.massKg > 0 ? params.massKg : 2;
  const staticCoefficient = Number.isFinite(params.staticCoefficient) && params.staticCoefficient >= 0
    ? params.staticCoefficient
    : 0.5;
  const appliedForceMagnitudeN = Number.isFinite(params.appliedForceN) && params.appliedForceN >= 0
    ? params.appliedForceN
    : 4;
  const appliedForceDirection = params.appliedForceDirection === -1 ? -1 : 1;
  const fraction = Number.isFinite(progress) ? Math.max(0, Math.min(1, progress)) : 0;
  const stepIndex = Math.min(explanationSteps.length - 1, Math.floor(fraction * explanationSteps.length));
  const state = staticFrictionState(massKg, staticCoefficient, appliedForceMagnitudeN, appliedForceDirection);
  const appliedX1 = appliedForceDirection === 1 ? 160 : 270;
  const appliedX2 = appliedForceDirection === 1 ? 270 : 160;
  const frictionDirection = -appliedForceDirection;
  const frictionX1 = frictionDirection === 1 ? 160 : 270;
  const frictionX2 = frictionDirection === 1 ? 270 : 160;
  const maximumText = format(state.maximumStaticFrictionN);
  const actualText = state.staticFrictionMagnitudeN === null ? '不适用' : format(state.staticFrictionMagnitudeN);
  const actualUnitSuffix = state.staticFrictionMagnitudeN === null ? '' : ' N';
  const actualAccessibleValue = state.staticFrictionMagnitudeN === null ? actualText : `${actualText} 牛`;
  const appliedText = format(appliedForceMagnitudeN);
  const coefficientText = format(staticCoefficient, 2);
  const massText = format(massKg, 1);
  const frictionArrowLabel = state.status === 'exceeded'
    ? '静摩擦无法平衡；本模型不显示起滑后的摩擦力'
    : `实际静摩擦力 ${actualText} 牛，方向${state.staticFrictionDirectionLabel}`;
  const accessibleLabel = `水平面上的${massText}千克物体仍静止，水平外力 ${appliedText} 牛，方向${state.appliedForceDirectionLabel}；静摩擦上限为 ${maximumText} 牛，实际静摩擦力 ${actualAccessibleValue}，${frictionArrowLabel}。${state.statusLabel}。`;

  return (
    <div className="physics-model-stage static-friction-stage">
      <svg className="physics-visual static-friction-visual" viewBox="0 0 820 360" role="img" aria-label={accessibleLabel}>
        <defs>
          <marker id="static-friction-applied-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#70d8c0" />
          </marker>
          <marker id="static-friction-response-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#73c8ff" />
          </marker>
          <marker id="static-friction-weight-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#ff8d8d" />
          </marker>
          <marker id="static-friction-normal-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#edc879" />
          </marker>
        </defs>

        <text x="22" y="26" className="physics-svg-title">水平面上仍静止 · 静摩擦会按需要响应</text>
        <line x1="35" y1="260" x2="390" y2="260" className="lever-beam" />
        <line x1="35" y1="268" x2="390" y2="268" stroke="#314b63" strokeWidth="2" />
        <rect x="165" y="184" width="100" height="64" rx="7" fill="#173c60" stroke="#73c8ff" strokeWidth="2" />
        <text x="215" y="220" textAnchor="middle" className="lever-equation">m = {massText} kg</text>
        <text x="215" y="289" textAnchor="middle" className="physics-svg-caption">物体相对静止水平面保持静止</text>

        <line data-testid="static-friction-applied-arrow" x1={appliedX1} y1="157" x2={appliedX2} y2="157" stroke="#70d8c0" strokeWidth="3" markerEnd="url(#static-friction-applied-arrow)" />
        <text x="215" y="144" textAnchor="middle" className="physics-svg-label">外力 {appliedForceMagnitudeN === 0 ? '为零' : state.appliedForceDirectionLabel}</text>
        {state.status !== 'exceeded' && appliedForceMagnitudeN > 0 ? (
          <>
            <line data-testid="static-friction-response-arrow" x1={frictionX1} y1="237" x2={frictionX2} y2="237" stroke="#73c8ff" strokeWidth="3" markerEnd="url(#static-friction-response-arrow)" />
            <text x="215" y="231" textAnchor="middle" className="physics-svg-label">fₛ {state.staticFrictionDirectionLabel}</text>
          </>
        ) : (
          <text x="215" y="239" textAnchor="middle" className="physics-svg-label">{state.status === 'exceeded' ? '静摩擦不足以平衡外力' : 'fₛ = 0 N'}</text>
        )}

        <line x1="215" y1="183" x2="215" y2="133" stroke="#ff8d8d" strokeWidth="3" markerEnd="url(#static-friction-weight-arrow)" />
        <text x="226" y="127" className="physics-svg-label">mg 向下</text>
        <line x1="215" y1="259" x2="215" y2="251" stroke="#edc879" strokeWidth="3" markerEnd="url(#static-friction-normal-arrow)" />
        <text x="227" y="260" className="physics-svg-label">N 向上</text>
        <text x="46" y="321" className="physics-svg-caption">箭头只示方向；静摩擦实际值不一定达到上限</text>

        <line x1="420" y1="42" x2="420" y2="328" className="lever-divider" />
        <text x="447" y="68" className="physics-svg-title">实际响应与可提供上限</text>
        <text x="450" y="111" className="lever-equation">竖直平衡：N = mg</text>
        <text x="450" y="145" className="lever-torque-label">N = {massText} × 9.8 = {format(state.normalForceN)} N</text>
        <text x="450" y="188" className="lever-equation">上限：fₛ,max = μₛN</text>
        <text x="450" y="220" className="lever-torque-label">μₛ = {coefficientText}；上限 {maximumText} N</text>
        <text x="450" y="258" className="lever-net-label">外力 {appliedText} N；实际静摩擦 {actualText}{actualUnitSuffix}</text>
        <text x="450" y="289" className="physics-svg-caption">{state.statusLabel}</text>
        <text x="450" y="319" className="physics-svg-caption">超过上限后不计算起滑后的过程</text>
      </svg>

      <div className="physics-readouts static-friction-readouts" data-testid="static-friction-readout" aria-live="polite">
        <div><span>竖直支持力 N=mg</span><strong>{format(state.normalForceN)} N</strong></div>
        <div><span>最大静摩擦力 fₛ,max=μₛN</span><strong>{maximumText} N</strong></div>
        <div><span>水平外力 F∥</span><strong>{appliedText} N，{state.appliedForceDirectionLabel}</strong></div>
        <div><span>实际静摩擦力（方向与外力相反）</span><strong>{actualText}{state.staticFrictionMagnitudeN === null ? '' : ' N'}，{state.staticFrictionDirectionLabel}</strong></div>
      </div>
      <p className="physics-caption" data-testid="static-friction-status" role="status">{state.statusLabel}</p>
      <p className="physics-caption" data-testid="static-friction-step" role="status">讲解步骤 {stepIndex + 1}/{explanationSteps.length}：{explanationSteps[stepIndex]}</p>
      <p className="physics-caption">仅限物体仍静止于水平面且受一个水平外力的模型；只有竖直方向无加速度且仅有重力与支持力时才用 N=mg。静摩擦会按平衡需要变化，μₛN 是经验上限而非总等于实际值；外力超过上限后本页停止，不模拟起滑后的动摩擦或运动。</p>
    </div>
  );
}
