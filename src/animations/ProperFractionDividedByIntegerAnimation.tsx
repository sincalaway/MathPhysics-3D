import {
  formatProperFractionDividedByIntegerResult,
  getProperFractionDividedByInteger,
} from '../data/primary-math/proper-fraction-divided-by-integer.model';
import type { AnimationProps } from './types';

const DEFAULTS = { numerator: 2, denominator: 3, divisor: 4 };
const BAR_X = 210;
const BAR_WIDTH = 420;
const BAR_HEIGHT = 32;

function getStage(progress: number, numerator: number, denominator: number, divisor: number) {
  if (progress < 0.34) {
    return { index: 1, title: `先看原有份额：${numerator}/${denominator}` };
  }
  if (progress < 0.67) {
    return { index: 2, title: `把每个 ${denominator} 分之一再均分成 ${divisor} 份` };
  }
  return { index: 3, title: `将 ${numerator}/${denominator} 平均分给 ${divisor} 份` };
}

export function ProperFractionDividedByIntegerAnimation({ params, progress }: AnimationProps) {
  const numerator = params.numerator ?? DEFAULTS.numerator;
  const denominator = params.denominator ?? DEFAULTS.denominator;
  const divisor = params.divisor ?? DEFAULTS.divisor;
  const model = getProperFractionDividedByInteger(numerator, denominator, divisor);
  const valid = model !== null;
  const normalizedProgress = Math.max(0, Math.min(1, Number.isFinite(progress) ? progress : 0));
  const stage = getStage(normalizedProgress, numerator, denominator, divisor);
  const showSubdividedBar = stage.index >= 2;
  const showShareRows = stage.index >= 3;
  const result = model ? formatProperFractionDividedByIntegerResult(model) : '';
  const invalidMessage = `参数不合法：需为 2≤分母 b≤8、1≤分子 a<b、1≤分享份数 n≤6 的整数；当前为 ${numerator}/${denominator} ÷ ${divisor}。请调整外层参数。`;
  const equation = model ? `${numerator}/${denominator} ÷ ${divisor} = ${result}` : '';
  const stageTwoEquivalent = model ? `${numerator}/${denominator} = ${model.totalSelectedSubparts}/${model.resultDenominator}` : '';
  const accessibleName = !model
    ? `正真分数除以正整数动画。${invalidMessage}${stage.title}。`
    : stage.index === 1
      ? `正真分数除以正整数的平均分享图。当前第 1 步，原有份额为 ${numerator}/${denominator}。`
      : stage.index === 2
        ? `正真分数除以正整数的平均分享图。当前第 2 步，把每个 ${denominator} 分之一再均分成 ${divisor} 份；原份额对应 ${model.totalSelectedSubparts} 个 ${model.resultDenominator} 分之一，尚未显示每份结果。`
        : `正真分数除以正整数的平均分享图。把 ${numerator}/${denominator} 平均分成 ${divisor} 份，每一份有 ${numerator} 个 ${model.resultDenominator} 分之一，结果为 ${result}。`;
  const microPartCount = model ? model.resultDenominator : 0;

  return (
    <div
      className="primary-animation-stage proper-fraction-divided-by-integer-stage"
      role="group"
      aria-label="正真分数除以正整数动画；窄屏可用左右方向键查看"
      tabIndex={0}
      data-testid="proper-fraction-divided-by-integer-scroll"
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault();
          event.currentTarget.scrollLeft += event.key === 'ArrowRight' ? 110 : -110;
        }
      }}
    >
      {!valid && <p className="proper-fraction-divided-by-integer-error" data-testid="proper-fraction-divided-by-integer-error">{invalidMessage}</p>}
      <p className="proper-fraction-divided-by-integer-step" data-testid="proper-fraction-divided-by-integer-stage">第 {stage.index} 步：{stage.title}</p>
      <p className="sr-only" role="status" aria-live="polite" data-testid="proper-fraction-divided-by-integer-live-status">第 {stage.index} 步。参数{valid ? '合法' : '不合法'}。</p>
      <svg className="primary-svg proper-fraction-divided-by-integer-svg" viewBox="0 0 760 500" role="img" aria-label={accessibleName}>
        <text x="24" y="29" className="primary-svg-kicker">正真分数除以正整数 · 平均分配已有份额</text>
        <text x="24" y="54" className="primary-svg-small">把 a/b 表示的部分平均分成 n 份；每份的大小是 a/(b×n)</text>
        <text x="24" y="91" className="primary-svg-label">{stage.title}</text>

        {valid && model && stage.index === 1 && (
          <>
            <text x="24" y="136" className="primary-svg-small">一个整体分成 {denominator} 个相同的 1/{denominator}；原来取出其中 {numerator} 份</text>
            <text x="24" y="191" className="primary-svg-small">0</text>
            {Array.from({ length: denominator }, (_, partIndex) => (
              <rect
                key={`whole-part-${partIndex}`}
                data-testid="proper-fraction-divided-by-integer-original-part"
                x={BAR_X + partIndex * (BAR_WIDTH / denominator)}
                y="166"
                width={BAR_WIDTH / denominator}
                height={BAR_HEIGHT}
                fill={partIndex < numerator ? '#70d8c0' : '#f5f7fa'}
                stroke="#25324b"
                strokeWidth="1.2"
              />
            ))}
            <text x="645" y="191" className="primary-svg-small">1</text>
            <text x="24" y="243" className="primary-svg-label">原份额：{numerator}/{denominator}</text>
          </>
        )}

        {valid && model && showSubdividedBar && !showShareRows && (
          <>
            <text x="24" y="136" className="primary-svg-small">每个 1/{denominator} 再切成 {divisor} 个相等小份，每个小份是 1/{model.resultDenominator}</text>
            <text x="24" y="193" className="primary-svg-small">0</text>
            {Array.from({ length: microPartCount }, (_, partIndex) => {
              const originalPartIndex = Math.floor(partIndex / divisor);
              const isSelected = originalPartIndex < numerator;
              const isWholeBoundary = partIndex % divisor === 0;
              return (
                <rect
                  key={`subpart-${partIndex}`}
                  data-testid="proper-fraction-divided-by-integer-subdivision-piece"
                  x={BAR_X + partIndex * (BAR_WIDTH / microPartCount)}
                  y="166"
                  width={BAR_WIDTH / microPartCount}
                  height={BAR_HEIGHT}
                  fill={isSelected ? '#70d8c0' : '#f5f7fa'}
                  stroke="#25324b"
                  strokeWidth={isWholeBoundary ? '1.4' : '0.7'}
                />
              );
            })}
            <text x="645" y="193" className="primary-svg-small">1</text>
            <text x="24" y="245" className="primary-svg-label" data-testid="proper-fraction-divided-by-integer-subdivision-count">
              原来的 {numerator}/{denominator} 共含 {model.totalSelectedSubparts} 个 {model.resultDenominator} 分之一：{stageTwoEquivalent}
            </text>
            <text x="24" y="280" className="primary-svg-small">再平均分给 {divisor} 份，每份有 {numerator} 个这样的小份</text>
          </>
        )}

        {valid && model && showShareRows && (
          <>
            <text x="24" y="126" className="primary-svg-small">每一行是一份；每份从原来选中的 {numerator} 个大份中各取一个小份</text>
            {Array.from({ length: divisor }, (_, shareIndex) => (
              <g
                key={`share-${shareIndex}`}
                data-testid="proper-fraction-divided-by-integer-share-row"
                data-share-index={shareIndex + 1}
                data-pieces-per-share={model.subpartsPerShare}
              >
                <text x="24" y={160 + shareIndex * 37} className="primary-svg-small">第 {shareIndex + 1} 份</text>
                {Array.from({ length: microPartCount }, (_, partIndex) => {
                  const originalPartIndex = Math.floor(partIndex / divisor);
                  const subpartIndex = partIndex % divisor;
                  const belongsToShare = originalPartIndex < numerator && subpartIndex === shareIndex;
                  const isWholeBoundary = partIndex % divisor === 0;
                  return (
                    <rect
                      key={`share-${shareIndex}-piece-${partIndex}`}
                      data-testid={belongsToShare ? 'proper-fraction-divided-by-integer-share-piece' : undefined}
                      x={BAR_X + partIndex * (BAR_WIDTH / microPartCount)}
                      y={138 + shareIndex * 37}
                      width={BAR_WIDTH / microPartCount}
                      height={BAR_HEIGHT}
                      fill={belongsToShare ? '#f0c66f' : '#f5f7fa'}
                      stroke="#25324b"
                      strokeWidth={isWholeBoundary ? '1.4' : '0.7'}
                    />
                  );
                })}
                <text x="645" y={160 + shareIndex * 37} className="primary-svg-small">{numerator} 个</text>
              </g>
            ))}
            <text x="24" y="390" className="primary-svg-label" data-testid="proper-fraction-divided-by-integer-result">
              每份结果：{numerator}/{model.resultDenominator}（保持未约分）
            </text>
          </>
        )}

        <text x="380" y="466" textAnchor="middle" className="primary-svg-caption" data-testid="proper-fraction-divided-by-integer-formula">
          {model ? showShareRows ? equation : showSubdividedBar ? stageTwoEquivalent : `先看原份额：${numerator}/${denominator}` : '结果暂不显示：请先调整到正真分数除以正整数范围'}
        </text>
      </svg>

      <div className="primary-animation-readout" data-testid="proper-fraction-divided-by-integer-readout">
        {model ? (
          <>
            <span><small>原有份额</small><strong>{numerator}/{denominator}</strong></span>
            <span><small>平均分成</small><strong>{divisor} 份</strong></span>
            <span><small>每份（未约分）</small><strong>{showShareRows ? result : '第 3 步显示'}</strong></span>
          </>
        ) : <strong>{invalidMessage} 结果不渲染。</strong>}
      </div>
      <p className="primary-animation-note">这里只演示正真分数除以正整数的等分分享；每份有 a 个 1/(b×n)，结果保留为 a/(b×n)，不自动约分。</p>
      <span className="sr-only" data-testid="proper-fraction-divided-by-integer-accessible-description">{accessibleName}</span>
    </div>
  );
}
