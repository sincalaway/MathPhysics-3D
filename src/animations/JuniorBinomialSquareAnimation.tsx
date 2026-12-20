import type { AnimationProps } from './types';
import { computeJuniorBinomialSquare } from '../lib/juniorBinomialSquare';

const W = 760;
const H = 470;

function normalizeA(value: number | undefined): number {
  if (value === undefined || !Number.isFinite(value)) return 4;
  return Math.max(1, Math.min(6, Math.round(value)));
}
function normalizeSign(value: number | undefined): number {
  return value === -1 ? -1 : 1;
}
function clamp(value: number): number {
  return Number.isFinite(value) ? Math.max(0, Math.min(1, value)) : 0;
}

export default function JuniorBinomialSquareAnimation({ params, progress }: AnimationProps) {
  const state = computeJuniorBinomialSquare(normalizeA(params.a), normalizeSign(params.sign));
  const p = clamp(progress);
  const percent = Math.round(p * 100);
  const phase = Math.min(5, Math.floor(p * 5) + 1);
  const isPlus = state.sign === 1;
  const status = phase === 1 ? '第 1 步：平方表示二项式与自身相乘。'
    : phase === 2 ? '第 2 步：首项乘首项，得到 x²。'
      : phase === 3 ? `第 3 步：两个交叉乘积相同，都是${isPlus ? '正' : '负'}的 ${state.a}x。`
        : phase === 4 ? '第 4 步：常数项自乘，得到正的平方项。'
          : `第 5 步：合并两个相同交叉项，得到${isPlus ? '正' : '负'}的两倍乘积。`;
  const label = `完全平方公式：${state.inputExpression}=${state.productExpression}。四次分配为 ${state.firstDistribution}，${state.outerDistribution}，${state.innerDistribution}，${state.lastDistribution}；展开为 ${state.fourTermExpression}。${state.combineLikeTerms}，结果 ${state.expandedExpression}。对所有实数 x 均成立；a 为 1–6 正整数，进度 ${percent}% 只切换讲解阶段。`;
  const products = [
    { title: '1 · 首项 × 首项', text: state.firstDistribution, testId: 'first', x: 194, y: 98, visible: phase >= 2 },
    { title: '2 · 首项 × 末项', text: state.outerDistribution, testId: 'outer', x: 566, y: 98, visible: phase >= 3 },
    { title: '3 · 末项 × 首项', text: state.innerDistribution, testId: 'inner', x: 194, y: 202, visible: phase >= 3 },
    { title: '4 · 末项 × 末项', text: state.lastDistribution, testId: 'last', x: 566, y: 202, visible: phase >= 4 },
  ];

  return <div className="junior-animation-stage junior-binomial-square-stage" data-testid="junior-binomial-square-stage">
    <svg className="junior-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label}>
      <title>{label}</title>
      <text x="26" y="30" className="junior-svg-kicker">完全平方公式：二项式自乘 → 合并相同交叉项</text>
      <text x="26" y="58" className="junior-svg-equation" data-testid="junior-binomial-square-input">{state.inputExpression}</text>
      <text x="26" y="82" className="junior-svg-small" data-testid="junior-binomial-square-product">= {state.productExpression}</text>
      {products.map((product) => <g key={product.testId} data-testid={`junior-binomial-square-product-${product.testId}`}>
        <rect x={product.x === 194 ? 26 : 398} y={product.y} width="336" height="88" rx="12" fill={product.testId === 'first' || product.testId === 'inner' ? '#162435' : '#2d2738'} stroke={product.testId === 'first' || product.testId === 'last' ? '#70d8c0' : '#f0c66f'} />
        <text x={product.x} y={product.y + 28} textAnchor="middle" className="junior-svg-step">{product.title}</text>
        <text x={product.x} y={product.y + 61} textAnchor="middle" className="junior-svg-small" data-testid={`junior-binomial-square-result-${product.testId}`}>{product.visible ? product.text : '待计算'}</text>
      </g>)}
      <rect x="26" y="306" width="708" height="116" rx="14" fill="#152b35" stroke="#70d8c0" />
      <text x="380" y="332" textAnchor="middle" className="junior-svg-step">展开后合并同类交叉项</text>
      <text x="380" y="362" textAnchor="middle" className="junior-svg-small" data-testid="junior-binomial-square-middle">{phase >= 5 ? state.combineLikeTerms : phase >= 4 ? state.fourTermExpression : '四个乘积依次显示；末步合并相同交叉项'}</text>
      <text x="380" y="394" textAnchor="middle" className="junior-svg-equation" data-testid="junior-binomial-square-expanded">{phase >= 5 ? state.expandedExpression : '完全平方结果待整理'}</text>
      <text x="380" y="414" textAnchor="middle" className="junior-svg-caption">两个交叉项同号相加；末项始终为正的 a²</text>
      <text x="380" y="451" textAnchor="middle" className="junior-svg-caption" data-testid="junior-binomial-square-progress">第 {phase} 步 · 进度 {percent}%</text>
    </svg>
    <div className="junior-animation-readout" data-testid="junior-binomial-square-readout"><span>末项平方<strong>{state.square}</strong></span><span>交叉项合并<strong>{state.combineLikeTerms}</strong></span><span>展开结果<strong>{state.expandedExpression}</strong></span></div>
    <p className="junior-animation-note" data-testid="junior-binomial-square-status">{status} 进度 {percent}% 只控制讲解步骤，不表示真实时间。</p>
  </div>;
}
