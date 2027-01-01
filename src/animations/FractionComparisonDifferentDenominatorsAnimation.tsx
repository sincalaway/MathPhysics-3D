import { getDifferentDenominatorFractionComparison } from '../data/primary-math/fraction-comparison-different-denominators.model';
import type { AnimationProps } from './types';

const DEFAULTS = { numeratorA: 2, denominatorA: 3, numeratorB: 3, denominatorB: 5 };
const BAR_X = 320;
const BAR_WIDTH = 580;
const BAR_HEIGHT = 32;

function multiplesThrough(denominator: number, commonDenominator: number): string {
  return Array.from({ length: commonDenominator / denominator }, (_, index) => denominator * (index + 1)).join(' · ');
}

function drawParts(partCount: number, filledCount: number, y: number, keyPrefix: string) {
  const cellWidth = BAR_WIDTH / partCount;
  return Array.from({ length: partCount }, (_, index) => (
    <rect
      key={`${keyPrefix}-${index}`}
      x={BAR_X + index * cellWidth}
      y={y}
      width={cellWidth}
      height={BAR_HEIGHT}
      fill={index < filledCount ? (keyPrefix === 'first' ? '#bde7dc' : '#d9d2ff') : '#f5f7fa'}
      stroke="#25324b"
      strokeWidth={partCount > 40 ? 0.75 : 1.25}
    />
  ));
}

