import type { KeyboardEvent } from 'react';
import type { AnimationProps } from './types';
import {
  formatMixedNumber,
  fromImproperFraction,
  fromMixedNumber,
} from '../data/primary-math/improper-fraction-mixed-number.model';

const DEFAULTS = { direction: 0, numerator: 8, denominator: 5, whole: 1, remainder: 3 };
const VIEWBOX_WIDTH = 760;
const MAX_GROUPS = 4;

type Direction = 0 | 1;

type ConversionState = {
  numerator: number;
  denominator: number;
  whole: number;
  remainder: number;
};

function finiteInteger(value: number): boolean {
  return Number.isFinite(value) && Number.isInteger(value);
}

function validDirection(value: number): value is Direction {
  return value === 0 || value === 1;
}

function getStage(progress: number, denominator: number, remainder: number) {
  if (progress < 0.34) {
    return { index: 1, title: `按分母成组：每一整组都有 ${denominator} 个单位分数` };
  }
  if (progress < 0.67) {
    return { index: 2, title: `显示整数组与余数：整组之外还剩下 ${remainder} 个单位分数` };
  }
  return { index: 3, title: '输出双向表达式，检查两种表示相等' };
}

function fractionLabel(numerator: number, denominator: number): string {
  return `${numerator}/${denominator}`;
}

