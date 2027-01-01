import { getDifferentDenominatorFractionSubtraction } from '../data/primary-math/fraction-subtraction-different-denominators.model';
import type { AnimationProps } from './types';

const DEFAULTS = { numeratorA: 3, denominatorA: 4, numeratorB: 1, denominatorB: 3 };
const BAR_X = 330;
const BAR_WIDTH = 570;
const BAR_HEIGHT = 34;

function multiplesThrough(denominator: number, commonDenominator: number): string {
  return Array.from({ length: commonDenominator / denominator }, (_, index) => denominator * (index + 1)).join(' · ');
}

function drawFractionParts(partCount: number, filledCount: number, y: number, keyPrefix: string) {
  const cellWidth = BAR_WIDTH / partCount;
  return Array.from({ length: partCount }, (_, index) => (
    <rect
      key={`${keyPrefix}-${index}`}
      x={BAR_X + index * cellWidth}
      y={y}
      width={cellWidth}
      height={BAR_HEIGHT}
      fill={index < filledCount ? '#bde7dc' : '#f5f7fa'}
      stroke="#25324b"
      strokeWidth={partCount > 40 ? 0.75 : 1.25}
    />
  ));
}

function drawDifferenceParts(partCount: number, differenceCount: number, startingCount: number, y: number) {
  const cellWidth = BAR_WIDTH / partCount;
  return Array.from({ length: partCount }, (_, index) => {
    const fill = index < differenceCount
      ? '#bde7dc'
      : index < startingCount
        ? '#f2c2be'
        : '#f5f7fa';
    return (
      <rect
        key={`result-${index}`}
        x={BAR_X + index * cellWidth}
        y={y}
        width={cellWidth}
        height={BAR_HEIGHT}
        fill={fill}
        stroke="#25324b"
        strokeWidth={partCount > 40 ? 0.75 : 1.25}
      />
    );
  });
}

