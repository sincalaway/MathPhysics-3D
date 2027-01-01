import { getFractionSimplification } from '../data/primary-math/fraction-simplification.model';
import type { AnimationProps } from './types';

const DEFAULTS = { numerator: 10, denominator: 15 };
const BAR_X = 88;
const BAR_WIDTH = 584;
const BAR_Y = 151;
const BAR_HEIGHT = 62;

function getStage(progress: number, valid: boolean, numerator: number, denominator: number, divisor: number, reducedNumerator: number, reducedDenominator: number) {
  if (!valid) {
    const index = progress < 0.34 ? 1 : progress < 0.67 ? 2 : 3;
    return { index, title: '参数无效，请先调整到正真分数范围' };
  }
  if (progress < 0.34) {
    return { index: 1, title: `先看整体的 ${denominator} 个等份，取其中 ${numerator} 份` };
  }
  if (progress < 0.67) {
    return divisor === 1
      ? { index: 2, title: '最大公因数是 1：这已经是最简分数' }
      : { index: 2, title: `每 ${divisor} 个原等份合成 1 组，共 ${reducedDenominator} 组` };
  }
  return divisor === 1
    ? { index: 3, title: `核对分子 ${reducedNumerator} 与分母 ${reducedDenominator} 没有大于 1 的公因数` }
    : { index: 3, title: `核对约分后 ${reducedNumerator} 与 ${reducedDenominator} 互质` };
}

