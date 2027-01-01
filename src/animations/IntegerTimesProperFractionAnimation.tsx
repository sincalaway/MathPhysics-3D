import { formatIntegerTimesProperFractionResult, getIntegerTimesProperFraction } from '../data/primary-math/integer-times-proper-fraction.model';
import type { AnimationProps } from './types';

const DEFAULTS = { multiplier: 4, numerator: 2, denominator: 5 };
const BAR_X = 245;
const BAR_WIDTH = 420;
const GROUP_Y = 151;
const GROUP_HEIGHT = 22;
const WHOLE_X = 220;
const WHOLE_WIDTH = 60;
const WHOLE_GAP = 8;

function getStage(progress: number, multiplier: number, numerator: number, denominator: number) {
  if (progress < 0.34) {
    return { index: 1, title: `先看一组：取出 ${numerator}/${denominator}` };
  }
  if (progress < 0.67) {
    return { index: 2, title: `把 ${multiplier} 组相同的 ${numerator}/${denominator} 重复相加` };
  }
  return { index: 3, title: `合并 ${multiplier} 组，共有 ${multiplier * numerator} 个 ${denominator} 分之一` };
}

export function IntegerTimesProperFractionAnimation({ params, progress }: AnimationProps) {
  const multiplier = params.multiplier ?? DEFAULTS.multiplier;
  const numerator = params.numerator ?? DEFAULTS.numerator;
  const denominator = params.denominator ?? DEFAULTS.denominator;
  const model = getIntegerTimesProperFraction(multiplier, numerator, denominator);
  const valid = model !== null;
  const normalizedProgress = Math.max(0, Math.min(1, Number.isFinite(progress) ? progress : 0));
  const stage = getStage(normalizedProgress, multiplier, numerator, denominator);
  const showRepeatedGroups = stage.index >= 2;
  const showProduct = stage.index >= 3;
  const result = model ? formatIntegerTimesProperFractionResult(model) : '';
  const invalidMessage = `参数不合法：整数倍数需为 1–6，分母为 2–12，分子需为 1 到分母减 1 的整数；当前为 ${multiplier}×${numerator}/${denominator}。请调整外层参数。`;
  const repeatedTerms = valid ? Array.from({ length: multiplier }, () => `${numerator}/${denominator}`).join(' + ') : '';
  const equation = model
    ? `${multiplier}×${numerator}/${denominator} = ${repeatedTerms} = ${model.productNumerator}/${denominator}${model.productNumerator >= denominator ? ` = ${result}` : ''}`
    : '';
  const accessibleName = model
    ? `整数乘正真分数重复等组图。${multiplier} 组，每组取 ${numerator}/${denominator}；总共 ${model.productNumerator} 个 ${denominator} 分之一，结果为 ${model.productNumerator}/${denominator}${model.productNumerator >= denominator ? `，即 ${result}` : ''}。${stage.title}。`
    : `整数乘正真分数图。${invalidMessage}${stage.title}。`;
  const visibleGroupCount = stage.index === 1 ? 1 : multiplier;
  const resultUnitCount = model ? model.wholeUnits + (model.remainder > 0 ? 1 : 0) : 0;

  return (
    <div
      className="primary-animation-stage integer-times-proper-fraction-stage"
      role="group"
      aria-label="整数乘正真分数动画；窄屏可用左右方向键查看"
      tabIndex={0}
      data-testid="integer-times-proper-fraction-scroll"
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault();
          event.currentTarget.scrollLeft += event.key === 'ArrowRight' ? 110 : -110;
        }
      }}
    >
      {!valid && <p className="integer-times-proper-fraction-error" data-testid="integer-times-proper-fraction-error">{invalidMessage}</p>}
      <p className="integer-times-proper-fraction-step" data-testid="integer-times-proper-fraction-stage">第 {stage.index} 步：{stage.title}</p>
      <p className="sr-only" role="status" aria-live="polite" data-testid="integer-times-proper-fraction-live-status">第 {stage.index} 步。参数{valid ? '合法' : '不合法'}。</p>
      <svg className="primary-svg integer-times-proper-fraction-svg" viewBox="0 0 760 500" role="img" aria-label={accessibleName}>
        <text x="24" y="29" className="primary-svg-kicker">整数乘正真分数 · 重复相同的等组</text>
        <text x="24" y="54" className="primary-svg-small">每组 a/b 表示取出 a 个大小相同的 1/b；把 n 组放在一起数</text>
        <text x="24" y="91" className="primary-svg-label">{stage.title}</text>

        {valid && model && (
          <>
            <text x="24" y="122" className="primary-svg-small">每条长条代表 1 个整体，平均分成 {denominator} 份；每组涂出 {numerator} 份</text>
            {Array.from({ length: visibleGroupCount }, (_, groupIndex) => (
              <g key={`group-${groupIndex}`} data-testid="integer-times-proper-fraction-repeated-group">
                <text x="24" y={GROUP_Y + groupIndex * 31 + 16} className="primary-svg-small">第 {groupIndex + 1} 组</text>
                {Array.from({ length: denominator }, (_, partIndex) => (
                  <rect
                    key={`part-${partIndex}`}
                    x={BAR_X + partIndex * (BAR_WIDTH / denominator)}
                    y={GROUP_Y + groupIndex * 31}
                    width={BAR_WIDTH / denominator}
                    height={GROUP_HEIGHT}
                    fill={partIndex < numerator ? '#bde7dc' : '#f5f7fa'}
                    stroke="#25324b"
                    strokeWidth="1"
                  />
                ))}
                <text x="680" y={GROUP_Y + groupIndex * 31 + 16} className="primary-svg-small">{numerator}/{denominator}</text>
              </g>
            ))}
            {showRepeatedGroups && (
              <text x="24" y="354" className="primary-svg-label" data-testid="integer-times-proper-fraction-count">
                {multiplier} 组 × 每组 {numerator} 份 = {model.productNumerator} 个 {denominator} 分之一
              </text>
            )}
            {showProduct && Array.from({ length: resultUnitCount }, (_, unitIndex) => {
              const filledParts = unitIndex < model.wholeUnits ? denominator : model.remainder;
              const x = WHOLE_X + unitIndex * (WHOLE_WIDTH + WHOLE_GAP);
              return (
                <g key={`result-unit-${unitIndex}`} data-testid="integer-times-proper-fraction-result-unit">
                  {Array.from({ length: denominator }, (_, partIndex) => (
                    <rect
                      key={`result-part-${partIndex}`}
                      x={x + partIndex * (WHOLE_WIDTH / denominator)}
                      y="378"
                      width={WHOLE_WIDTH / denominator}
                      height="30"
                      fill={partIndex < filledParts ? (unitIndex < model.wholeUnits ? '#70d8c0' : '#f0c66f') : '#f5f7fa'}
                      stroke="#25324b"
                      strokeWidth="0.8"
                    />
                  ))}
                </g>
              );
            })}
            {showProduct && (
              <text x="24" y="433" className="primary-svg-label" data-testid="integer-times-proper-fraction-result">
                未约分结果：{model.productNumerator}/{denominator}；按每 {denominator} 份合成一个整体：{result}
              </text>
            )}
          </>
        )}
        <text x="380" y="478" textAnchor="middle" className="primary-svg-caption" data-testid="integer-times-proper-fraction-formula">
          {model ? showProduct ? equation : showRepeatedGroups ? `${multiplier}×(${numerator}/${denominator}) = ${repeatedTerms}` : `先看一组：${numerator}/${denominator}` : '结果暂不显示：请先调整到整数乘正真分数范围'}
        </text>
      </svg>

      <div className="primary-animation-readout" data-testid="integer-times-proper-fraction-readout">
        {model ? (
          <>
            <span><small>相同的组数</small><strong>{multiplier}</strong></span>
            <span><small>每组取出</small><strong>{numerator}/{denominator}</strong></span>
            <span><small>未约分假分数</small><strong>{showProduct ? `${model.productNumerator}/${denominator}` : '第 3 步显示'}</strong></span>
            <span><small>带分数或整数</small><strong>{showProduct ? result : '第 3 步显示'}</strong></span>
          </>
        ) : <strong>{invalidMessage} 结果不渲染。</strong>}
      </div>
      <p className="primary-animation-note">整数乘分数可看作相同分数的重复相加：n 组 a/b 一共有 n×a 个 1/b。这里保留未约分结果；有限控件范围仅供交互演示。</p>
      <span className="sr-only" data-testid="integer-times-proper-fraction-accessible-description">{accessibleName}</span>
    </div>
  );
}