export function ImproperFractionMixedNumberAnimation({ params, progress }: AnimationProps) {
  const directionValue = params.direction ?? DEFAULTS.direction;
  const direction = validDirection(directionValue) ? directionValue : DEFAULTS.direction;
  const directionIsValid = validDirection(directionValue);
  const numerator = params.numerator ?? DEFAULTS.numerator;
  const denominator = params.denominator ?? DEFAULTS.denominator;
  const whole = params.whole ?? DEFAULTS.whole;
  const remainder = params.remainder ?? DEFAULTS.remainder;
  const clampedProgress = Math.max(0, Math.min(1, Number.isFinite(progress) ? progress : 0));
  const stage = getStage(clampedProgress, denominator, remainder);

  const commonDenominatorValid = finiteInteger(denominator) && denominator >= 2 && denominator <= 12;
  const improperInputValid =
    finiteInteger(numerator) && commonDenominatorValid && numerator >= denominator && numerator <= 5 * denominator - 1;
  const mixedInputValid =
    finiteInteger(whole) && whole >= 1 && whole <= 4 && finiteInteger(remainder) && commonDenominatorValid && remainder >= 0 && remainder < denominator;
  const valid = directionIsValid && (direction === 0 ? improperInputValid : mixedInputValid);

  let state: ConversionState | null = null;
  if (valid) {
    const converted = direction === 0
      ? fromImproperFraction(numerator, denominator)
      : fromMixedNumber(whole, remainder, denominator);
    if (converted) {
      state = {
        numerator: converted.numerator,
        denominator: converted.denominator,
        whole: converted.whole,
        remainder: converted.remainder,
      };
    }
  }

  const error = !directionIsValid
    ? `参数不合法：互化方向只能选择假分数转带分数或带分数转假分数；当前方向值为 ${directionValue}。`
    : direction === 0
      ? `参数不合法：假分数需要分母为 2 到 12 的整数、分子为分母到 5×分母−1 的整数；当前为 ${numerator}/${denominator}。`
      : `参数不合法：带分数需要整数部分为 1 到 4 的整数、分母为 2 到 12 的整数、余数为 0 到分母−1 的整数；当前为 ${whole} ${remainder}/${denominator}。`;
  const showOutput = stage.index === 3 && state !== null;
  const inputFraction = state ? fractionLabel(state.numerator, state.denominator) : fractionLabel(numerator, denominator);
  const mixedLabel = state ? formatMixedNumber(state) : '—';
  const groupCount = state ? state.whole : 0;
  const shownGroups = Math.min(groupCount, MAX_GROUPS);
  const accessibleName = valid && state
    ? `假分数与带分数互化图。${direction === 0 ? `${inputFraction} 按分母 ${state.denominator} 成组` : `${mixedLabel} 把整数组和余数合并`}${showOutput ? `，结果为 ${direction === 0 ? `${inputFraction} = ${mixedLabel}` : `${mixedLabel} = ${inputFraction}`}` : ''}。第 ${stage.index} 步：${stage.title}。`
    : `假分数与带分数互化图。${error}第 ${stage.index} 步。`;

  const pieceWidth = 38;
  const groupGap = 22;
  const x0 = 30;
  const y = 142;
  const pieceHeight = 54;
  const visualDenominator = commonDenominatorValid ? denominator : DEFAULTS.denominator;
  const groupWidth = visualDenominator * pieceWidth;
  const remainderX = x0 + shownGroups * (groupWidth + groupGap) + 24;
  const canvasWidth = Math.max(
    VIEWBOX_WIDTH,
    state && state.remainder > 0
      ? remainderX + state.remainder * pieceWidth + 24
      : x0 + shownGroups * (groupWidth + groupGap) + 24,
  );
  const scrollBy = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      event.currentTarget.scrollBy({ left: event.key === 'ArrowLeft' ? -140 : 140, behavior: 'smooth' });
    }
  };

  return (
    <div
      className="primary-animation-stage improper-fraction-mixed-number-stage"
      role="group"
      aria-label="假分数与带分数互化动画；窄屏可用左右方向键横向查看"
      tabIndex={0}
      onKeyDown={scrollBy}
      data-testid="improper-fraction-mixed-number-scroll"
    >
      {!valid && <p className="improper-fraction-mixed-number-error" data-testid="improper-fraction-mixed-number-error">{error}</p>}
      <p className="improper-fraction-mixed-number-step" data-testid="improper-fraction-mixed-number-stage">
        第 {stage.index} 步：{stage.title}
      </p>
      <p className="sr-only" role="status" aria-live="polite" data-testid="improper-fraction-mixed-number-live-status">
        第 {stage.index} 步。参数{valid ? '合法' : '不合法'}。
      </p>
      <div className="improper-fraction-mixed-number-scroll-frame">
        <svg
          className="primary-svg improper-fraction-mixed-number-svg"
          viewBox={`0 0 ${canvasWidth} 380`}
          width={canvasWidth}
          style={{ width: canvasWidth, minWidth: canvasWidth }}
          role="img"
          aria-label={accessibleName}
          data-testid="improper-fraction-mixed-number-svg"
        >
          <text x="24" y="28" className="primary-svg-kicker">假分数与带分数互化 · 按分母成组</text>
          <text x="24" y="56" className="primary-svg-small">一组 = denominator 个单位分数；剩下的单位分数就是余数</text>
          <text x="24" y="94" className="primary-svg-label" data-testid="improper-fraction-mixed-number-stage-label">{stage.title}</text>
          {valid && state && Array.from({ length: shownGroups }, (_, groupIndex) => (
            <g key={`group-${groupIndex}`} data-testid="improper-fraction-mixed-number-whole-group">
              {Array.from({ length: state.denominator }, (_, pieceIndex) => (
                <rect
                  key={`group-${groupIndex}-piece-${pieceIndex}`}
                  x={x0 + groupIndex * (groupWidth + groupGap) + pieceIndex * pieceWidth}
                  y={y}
                  width={pieceWidth}
                  height={pieceHeight}
                  fill="#bde7dc"
                  stroke="#25324b"
                  strokeWidth="1.5"
                />
              ))}
              <text x={x0 + groupIndex * (groupWidth + groupGap) + groupWidth / 2} y={y + 79} textAnchor="middle" className="primary-svg-small">
                整组 {groupIndex + 1} = {state.denominator}/{state.denominator}
              </text>
            </g>
          ))}
          {valid && state && state.remainder > 0 && Array.from({ length: state.remainder }, (_, pieceIndex) => (
            <rect
              key={`remainder-${pieceIndex}`}
              data-testid="improper-fraction-mixed-number-remainder-piece"
              x={remainderX + pieceIndex * pieceWidth}
              y={y}
              width={pieceWidth}
              height={pieceHeight}
              fill="#ffdca8"
              stroke="#8a5a00"
              strokeWidth="1.5"
            />
          ))}
          {valid && state && (
            <>
              {state.remainder > 0 && <text x={remainderX + state.remainder * pieceWidth / 2} y={y + 79} textAnchor="middle" className="primary-svg-small">余数 {state.remainder}/{state.denominator}</text>}
              {state.remainder === 0 && <text x={x0 + shownGroups * (groupWidth + groupGap) / 2} y={y + 113} textAnchor="middle" className="primary-svg-small">整除：只剩 {state.whole} 个整数</text>}
              <text x={24} y="264" className="primary-svg-label">{direction === 0 ? `${inputFraction} = ${state.whole} 组 + ${state.remainder} 个单位分数` : `${mixedLabel} = ${state.whole} 组 + ${state.remainder} 个单位分数`}</text>
            </>
          )}
          <text x="380" y="320" textAnchor="middle" className="primary-svg-caption" data-testid="improper-fraction-mixed-number-formula">
            {showOutput && state
              ? direction === 0 ? `${inputFraction} = ${mixedLabel}` : `${mixedLabel} = ${inputFraction}`
              : valid ? '先按分母成组，最后一步显示互化等式' : '等式暂不显示：请先修正不合法参数'}
          </text>
          <text x="380" y="354" textAnchor="middle" className="primary-svg-small">{state?.remainder === 0 ? '余数为 0 时，结果显示整数，不写 0/q' : '整数组表示完整的组，余数仍保留原分母'}</text>
        </svg>
      </div>
      <div className="primary-animation-readout improper-fraction-mixed-number-readout" data-testid="improper-fraction-mixed-number-result">
        {valid && state ? (
          <><span><small>假分数</small><strong>{inputFraction}</strong></span><span><small>带分数</small><strong>{mixedLabel}</strong></span><span><small>方向</small><strong>{direction === 0 ? '假分数 → 带分数' : '带分数 → 假分数'}</strong></span></>
        ) : <strong>{error}</strong>}
      </div>
      <span className="sr-only" data-testid="improper-fraction-mixed-number-accessible-description">{accessibleName}</span>
    </div>
  );
}

export default ImproperFractionMixedNumberAnimation;
