import { newtonsFirstLawState } from '../lib/newtonsFirstLaw';
import type { AnimationProps } from './types';

const explanationSteps = [
  '先在惯性参考系中选定研究对象，并把水平方向向右定义为 +x。',
  '把作用在同一物体上的向左力和向右力分别标出。',
  '计算矢量和：F_net = F_R − F_L；两力相等时，水平方向合力为零。',
  '合外力为零时速度保持不变：静止仍静止，运动则保持原方向匀速直线运动。',
];

function format(value: number): string {
  return Number.isInteger(value) ? String(value) : value.toFixed(2).replace(/\.?0+$/, '');
}

function signed(value: number): string {
  return value > 0 ? `+${format(value)}` : format(value);
}

function velocityLabel(velocityMS: number): string {
  if (velocityMS === 0) return '保持静止';
  return velocityMS > 0 ? '保持向右匀速直线运动' : '保持向左匀速直线运动';
}

export default function NewtonsFirstLawAnimation({ params, progress }: AnimationProps) {
  const forceLeftN = Number.isFinite(params.forceLeftN) && params.forceLeftN >= 0 && params.forceLeftN <= 50 ? params.forceLeftN : 20;
  const forceRightN = Number.isFinite(params.forceRightN) && params.forceRightN >= 0 && params.forceRightN <= 50 ? params.forceRightN : 20;
  const initialVelocityMS = Number.isFinite(params.initialVelocityMS) && params.initialVelocityMS >= -5 && params.initialVelocityMS <= 5 ? params.initialVelocityMS : 2;
  const fraction = Number.isFinite(progress) ? Math.max(0, Math.min(1, progress)) : 0;
  const stepIndex = Math.min(explanationSteps.length - 1, Math.floor(fraction * explanationSteps.length));
  const state = newtonsFirstLawState(forceLeftN, forceRightN, initialVelocityMS);
  const leftLength = state.forceLeftN * 1.8;
  const rightLength = state.forceRightN * 1.8;
  const velocityLength = Math.abs(state.initialVelocityMS) * 16;
  const leftText = format(state.forceLeftN);
  const rightText = format(state.forceRightN);
  const netText = signed(state.netForceN);
  const velocityText = signed(state.initialVelocityMS);
  const motionText = state.velocityRemainsMS === null ? '后续速度不由本模型计算' : velocityLabel(state.velocityRemainsMS);
  const lastStep = state.isBalanced
    ? explanationSteps[3]
    : '当前合外力不为零；本页只标出条件不成立，不计算加速度或后续速度。';
  const stepText = stepIndex === 3 ? lastStep : explanationSteps[stepIndex];
  const accessibleLabel = `牛顿第一定律示意，向左力 ${leftText} 牛、向右力 ${rightText} 牛，水平合外力 ${netText} 牛，初速度 ${velocityText} 米每秒；${motionText}。默认假定惯性参考系且其他方向合力为零或不展开。`;

  return (
    <>
      <div className="senior-physics-stage newtons-first-law-stage" role="region" aria-label="牛顿第一定律受力与速度示意图，可横向滚动查看；聚焦后使用左右方向键" tabIndex={0}>
        <svg className="senior-physics-svg newtons-first-law-svg" viewBox="0 0 720 340" role="img" aria-label={accessibleLabel}>
          <defs>
            <marker id="newtons-first-law-left-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#73c8ff" />
            </marker>
            <marker id="newtons-first-law-right-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#70d8c0" />
            </marker>
            <marker id="newtons-first-law-velocity-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#edc879" />
            </marker>
          </defs>

          <text x="22" y="27" className="senior-physics-title">牛顿第一定律 · 零合力时速度保持不变</text>
          <text x="230" y="75" textAnchor="middle" className="senior-physics-small">向左力 {leftText} N</text>
          <text x="490" y="75" textAnchor="middle" className="senior-physics-small">向右力 {rightText} N</text>
          {state.forceLeftN > 0 && <line data-testid="first-law-force-left" x1="310" y1="105" x2={310 - leftLength} y2="105" stroke="#73c8ff" strokeWidth="3" markerEnd="url(#newtons-first-law-left-arrow)" />}
          {state.forceRightN > 0 && <line data-testid="first-law-force-right" x1="410" y1="105" x2={410 + rightLength} y2="105" stroke="#70d8c0" strokeWidth="3" markerEnd="url(#newtons-first-law-right-arrow)" />}
          {state.forceLeftN === 0 && <text x="230" y="108" textAnchor="middle" className="senior-physics-small">无向左力</text>}
          {state.forceRightN === 0 && <text x="490" y="108" textAnchor="middle" className="senior-physics-small">无向右力</text>}

          <line x1="60" y1="220" x2="660" y2="220" className="senior-physics-track" />
          <rect x="310" y="133" width="100" height="70" rx="9" fill="#173c60" stroke="#73c8ff" strokeWidth="2" />
          <text x="360" y="173" textAnchor="middle" className="senior-physics-title">研究对象</text>
          {state.initialVelocityMS !== 0 && (
            <line
              data-testid="first-law-velocity"
              x1="360"
              y1="248"
              x2={360 + Math.sign(state.initialVelocityMS) * velocityLength}
              y2="248"
              stroke="#edc879"
              strokeWidth="3"
              markerEnd="url(#newtons-first-law-velocity-arrow)"
            />
          )}
          <text x="360" y="277" textAnchor="middle" className="senior-physics-small">初速度 v₀ = {velocityText} m/s</text>
          <text x="360" y="307" textAnchor="middle" className="senior-physics-title">{motionText}</text>
          <text x="360" y="329" textAnchor="middle" className="senior-physics-small">力箭头与速度箭头仅作各自示意，不能比较长度</text>
        </svg>
        <div className="senior-physics-readouts newtons-first-law-readouts" data-testid="first-law-readout" aria-live="polite">
          <div><span>向左水平外力 F_L</span><strong>{leftText} N</strong></div>
          <div><span>向右水平外力 F_R</span><strong>{rightText} N</strong></div>
          <div><span>水平合外力 F_net</span><strong>{netText} N · {state.isBalanced ? '为零' : '不为零'}</strong></div>
          <div><span>速度状态</span><strong>v₀={velocityText} m/s；{motionText}</strong></div>
        </div>
        <p className="senior-physics-note" data-testid="first-law-status" role="status">{state.isBalanced ? '合外力为零：物体保持当前速度状态。' : '合外力不为零：零合力条件不成立，本页不计算速度变化。'}</p>
        <p className="senior-physics-note">默认在惯性参考系中分析；图中只列水平外力，其他方向合力假设为零或不展开。惯性不是一种力。</p>
      </div>
      <p className="physics-caption" data-testid="first-law-step" role="status">讲解步骤 {stepIndex + 1}/{explanationSteps.length}：{stepText}</p>
    </>
  );
}
