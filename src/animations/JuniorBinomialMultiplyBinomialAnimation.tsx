import type { AnimationProps } from './types';
import { computeJuniorBinomialMultiplyBinomial } from '../lib/juniorBinomialMultiplyBinomial';

const W = 760;
const H = 470;

function normalize(value: number | undefined, fallback: number): number {
  if (value === undefined || !Number.isFinite(value)) return fallback;
  return Math.max(1, Math.min(6, Math.round(value)));
}
function clamp(value: number): number { return Number.isFinite(value) ? Math.max(0, Math.min(1, value)) : 0; }

export default function JuniorBinomialMultiplyBinomialAnimation({ params, progress }: AnimationProps) {
  const state = computeJuniorBinomialMultiplyBinomial(
    normalize(params.a, 2), normalize(params.b, 3), normalize(params.c, 1), normalize(params.d, 4),
  );
  const p = clamp(progress);
  const percent = Math.round(p * 100);
  const phase = Math.min(5, Math.floor(p * 5) + 1);
  const status = phase === 1 ? '第 1 步：首项乘首项，得到二次项。'
    : phase === 2 ? '第 2 步：外侧两项相乘，得到一个 x 项。'
      : phase === 3 ? '第 3 步：内侧两项相乘，得到另一个 x 项。'
        : phase === 4 ? '第 4 步：末项乘末项，得到常数项。'
          : '第 5 步：合并两个 x 项的系数，写出结果。';
  const label = `两个二项式相乘：${state.inputExpression}。分配得 ${state.firstDistribution}，${state.outerDistribution}，${state.innerDistribution}，${state.lastDistribution}；四项为 ${state.fourTermExpression}。合并同类项 ${state.combineLikeTerms}，结果 ${state.expandedExpression}。对所有实数 x 均成立；a、b、c、d 为 1–6 正整数，进度 ${percent}% 只切换讲解阶段。`;
  const products = [
    { title: '1 · 首项 × 首项', text: state.firstDistribution, testId: 'first', x: 194, y: 80, visible: phase >= 1 },
    { title: '2 · 首项 × 末项', text: state.outerDistribution, testId: 'outer', x: 566, y: 80, visible: phase >= 2 },
    { title: '3 · 末项 × 首项', text: state.innerDistribution, testId: 'inner', x: 194, y: 184, visible: phase >= 3 },
    { title: '4 · 末项 × 末项', text: state.lastDistribution, testId: 'last', x: 566, y: 184, visible: phase >= 4 },
  ];

  return <div className="junior-animation-stage junior-binomial-multiply-stage" data-testid="junior-binomial-multiply-stage">
    <svg className="junior-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label}>
      <title>{label}</title>
      <text x="26" y="30" className="junior-svg-kicker">两个二项式相乘：四次分配 → 合并同类项</text>
      <text x="26" y="58" className="junior-svg-equation" data-testid="junior-binomial-multiply-input">{state.inputExpression}</text>
      {products.map((product) => <g key={product.testId} data-testid={`junior-binomial-multiply-product-${product.testId}`}>
        <rect x={product.x === 194 ? 26 : 398} y={product.y} width="336" height="88" rx="12" fill={product.testId === 'first' || product.testId === 'inner' ? '#162435' : '#2d2738'} stroke={product.testId === 'first' || product.testId === 'last' ? '#70d8c0' : '#f0c66f'} />
        <text x={product.x} y={product.y + 28} textAnchor="middle" className="junior-svg-step">{product.title}</text>
        <text x={product.x} y={product.y + 61} textAnchor="middle" className="junior-svg-small" data-testid={`junior-binomial-multiply-result-${product.testId}`}>{product.visible ? product.text : '待计算'}</text>
      </g>)}
      <rect x="26" y="294" width="708" height="128" rx="14" fill="#152b35" stroke="#70d8c0" />
      <text x="380" y="321" textAnchor="middle" className="junior-svg-step">展开后整理</text>
      <text x="380" y="352" textAnchor="middle" className="junior-svg-small" data-testid="junior-binomial-multiply-middle">{phase >= 5 ? state.combineLikeTerms : phase >= 4 ? state.fourTermExpression : '四个乘积依次显示；末步合并两个 x 项'}</text>
      <text x="380" y="383" textAnchor="middle" className="junior-svg-equation" data-testid="junior-binomial-multiply-expanded">{phase >= 5 ? state.expandedExpression : '展开式待整理'}</text>
      <text x="380" y="408" textAnchor="middle" className="junior-svg-caption">同类项只合并系数，字母与次数不变</text>
      <text x="380" y="451" textAnchor="middle" className="junior-svg-caption" data-testid="junior-binomial-multiply-progress">第 {phase} 步 · 进度 {percent}%</text>
    </svg>
    <div className="junior-animation-readout" data-testid="junior-binomial-multiply-readout"><span>四个乘积<strong>{state.firstProduct}、{state.outerProduct}、{state.innerProduct}、{state.lastProduct}</strong></span><span>中间项系数<strong>{state.middleCoefficient}</strong></span><span>展开结果<strong>{state.expandedExpression}</strong></span></div>
    <p className="junior-animation-note" data-testid="junior-binomial-multiply-status">{status} 进度 {percent}% 只控制讲解步骤，不表示真实时间。</p>
  </div>;
}