export function FractionComparisonDifferentDenominatorsAnimation({ params, progress }: AnimationProps) {
  const numeratorA = params.numeratorA ?? DEFAULTS.numeratorA;
  const denominatorA = params.denominatorA ?? DEFAULTS.denominatorA;
  const numeratorB = params.numeratorB ?? DEFAULTS.numeratorB;
  const denominatorB = params.denominatorB ?? DEFAULTS.denominatorB;
  const model = getDifferentDenominatorFractionComparison(numeratorA, denominatorA, numeratorB, denominatorB);
  const valid = model !== null;
  const normalizedProgress = Math.max(0, Math.min(1, Number.isFinite(progress) ? progress : 0));
  const stage = normalizedProgress < 0.34
    ? { index: 1, title: '先求两个分母的最小公倍数' }
    : normalizedProgress < 0.67
      ? { index: 2, title: '通分，让每一份大小相同' }
      : { index: 3, title: '比较通分后的分子并记录符号' };
  const showCommonDenominator = stage.index >= 2;
  const showComparison = stage.index >= 3;
  const stageLabel = `第 ${stage.index} 步：${stage.title}`;
  const invalidMessage = `参数不合法：需要两个分母各在 2 到 10 之间且不同，分子为正整数并小于各自分母；当前为 ${numeratorA}/${denominatorA} 与 ${numeratorB}/${denominatorB}。请调整外层参数。`;
  const convertedA = model ? `${model.equivalentNumeratorA}/${model.leastCommonDenominator}` : '';
  const convertedB = model ? `${model.equivalentNumeratorB}/${model.leastCommonDenominator}` : '';
  const equation = model
    ? `${numeratorA}/${denominatorA} ${model.comparisonSymbol} ${numeratorB}/${denominatorB}；${convertedA} ${model.comparisonSymbol} ${convertedB}`
    : '';
  const stageDetails = model
    ? stage.index === 1
      ? `分母 ${denominatorA} 的倍数依次为 ${multiplesThrough(denominatorA, model.leastCommonDenominator)}；分母 ${denominatorB} 的倍数依次为 ${multiplesThrough(denominatorB, model.leastCommonDenominator)}；最小公倍数为 ${model.leastCommonDenominator}。`
      : `最小公分母为 ${model.leastCommonDenominator}；${denominatorA}×${model.multiplierA}=${model.leastCommonDenominator}，${denominatorB}×${model.multiplierB}=${model.leastCommonDenominator}；通分为 ${convertedA} 与 ${convertedB}。`
    : '';
  const accessibleName = model
    ? `异分母真分数通分比较图。两个分数表示同一个整体：${numeratorA}/${denominatorA} 与 ${numeratorB}/${denominatorB}。${stageDetails}${showComparison ? `比较结果为 ${equation}。` : ''}${stageLabel}。`
    : `异分母真分数通分比较图。${invalidMessage}${stageLabel}。`;
  const liveStageDetails = model
    ? `；${stageDetails}${showComparison ? `比较结果为 ${equation}` : ''}`
    : '';

  return (
    <div
      className="primary-animation-stage fraction-comparison-different-denominators-stage"
      role="group"
      aria-label="异分母分数比较动画；两个分数指向同一个整体；窄屏可用左右方向键查看"
      tabIndex={0}
      data-testid="fraction-comparison-different-denominators-scroll"
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault();
          event.currentTarget.scrollBy({ left: event.key === 'ArrowLeft' ? -110 : 110, behavior: 'smooth' });
        }
      }}
    >
      {!valid && <p className="fraction-comparison-different-denominators-error" data-testid="fraction-comparison-different-denominators-error">{invalidMessage}</p>}
      <p className="fraction-comparison-different-denominators-step" data-testid="fraction-comparison-different-denominators-stage">{stageLabel}</p>
      <p className="sr-only" role="status" aria-live="polite" data-testid="fraction-comparison-different-denominators-live-status">{stageLabel}。参数{valid ? '合法' : '不合法'}{valid ? liveStageDetails : ''}</p>

      <svg className="primary-svg fraction-comparison-different-denominators-svg" viewBox="0 0 940 385" role="img" aria-label={accessibleName}>
        <text x="24" y="29" className="primary-svg-kicker">异分母真分数比较 · 先通分，再比较</text>
        <text x="24" y="53" className="primary-svg-small">前提：两个分数表示同一个整体；比较只采用通分法</text>
        <text x="24" y="81" className="primary-svg-label">{stageLabel}</text>

        {valid && model && !showCommonDenominator && (
          <>
            <text x="24" y="108" className="primary-svg-small">{denominatorA} 的倍数：{multiplesThrough(denominatorA, model.leastCommonDenominator)}</text>
            <text x="24" y="128" className="primary-svg-small">{denominatorB} 的倍数：{multiplesThrough(denominatorB, model.leastCommonDenominator)}</text>
            <text x="720" y="128" textAnchor="end" className="primary-svg-label" data-testid="fraction-comparison-different-denominators-lcd">最小公倍数 L={model.leastCommonDenominator}</text>
          </>
        )}
        {valid && model && showCommonDenominator && (
          <text x="24" y="116" className="primary-svg-small">
            L={model.leastCommonDenominator}；{denominatorA}×{model.multiplierA}={model.leastCommonDenominator}，{denominatorB}×{model.multiplierB}={model.leastCommonDenominator}
          </text>
        )}

        {valid && model && (
          <>
            <text x="24" y="161" className="primary-svg-label">第一分数：{numeratorA}/{denominatorA}{showCommonDenominator ? ` = ${convertedA}` : ''}</text>
            <g data-testid="fraction-comparison-different-denominators-first-bar" aria-label={`第一分数 ${numeratorA}/${denominatorA}${showCommonDenominator ? `，通分后为 ${convertedA}` : ''}`}>
              {drawParts(
                showCommonDenominator ? model.leastCommonDenominator : denominatorA,
                showCommonDenominator ? model.equivalentNumeratorA : numeratorA,
                170,
                'first',
              )}
            </g>

            <text x="24" y="230" className="primary-svg-label">第二分数：{numeratorB}/{denominatorB}{showCommonDenominator ? ` = ${convertedB}` : ''}</text>
            <g data-testid="fraction-comparison-different-denominators-second-bar" aria-label={`第二分数 ${numeratorB}/${denominatorB}${showCommonDenominator ? `，通分后为 ${convertedB}` : ''}`}>
              {drawParts(
                showCommonDenominator ? model.leastCommonDenominator : denominatorB,
                showCommonDenominator ? model.equivalentNumeratorB : numeratorB,
                239,
                'second',
              )}
            </g>
          </>
        )}

        <text x="24" y="302" className="primary-svg-caption" data-testid="fraction-comparison-different-denominators-formula">
          {valid && model
            ? showComparison
              ? equation
              : showCommonDenominator
                ? `${numeratorA}/${denominatorA} = ${convertedA}；${numeratorB}/${denominatorB} = ${convertedB}`
                : '列出两个分母的倍数，找到最小公倍数作为共同分母'
            : '比较结果暂不显示：请先修正不合法参数'}
        </text>
        <text x="24" y="350" className="primary-svg-small">通分后两条条形图使用相同分格；只比较对应的分子，不改变分数表示的大小。</text>
      </svg>

      <div className="primary-animation-readout" data-testid="fraction-comparison-different-denominators-readout">
        {valid && model ? (
          <>
            <span><small>第一分数</small><strong>{numeratorA}/{denominatorA}{showCommonDenominator ? ` → ${convertedA}` : ''}</strong></span>
            <span><small>第二分数</small><strong>{numeratorB}/{denominatorB}{showCommonDenominator ? ` → ${convertedB}` : ''}</strong></span>
            <span><small>比较结果</small><strong>{showComparison ? equation : '第 3 步显示'}</strong></span>
          </>
        ) : <strong>{invalidMessage} 比较结果不渲染。</strong>}
      </div>
      <p className="primary-animation-note">两个分数必须指向同一个整体。分母不同，先通分到最小公分母；此时每份大小相同，再比较分子并记录为 &lt;、= 或 &gt;。本专题不做基准比较、排序或分数运算。</p>
      <span className="sr-only" data-testid="fraction-comparison-different-denominators-accessible-description">{accessibleName}</span>
    </div>
  );
}
