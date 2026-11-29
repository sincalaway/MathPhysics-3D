import { leverBalanceState } from '../lib/physics';
import type { AnimationProps } from './types';

const maximumTorqueNm = 125;
const pivotX = 310;
const beamY = 164;
const armPixelsPerMeter = 50;

function formatTorque(value: number): string {
  return value.toLocaleString('en-US', { maximumFractionDigits: 2 });
}

export default function LeverBalanceAnimation({ params, progress }: AnimationProps) {
  const leftForce = params.leftForce ?? 20;
  const leftArm = params.leftArm ?? 1.5;
  const rightForce = params.rightForce ?? 30;
  const rightArm = params.rightArm ?? 1;
  const state = leverBalanceState(leftForce, leftArm, rightForce, rightArm);
  const fraction = Number.isFinite(progress) ? Math.max(0, Math.min(1, progress)) : 0;
  const step = fraction < 0.34 ? 0 : fraction < 0.67 ? 1 : 2;
  const leftX = pivotX - leftArm * armPixelsPerMeter;
  const rightX = pivotX + rightArm * armPixelsPerMeter;
  const leftArrowLength = leftForce === 0 ? 0 : 22 + leftForce * 0.55;
  const rightArrowLength = rightForce === 0 ? 0 : 22 + rightForce * 0.55;
  const leftBarWidth = Math.min(150, 150 * state.leftTorqueNm / maximumTorqueNm);
  const rightBarWidth = Math.min(150, 150 * state.rightTorqueNm / maximumTorqueNm);
  const status = state.isBalanced
    ? '转动平衡'
    : state.netTorqueNm > 0 ? '逆时针转动趋势' : '顺时针转动趋势';
  const turnGlyph = state.isBalanced ? '↔' : state.netTorqueNm > 0 ? '↺' : '↻';
  const statusColor = state.isBalanced ? '#70d8c0' : '#edc879';
  const netTorqueText = `${state.netTorqueNm > 0 ? '+' : ''}${formatTorque(state.netTorqueNm)} N·m`;

  return (
    <div className="physics-model-stage lever-balance-stage">
      <div
        className="lever-balance-scroll"
        role="region"
        tabIndex={0}
        aria-label="杠杆平衡示意图，可横向滚动查看；聚焦后使用左右方向键"
        onKeyDown={(event) => {
          if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
            event.preventDefault();
            event.currentTarget.scrollLeft += event.key === 'ArrowRight' ? 48 : -48;
          }
        }}
      >
        <svg
          className="physics-visual lever-balance-visual"
          viewBox="0 0 760 340"
          role="img"
          aria-label={`水平无质量杠杆：左侧向下力 ${leftForce.toFixed(0)} 牛，力臂 ${leftArm.toFixed(1)} 米，左侧逆时针力矩 ${formatTorque(state.leftTorqueNm)} 牛米；右侧向下力 ${rightForce.toFixed(0)} 牛，力臂 ${rightArm.toFixed(1)} 米，右侧顺时针力矩 ${formatTorque(state.rightTorqueNm)} 牛米；净力矩 ${netTorqueText}，${status}；支点向上支持力 ${state.pivotReactionN.toFixed(0)} 牛`}
        >
          <defs>
            <marker id="lever-force-arrow" viewBox="0 0 10 10" refX="5" refY="8" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
              <path d="M 0 0 L 10 0 L 5 10 z" fill="#73c8ff" />
            </marker>
            <marker id="lever-dimension-arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#edc879" />
            </marker>
          </defs>

          <text x="28" y="25" className="physics-svg-title">水平、无质量杠杆 · 两侧竖直向下的力</text>
          <line x1="95" y1={beamY} x2="525" y2={beamY} className="lever-beam" />
          <circle cx={pivotX} cy={beamY} r="7" className="lever-pivot" />
          <path d={`M ${pivotX - 34} 222 L ${pivotX} ${beamY + 6} L ${pivotX + 34} 222 Z`} className="lever-support" />
          <line x1="250" y1="223" x2="370" y2="223" className="lever-support-base" />
          <text x={pivotX} y="243" textAnchor="middle" className="lever-small-label">支点 O</text>

          {leftForce > 0 && <line x1={leftX} y1={beamY + 5} x2={leftX} y2={beamY + leftArrowLength} className="lever-force-arrow" markerEnd="url(#lever-force-arrow)" />}
          {rightForce > 0 && <line x1={rightX} y1={beamY + 5} x2={rightX} y2={beamY + rightArrowLength} className="lever-force-arrow" markerEnd="url(#lever-force-arrow)" />}
          <text x={leftX} y="136" textAnchor="middle" className="lever-force-label">F₁ = {leftForce.toFixed(0)} N ↓</text>
          <text x={rightX} y="136" textAnchor="middle" className="lever-force-label">F₂ = {rightForce.toFixed(0)} N ↓</text>

          <line x1={leftX} y1="267" x2={pivotX} y2="267" className="lever-arm-line" markerStart="url(#lever-dimension-arrow)" markerEnd="url(#lever-dimension-arrow)" />
          <line x1={leftX} y1={beamY + 12} x2={leftX} y2="272" className="lever-arm-extension" />
          <line x1={pivotX} y1={beamY + 12} x2={pivotX} y2="272" className="lever-arm-extension" />
          <line x1={pivotX} y1="283" x2={rightX} y2="283" className="lever-arm-line" markerStart="url(#lever-dimension-arrow)" markerEnd="url(#lever-dimension-arrow)" />
          <line x1={rightX} y1={beamY + 12} x2={rightX} y2="288" className="lever-arm-extension" />
          <line x1={pivotX} y1="278" x2={pivotX} y2="288" className="lever-arm-extension" />
          <text x={(leftX + pivotX) / 2} y="260" textAnchor="middle" className="lever-arm-label">l₁ = {leftArm.toFixed(1)} m</text>
          <text x={(pivotX + rightX) / 2} y="302" textAnchor="middle" className="lever-arm-label">l₂ = {rightArm.toFixed(1)} m</text>
          <text x="120" y="327" className="lever-small-label">力臂：支点到力的作用线的垂直距离</text>

          <line x1="548" y1="42" x2="548" y2="306" className="lever-divider" />
          <text x="570" y="57" className="physics-svg-title">支点 O 的力矩</text>
          <text x="570" y="85" className="lever-equation">τ = F × l</text>
          <text x="570" y="112" className="lever-torque-label">左侧：{formatTorque(state.leftTorqueNm)} N·m</text>
          <rect x="570" y="120" width="150" height="10" rx="4" className="lever-bar-track" />
          <rect x="570" y="120" width={leftBarWidth} height="10" rx="4" className="lever-left-bar" />
          <text x="570" y="156" className="lever-torque-label">右侧：{formatTorque(state.rightTorqueNm)} N·m</text>
          <rect x="570" y="164" width="150" height="10" rx="4" className="lever-bar-track" />
          <rect x="570" y="164" width={rightBarWidth} height="10" rx="4" className="lever-right-bar" />
          <text x="570" y="205" className="lever-net-label">净力矩：{netTorqueText}</text>
          <text x="570" y="233" className="lever-status" fill={statusColor}>{turnGlyph} {status}</text>
          <text x="570" y="262" className="lever-small-label">支点向上支持力 R = {state.pivotReactionN.toFixed(0)} N</text>
          <text x="570" y="284" className="lever-small-label">力矩条按 0–{maximumTorqueNm} N·m 显示</text>
          <text x="570" y="306" className="lever-small-label">杠杆保持水平；不模拟转动过程</text>
        </svg>
      </div>

      <div className="density-steps" aria-label="杠杆平衡演示步骤">
        <span className={step === 0 ? 'density-step is-active' : 'density-step'}>01 标出两侧向下的力</span>
        <span className={step === 1 ? 'density-step is-active' : 'density-step'}>02 从支点量垂直力臂</span>
        <span className={step === 2 ? 'density-step is-active' : 'density-step'}>03 比较两侧力矩</span>
      </div>
      <div className="physics-readouts lever-balance-readouts" data-testid="lever-balance-readout" aria-live="polite">
        <div><span>左侧逆时针力矩 F₁l₁</span><strong>{formatTorque(state.leftTorqueNm)} N·m</strong></div>
        <div><span>右侧顺时针力矩 F₂l₂</span><strong>{formatTorque(state.rightTorqueNm)} N·m</strong></div>
        <div><span>净力矩（逆时针为正）</span><strong>{netTorqueText}</strong></div>
        <div><span>支点向上支持力</span><strong>{state.pivotReactionN.toFixed(0)} N</strong></div>
      </div>
      <p className="physics-caption">对水平、无质量杠杆，力竖直向下且作用于支点两侧：左侧力矩取正、右侧取负，τ净=F₁l₁−F₂l₂。净力矩为零时满足转动平衡；支点反力取两力之和。若不平衡，只提示转动趋势，不模拟角加速度、转角或真实时间运动；力臂是支点到作用线的垂直距离。</p>
    </div>
  );
}
