import type { AnimationProps } from './types';
import { computeJuniorCommonFactor, formatJuniorCommonFactorInside } from '../lib/juniorCommonFactor';

const VIEW_WIDTH = 760;
const VIEW_HEIGHT = 430;

function normalize(value: number | undefined, fallback: number): number {
  if (value === undefined || !Number.isFinite(value)) return fallback;
  return Math.max(1, Math.min(12, Math.round(value)));
}

function clampProgress(value: number): number {
  return Number.isFinite(value) ? Math.max(0, Math.min(1, value)) : 0;
}

export default function JuniorCommonFactorAnimation({ params, progress }: AnimationProps) {
  const state = computeJuniorCommonFactor(normalize(params.a, 6), normalize(params.b, 9));
  const p = clampProgress(progress);
  const percent = Math.round(p * 100);
  const phase = p < 1 / 3 ? 1 : p < 2 / 3 ? 2 : 3;
  const phaseLabel = phase === 1
    ? `第 1 步：识别整数系数和字母部分，整数最大公约数为 ${state.gcd}，变量最低指数为 1，所以变量部分是 x¹=x。`
    : phase === 2
      ? `第 2 步：提出公因式 ${state.commonFactor}，把每一项改写为公因式与商的乘积。`
      : `第 3 步：用分配律乘回：${state.factoredExpression} = ${state.expandedExpression}。`;
  const accessibleLabel = `提取公因式（两个正系数单项式）：${state.inputExpression}。整数系数最大公约数为 ${state.gcd}，变量最低指数为 1，变量部分为 x¹=x，所以公因式是 ${state.commonFactor}；这里的逐项“除以”表示多项式层面的因子拆分，不把 x=0 时无定义的数值除法当作普遍等式：${state.a}x=${state.commonFactor}×${state.firstQuotient}，${state.b}x²=${state.commonFactor}×${state.secondQuotient}x。由分配律得到 ${state.factoredExpression}，并对所有实数 x（包括 x=0）恒等于 ${state.expandedExpression}。进度 ${percent}% 只控制讲解步骤，不表示真实时间。`;

  return (
    <div className="primary-animation-stage junior-common-factor-stage" data-testid="junior-common-factor-stage">
      <svg className="primary-svg junior-common-factor-svg" viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`} role="img" aria-label={accessibleLabel}>
        <title>{accessibleLabel}</title>
        <text x="26" y="28" className="primary-svg-kicker">提取公因式：先找最大公因式，再逆用分配律</text>
        <text x="26" y="55" className="primary-svg-small" data-testid="common-factor-input">{state.inputExpression}</text>
        <rect x="26" y="78" width="224" height="170" rx="14" fill="#162435" stroke="#70d8c0" strokeWidth="1.5" />
        <text x="138" y="108" textAnchor="middle" className="primary-svg-label" fill="#70d8c0">识别共同部分</text>
        <text x="46" y="143" className="primary-svg-small">系数：gcd({state.a}, {state.b}) = {state.gcd}</text>
        <text x="46" y="178" className="primary-svg-small">变量：x¹ 与 x² 的最低指数为 1，变量部分 x¹=x</text>
        <text x="46" y="215" className="primary-svg-label" fill="#f0c66f">公因式：{state.commonFactor}</text>
        <path d="M 264 163 H 300" stroke="#9bb0c4" strokeWidth="2" markerEnd="url(#arrow)" />
        <rect x="314" y="78" width="196" height="170" rx="14" fill="#2d2738" stroke="#f0c66f" strokeWidth="1.5" />
        <text x="412" y="108" textAnchor="middle" className="primary-svg-label" fill="#f0c66f">逐项提出</text>
        <text x="412" y="145" textAnchor="middle" className="primary-svg-small">{state.a}x = {state.commonFactor} × {state.firstQuotient}</text>
        <text x="412" y="181" textAnchor="middle" className="primary-svg-small">{state.b}x² = {state.commonFactor} × {state.secondQuotient}x</text>
        <text x="412" y="220" textAnchor="middle" className="primary-svg-label" fill="#f0c66f">{phase >= 2 ? state.factoredExpression : '待提出'}</text>
        <path d="M 524 163 H 560" stroke="#9bb0c4" strokeWidth="2" markerEnd="url(#arrow)" />
        <rect x="574" y="78" width="160" height="170" rx="14" fill="#152b35" stroke="#70d8c0" strokeWidth="1.5" />
        <text x="654" y="108" textAnchor="middle" className="primary-svg-label" fill="#70d8c0">乘回验证</text>
        <text x="654" y="150" textAnchor="middle" className="primary-svg-small">{phase >= 3 ? state.commonFactor : '待展开'}</text>
        <text x="654" y="187" textAnchor="middle" className="primary-svg-small">× ({formatJuniorCommonFactorInside(state)})</text>
        <text x="654" y="225" textAnchor="middle" className="primary-svg-label" fill="#70d8c0">{phase >= 3 ? state.expandedExpression : '待核验'}</text>
        <defs><marker id="arrow" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M 0 0 L 8 4 L 0 8 z" fill="#9bb0c4" /></marker></defs>
        <text x="380" y="300" textAnchor="middle" className="primary-svg-label">{state.inputExpression} = {phase >= 2 ? state.factoredExpression : '公因式尚待提出'}</text>
        <text x="380" y="332" textAnchor="middle" className="primary-svg-caption">g × x¹（即 gx）构成公因式；用因子拆分与分配律，对所有实数 x 恒等成立</text>
        <text x="380" y="370" textAnchor="middle" className="primary-svg-caption" data-testid="junior-common-factor-progress">第 {phase} 步 · 进度 {percent}%</text>
      </svg>
      <div className="primary-animation-readout" data-testid="junior-common-factor-readout">
        <span>最大公约数<strong>{state.gcd}</strong></span>
        <span>公因式<strong>{state.commonFactor}</strong></span>
        <span>提出后<strong>{state.factoredExpression}</strong></span>
        <span>乘回验证<strong>{state.expandedExpression}</strong></span>
      </div>
      <p className="primary-animation-note" data-testid="junior-common-factor-status">{phaseLabel} 进度 {percent}% 只控制讲解步骤，不表示真实时间或运算完成率。</p>
    </div>
  );
}