export function FractionSubtractionDifferentDenominatorsAnimation({ params, progress }: AnimationProps) {
  const numeratorA = params.numeratorA === undefined ? DEFAULTS.numeratorA : params.numeratorA;
  const denominatorA = params.denominatorA === undefined ? DEFAULTS.denominatorA : params.denominatorA;
  const numeratorB = params.numeratorB === undefined ? DEFAULTS.numeratorB : params.numeratorB;
  const denominatorB = params.denominatorB === undefined ? DEFAULTS.denominatorB : params.denominatorB;
  const model = getDifferentDenominatorFractionSubtraction(numeratorA, denominatorA, numeratorB, denominatorB);
  const valid = model !== null;
  const normalizedProgress = Math.max(0, Math.min(1, Number.isFinite(progress) ? progress : 0));
  const stage = normalizedProgress < 0.34
    ? { index: 1, title: '先找两个分母的最小公分母' }
    : normalizedProgress < 0.67
      ? { index: 2, title: '把两分数改写成等值的同分母分数' }
      : { index: 3, title: '从第一分数中减去同样大小的份数' };
  const showCommonDenominator = stage.index >= 2;
  const showDifference = stage.index >= 3;
  const stageLabel = `第 ${stage.index} 步：${stage.title}`;
  const invalidMessage = `参数不合法：需要分母各在 2 到 10 之间且不同，分子为非负整数并小于各自分母，且第一分数不小于第二分数；当前为 ${numeratorA}/${denominatorA} 与 ${numeratorB}/${denominatorB}。请调整外层参数。`;
  const liveAnnouncement = `第 ${stage.index} 步。参数${valid ? '合法' : '不合法'}。`;
  const convertedA = model ? `${model.equivalentNumeratorA}/${model.leastCommonDenominator}` : '';
  const convertedB = model ? `${model.equivalentNumeratorB}/${model.leastCommonDenominator}` : '';
  const equation = model
    ? `${convertedA} − ${convertedB} = ${model.differenceNumerator}/${model.leastCommonDenominator}`
    : '';
  const accessibleName = valid && model
    ? `异分母分数减法图。第一分数 ${numeratorA}/${denominatorA}，第二分数 ${numeratorB}/${denominatorB}。${showCommonDenominator ? `最小公分母为 ${model.leastCommonDenominator}，改写为 ${convertedA} 和 ${convertedB}。` : ''}${showDifference ? `相减得到 ${equation}。` : ''}${stageLabel}。`
    : `异分母分数减法图。${invalidMessage}${stageLabel}。`;

  return (
    <div
      className="primary-animation-stage fraction-subtraction-different-denominators-stage"
      role="group"
      aria-label="异分母分数减法动画；窄屏可用左右方向键查看"
      tabIndex={0}
      data-testid="fraction-subtraction-different-denominators-scroll"
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault();
          event.currentTarget.scrollBy({ left: event.key === 'ArrowLeft' ? -110 : 110, behavior: 'smooth' });
        }
      }}
    >
      {!valid && (
        <p className="fraction-subtraction-different-denominators-error" data-testid="fraction-subtraction-different-denominators-error">
          {invalidMessage}
        </p>
      )}

      <p className="fraction-subtraction-different-denominators-step" data-testid="fraction-subtraction-different-denominators-stage">{stageLabel}</p>
      <p className="sr-only" role="status" aria-live="polite" data-testid="fraction-subtraction-different-denominators-live-status">{liveAnnouncement}</p>
      <svg className="primary-svg fraction-subtraction-different-denominators-svg" viewBox="0 0 940 410" role="img" aria-label={accessibleName}>
        <text x="24" y="29" className="primary-svg-kicker">异分母分数减法 · 先通分，再减去相同大小的份</text>
        <text x="24" y="53" className="primary-svg-small">只演示两个分母不同的非负真分数，且差不小于 0</text>
        <text x="24" y="80" className="primary-svg-label">{stageLabel}</text>

        {valid && model && !showCommonDenominator && (
          <>
            <text x="24" y="108" className="primary-svg-small">{denominatorA} 的倍数：{multiplesThrough(denominatorA, model.leastCommonDenominator)}</text>
            <text x="24" y="128" className="primary-svg-small">{denominatorB} 的倍数：{multiplesThrough(denominatorB, model.leastCommonDenominator)}</text>
          </>
        )}
        {valid && model && showCommonDenominator && (
          <text x="24" y="116" className="primary-svg-small">
            最小公分母 L={model.leastCommonDenominator}；{denominatorA}×{model.multiplierA}={model.leastCommonDenominator}，{denominatorB}×{model.multiplierB}={model.leastCommonDenominator}
          </text>
        )}

        {valid && model && (
          <>
            <text x="24" y="170" className="primary-svg-label">第一分数：{numeratorA}/{denominatorA}{showCommonDenominator ? ` = ${convertedA}` : ''}</text>
            <g data-testid="fraction-subtraction-different-denominators-first-bar" aria-label={`第一分数 ${numeratorA}/${denominatorA}${showCommonDenominator ? `，等于 ${convertedA}` : ''}`}>
              {drawFractionParts(showCommonDenominator ? model.leastCommonDenominator : denominatorA, showCommonDenominator ? model.equivalentNumeratorA : numeratorA, 145, 'first')}
            </g>

            <text x="24" y="234" className="primary-svg-label">第二分数：{numeratorB}/{denominatorB}{showCommonDenominator ? ` = ${convertedB}` : ''}</text>
            <g data-testid="fraction-subtraction-different-denominators-second-bar" aria-label={`第二分数 ${numeratorB}/${denominatorB}${showCommonDenominator ? `，等于 ${convertedB}` : ''}`}>
              {drawFractionParts(showCommonDenominator ? model.leastCommonDenominator : denominatorB, showCommonDenominator ? model.equivalentNumeratorB : numeratorB, 209, 'second')}
            </g>

            {showDifference && (
              <>
                <text x="24" y="298" className="primary-svg-label">减去后剩下：{model.differenceNumerator}/{model.leastCommonDenominator}</text>
                <g data-testid="fraction-subtraction-different-denominators-result-bar" aria-label={`第一分数中的 ${model.equivalentNumeratorB} 份被减去，剩下 ${model.differenceNumerator} 份`}>
                  {drawDifferenceParts(model.leastCommonDenominator, model.differenceNumerator, model.equivalentNumeratorA, 273)}
                </g>
              </>
            )}
          </>
        )}

        <text x="24" y="350" className="primary-svg-caption" data-testid="fraction-subtraction-different-denominators-formula">
          {valid && model
            ? showDifference
              ? equation
              : showCommonDenominator
                ? `${numeratorA}/${denominatorA} = ${convertedA}；${numeratorB}/${denominatorB} = ${convertedB}`
                : '先找最小公分母，再把两分数改写为等值分数'
            : '结果暂不显示：请先修正不合法参数'}
        </text>
      </svg>

      <div className="primary-animation-readout" data-testid="fraction-subtraction-different-denominators-readout">
        {valid && model ? (
          <>
            <span><small>第一分数</small><strong>{numeratorA}/{denominatorA}{showCommonDenominator ? ` → ${convertedA}` : ''}</strong></span>
            <span><small>第二分数</small><strong>{numeratorB}/{denominatorB}{showCommonDenominator ? ` → ${convertedB}` : ''}</strong></span>
            <span><small>差（保留公分母）</small><strong>{showDifference ? equation : '第 3 步显示'}</strong></span>
          </>
        ) : <strong>{invalidMessage} 结果不渲染。</strong>}
      </div>
      <p className="primary-animation-note">分母不同，先找共同的最小分母，再把两分数改写为等值分数；每份大小相同后，才能相减分子。本专题只显示非负差，并保留最小公分母形式，不演示约分。</p>
      <span className="sr-only" data-testid="fraction-subtraction-different-denominators-progress">{accessibleName}</span>
    </div>
  );
}
