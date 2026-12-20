import { computeJuniorCombineLikeTerms, formatJuniorCoefficientAddition, formatJuniorLikeTerm } from '../lib/juniorCombineLikeTerms';
import type { AnimationProps } from './types';

const VIEW_WIDTH = 760;
const VIEW_HEIGHT = 410;
const PANEL_WIDTH = 220;
const PANEL_X = [20, 270, 520] as const;
const COLORS = {
  quadratic: '#a299ff',
  linear: '#70d8c0',
  constant: '#f0c66f',
} as const;

function demoCoefficient(value: number | undefined, fallback: number): number {
  if (!Number.isFinite(value)) return fallback;
  const bounded = Math.max(-5, Math.min(5, value as number));
  return Math.round(bounded * 2) / 2;
}

function clampProgress(value: number): number {
  return Number.isFinite(value) ? Math.max(0, Math.min(1, value)) : 0;
}

export default function JuniorCombineLikeTermsAnimation({ params, progress }: AnimationProps) {
  const a = demoCoefficient(params.a, -2);
  const b = demoCoefficient(params.b, 3);
  const c = demoCoefficient(params.c, -1);
  const state = computeJuniorCombineLikeTerms(a, b, c);
  const normalizedProgress = clampProgress(progress);
  const percent = Math.round(normalizedProgress * 100);
  const phaseLabel = normalizedProgress < 1 / 3
    ? '先识别字母部分和指数完全相同的项，并按 x²、x、常数分类。'
    : normalizedProgress < 2 / 3
      ? '把每组同类项的系数相加，保留相同的字母部分。'
      : `合并完成：${state.inputExpression} = ${state.simplifiedExpression}。`;
  const accessibleLabel = `合并同类项图解：原式 ${state.inputExpression}。${state.groups.map((group) => `${group.label}：${formatJuniorCoefficientAddition(group.coefficients, group.coefficientSum)}，得到 ${formatJuniorLikeTerm(group.coefficientSum, group.monomial)}`).join('；')}。化简结果 ${state.simplifiedExpression}。同类项须有相同字母和指数，合并时只加系数；讲解进度 ${percent}% 只控制步骤显示，不表示真实时间或运算完成率。`;
  const showResult = normalizedProgress >= 2 / 3;

  return (
    <div className="primary-animation-stage junior-combine-like-terms-stage" data-testid="junior-combine-like-terms-stage">
      <svg className="primary-svg junior-combine-like-terms-svg" viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`} role="img" aria-label={accessibleLabel}>
        <title>{accessibleLabel}</title>
        <text x="26" y="28" className="primary-svg-kicker">合并同类项：系数相加，字母部分不变</text>
        <text x="26" y="53" className="primary-svg-small" data-testid="like-terms-input">{state.inputExpression}</text>
        {state.groups.map((group, index) => {
          const x = PANEL_X[index];
          const color = COLORS[group.key];
          const resultText = group.coefficientSum === 0
            ? '0（该类项抵消）'
            : formatJuniorLikeTerm(group.coefficientSum, group.monomial);
          return (
            <g key={group.key} data-testid={`like-term-group-${group.key}`}>
              <rect x={x} y="82" width={PANEL_WIDTH} height="244" rx="14" fill="#162435" stroke={color} strokeOpacity="0.8" strokeWidth="1.5" />
              <text x={x + PANEL_WIDTH / 2} y="111" textAnchor="middle" className="primary-svg-label" fill={color}>{group.label}</text>
              <text x={x + PANEL_WIDTH / 2} y="137" textAnchor="middle" className="primary-svg-caption">字母部分相同</text>
              <rect x={x + 12} y="151" width="88" height="44" rx="8" fill={color} fillOpacity="0.16" stroke={color} strokeOpacity="0.65" />
              <text x={x + 56} y="179" textAnchor="middle" className="primary-svg-small">{formatJuniorLikeTerm(group.coefficients[0], group.monomial)}</text>
              <text x={x + PANEL_WIDTH / 2} y="180" textAnchor="middle" className="primary-svg-caption">＋</text>
              <rect x={x + 120} y="151" width="88" height="44" rx="8" fill={color} fillOpacity="0.16" stroke={color} strokeOpacity="0.65" />
              <text x={x + 164} y="179" textAnchor="middle" className="primary-svg-small">{formatJuniorLikeTerm(group.coefficients[1], group.monomial)}</text>
              <text x={x + PANEL_WIDTH / 2} y="219" textAnchor="middle" className="primary-svg-caption" data-testid={`coefficient-addition-${group.key}`}>
                {formatJuniorCoefficientAddition(group.coefficients, group.coefficientSum)}
              </text>
              <rect x={x + 18} y="239" width="184" height="54" rx="10" fill={color} fillOpacity={showResult ? 0.28 : 0.08} stroke={color} strokeOpacity={showResult ? 0.9 : 0.35} />
              <text x={x + PANEL_WIDTH / 2} y="273" textAnchor="middle" className="primary-svg-label" data-testid={`combined-term-${group.key}`}>
                {showResult ? resultText : '待整理'}
              </text>
            </g>
          );
        })}
        <text x="380" y="360" textAnchor="middle" className="primary-svg-small" data-testid="combined-expression">化简结果：{state.simplifiedExpression}</text>
        <text x="380" y="388" textAnchor="middle" className="primary-svg-caption">x² 项、x 项和常数项分别处理；不同字母部分或不同指数不能合并</text>
      </svg>
      <div className="primary-animation-readout" data-testid="junior-combine-like-terms-readout">
        {state.groups.map((group) => (
          <span key={group.key}>{group.label}<strong>{formatJuniorCoefficientAddition(group.coefficients, group.coefficientSum)} → {formatJuniorLikeTerm(group.coefficientSum, group.monomial)}</strong></span>
        ))}
        <span>化简结果<strong>{state.simplifiedExpression}</strong></span>
      </div>
      <p className="primary-animation-note" data-testid="junior-combine-like-terms-status">{phaseLabel} 进度 {percent}% 只控制讲解步骤的显示，不表示真实时间或运算完成率。</p>
    </div>
  );
}