export function FractionSimplificationAnimation({ params, progress }: AnimationProps) {
  const numerator = params.numerator ?? DEFAULTS.numerator;
  const denominator = params.denominator ?? DEFAULTS.denominator;
  const model = getFractionSimplification(numerator, denominator);
  const valid = model !== null;
  const normalizedProgress = Math.max(0, Math.min(1, Number.isFinite(progress) ? progress : 0));
  const divisor = model?.greatestCommonDivisor ?? 1;
  const reducedNumerator = model?.simplifiedNumerator ?? numerator;
  const reducedDenominator = model?.simplifiedDenominator ?? denominator;
  const stage = getStage(normalizedProgress, valid, numerator, denominator, divisor, reducedNumerator, reducedDenominator);
  const showGroups = stage.index >= 2 && valid;
  const showReduced = stage.index >= 2 && valid;
  const showCheck = stage.index >= 3 && valid;
  const stageLabel = `第 ${stage.index} 步：${stage.title}`;
  const invalidMessage = `参数不合法：需要分母为 2–20 的整数，分子为 1 到分母减 1 的整数；当前为 ${numerator}/${denominator}。请调整外层参数。`;
  const equation = model
    ? `${numerator}/${denominator} = (${numerator}÷${divisor})/(${denominator}÷${divisor}) = ${reducedNumerator}/${reducedDenominator}`
    : '';
  const accessibleName = model
    ? `分数约分图。原分数 ${numerator}/${denominator}，最大公因数 ${divisor}。${showReduced ? `分子与分母同除 ${divisor}，得到 ${reducedNumerator}/${reducedDenominator}。` : ''}${showCheck ? `约分后分子与分母的最大公因数为 1，已是最简分数。` : ''}${stageLabel}。`
    : `分数约分图。${invalidMessage}${stageLabel}。`;
  const cellWidth = valid ? BAR_WIDTH / denominator : 0;
  const groupWidth = valid && model ? BAR_WIDTH / model.simplifiedDenominator : 0;

  return (
    <div
      className="primary-animation-stage fraction-simplification-stage"
      role="group"
      aria-label="分数约分动画；窄屏可用左右方向键查看"
      tabIndex={0}
      data-testid="fraction-simplification-scroll"
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault();
          event.currentTarget.scrollBy({ left: event.key === 'ArrowLeft' ? -110 : 110, behavior: 'smooth' });
        }
      }}
    >
      {!valid && <p className="fraction-simplification-error" data-testid="fraction-simplification-error">{invalidMessage}</p>}
      <p className="fraction-simplification-step" data-testid="fraction-simplification-stage">{stageLabel}</p>
      <p className="sr-only" role="status" aria-live="polite" data-testid="fraction-simplification-live-status">第 {stage.index} 步。参数{valid ? '合法' : '不合法'}。</p>
      <svg className="primary-svg fraction-simplification-svg" viewBox="0 0 760 390" role="img" aria-label={accessibleName}>
        <text x="24" y="29" className="primary-svg-kicker">分数约分 · 分子和分母同除一个公因数</text>
        <text x="24" y="54" className="primary-svg-small">约分前后表示同一个量；最后检查是否没有剩余公因数</text>
        <text x="24" y="88" className="primary-svg-label">{stageLabel}</text>

        {valid && (
          <>
            <text x="24" y="124" className="primary-svg-small">
              {showGroups
                ? `最大公因数 g=${divisor}；${denominator}÷${divisor}=${reducedDenominator} 组，${numerator}÷${divisor}=${reducedNumerator} 组被取出`
                : `一个整体平均分成 ${denominator} 份，取出 ${numerator} 份`}
            </text>
            {Array.from({ length: denominator }, (_, index) => (
              <rect
                key={`part-${index}`}
                data-testid={index === 0 ? 'fraction-simplification-original-bar' : undefined}
                x={BAR_X + index * cellWidth}
                y={BAR_Y}
                width={cellWidth}
                height={BAR_HEIGHT}
                fill={index < numerator ? '#bde7dc' : '#f5f7fa'}
                stroke={showGroups ? '#516174' : '#25324b'}
                strokeWidth={showGroups ? 0.9 : 1.3}
              />
            ))}
            {showGroups && model && Array.from({ length: model.simplifiedDenominator + 1 }, (_, index) => (
              <line
                key={`group-${index}`}
                data-testid={index === 0 ? 'fraction-simplification-groups' : undefined}
                x1={BAR_X + index * groupWidth}
                y1={BAR_Y - 3}
                x2={BAR_X + index * groupWidth}
                y2={BAR_Y + BAR_HEIGHT + 3}
                stroke="#25324b"
                strokeWidth="2.5"
              />
            ))}
            <text x={BAR_X} y="240" className="primary-svg-small">0</text>
            <text x={BAR_X + BAR_WIDTH} y="240" textAnchor="end" className="primary-svg-small">一个整体</text>
            <text x="24" y="278" className="primary-svg-label" data-testid="fraction-simplification-operation">
              {showReduced
                ? `${numerator}÷${divisor}=${reducedNumerator}；${denominator}÷${divisor}=${reducedDenominator}`
                : `原分数：${numerator}/${denominator}`}
            </text>
            {showCheck && (
              <text x="24" y="309" className="primary-svg-small" data-testid="fraction-simplification-check">
                gcd({reducedNumerator}, {reducedDenominator})=1；已无大于 1 的公因数
              </text>
            )}
          </>
        )}
        <text x="380" y="352" textAnchor="middle" className="primary-svg-caption" data-testid="fraction-simplification-formula">
          {valid
            ? showReduced
              ? equation
              : `原分数：${numerator}/${denominator}`
            : '结果暂不显示：请先修正不合法参数'}
        </text>
      </svg>

      <div className="primary-animation-readout" data-testid="fraction-simplification-readout">
        {model ? (
          <>
            <span><small>原分数</small><strong>{numerator}/{denominator}</strong></span>
            <span><small>最大公因数</small><strong>{divisor}</strong></span>
            <span><small>最简分数</small><strong>{showReduced ? `${reducedNumerator}/${reducedDenominator}` : '第 2 步显示'}</strong></span>
          </>
        ) : <strong>{invalidMessage} 结果不渲染。</strong>}
      </div>
      <p className="primary-animation-note">把分子和分母同时除以它们的最大公因数，分数值不变；再确认约分后的分子、分母最大公因数为 1。分母 2–20 仅为本动画的有限演示范围。</p>
      <span className="sr-only" data-testid="fraction-simplification-accessible-description">{accessibleName}</span>
    </div>
  );
}
