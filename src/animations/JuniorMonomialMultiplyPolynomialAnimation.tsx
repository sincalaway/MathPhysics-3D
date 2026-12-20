import type { AnimationProps } from './types';
import { computeJuniorMonomialMultiplyPolynomial } from '../lib/juniorMonomialMultiplyPolynomial';

const W = 760;
const H = 430;

function normalize(value: number | undefined, fallback: number): number {
  if (value === undefined || !Number.isFinite(value)) return fallback;
  return Math.max(1, Math.min(6, Math.round(value)));
}
function clamp(value: number): number { return Number.isFinite(value) ? Math.max(0, Math.min(1, value)) : 0; }

export default function JuniorMonomialMultiplyPolynomialAnimation({ params, progress }: AnimationProps) {
  const state = computeJuniorMonomialMultiplyPolynomial(normalize(params.k, 3), normalize(params.a, 2), normalize(params.b, 3));
  const p = clamp(progress);
  const percent = Math.round(p * 100);
  const phase = p < 1 / 3 ? 1 : p < 2 / 3 ? 2 : 3;
  const status = phase === 1 ? '第 1 步：把单项式分别分配给括号内两项。' : phase === 2 ? '第 2 步：逐项相乘，并用 x·x=x²。' : '第 3 步：汇总两项，得到展开式。';
  const label = `单项式乘多项式（两项正系数）：${state.inputExpression}。先分配 ${state.k}x 给 ${state.a} 和 ${state.b}x；第一项 ${state.k}x·${state.a}=${state.firstProduct}x，第二项 ${state.k}x·${state.b}x=${state.secondProduct}x²，因为 x·x=x²；汇总得到 ${state.expandedExpression}。等式对所有实数 x，包括 x=0，均成立。参数范围 k、a、b 为 1–6 正整数；进度 ${percent}% 只切换讲解阶段，不表示真实时间。`;
  return <div className="junior-animation-stage junior-monomial-multiply-stage" data-testid="junior-monomial-multiply-stage">
    <svg className="junior-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label}>
      <title>{label}</title>
      <text x="26" y="28" className="junior-svg-kicker">单项式乘多项式：逐项分配 → 相乘 → 汇总</text>
      <text x="26" y="55" className="junior-svg-equation" data-testid="junior-monomial-multiply-input">{state.inputExpression}</text>
      <rect x="26" y="80" width="220" height="160" rx="14" fill="#162435" stroke="#70d8c0" />
      <text x="136" y="108" textAnchor="middle" className="junior-svg-step">逐项分配</text>
      <text x="136" y="148" textAnchor="middle" className="junior-svg-small">{state.k}x·{state.a}</text>
      <text x="136" y="184" textAnchor="middle" className="junior-svg-small">{state.k}x·{state.b}x</text>
      <text x="136" y="220" textAnchor="middle" className="junior-svg-caption">同一个 {state.k}x 分别乘两项</text>
      <path d="M 258 160 H 300" stroke="#9bb0c4" strokeWidth="2" markerEnd="url(#arrow-mmp)" />
      <rect x="314" y="80" width="196" height="160" rx="14" fill="#2d2738" stroke="#f0c66f" />
      <text x="412" y="108" textAnchor="middle" className="junior-svg-step">逐项相乘</text>
      <text x="412" y="148" textAnchor="middle" className="junior-svg-small">{phase >= 2 ? state.firstDistribution : '待计算第一项'}</text>
      <text x="412" y="184" textAnchor="middle" className="junior-svg-small">{phase >= 2 ? state.secondDistribution : '待计算第二项'}</text>
      <text x="412" y="220" textAnchor="middle" className="junior-svg-caption">x·x=x²</text>
      <path d="M 524 160 H 560" stroke="#9bb0c4" strokeWidth="2" markerEnd="url(#arrow-mmp)" />
      <rect x="574" y="80" width="160" height="160" rx="14" fill="#152b35" stroke="#70d8c0" />
      <text x="654" y="108" textAnchor="middle" className="junior-svg-step">汇总</text>
      <text x="654" y="154" textAnchor="middle" className="junior-svg-small">{phase >= 3 ? state.expandedExpression : '待汇总'}</text>
      <text x="654" y="198" textAnchor="middle" className="junior-svg-caption">两项相加</text>
      <defs><marker id="arrow-mmp" markerWidth="8" markerHeight="8" refX="7" refY="4" orient="auto"><path d="M 0 0 L 8 4 L 0 8 z" fill="#9bb0c4" /></marker></defs>
      <text x="380" y="302" textAnchor="middle" className="junior-svg-equation">{state.inputExpression} = {phase >= 3 ? state.expandedExpression : '展开式待完成'}</text>
      <text x="380" y="334" textAnchor="middle" className="junior-svg-caption">对所有实数 x（包括 x=0）恒等成立</text>
      <text x="380" y="372" textAnchor="middle" className="junior-svg-caption" data-testid="junior-monomial-multiply-progress">第 {phase} 步 · 进度 {percent}%</text>
    </svg>
    <div className="junior-animation-readout" data-testid="junior-monomial-multiply-readout"><span>分配第一项<strong>{state.firstProduct}x</strong></span><span>分配第二项<strong>{state.secondProduct}x²</strong></span><span>展开结果<strong>{state.expandedExpression}</strong></span></div>
    <p className="junior-animation-note" data-testid="junior-monomial-multiply-status">{status} 进度 {percent}% 只控制讲解步骤，不表示真实时间。</p>
  </div>;
}
