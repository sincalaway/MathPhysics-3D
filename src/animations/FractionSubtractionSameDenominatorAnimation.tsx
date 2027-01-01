import { getSameDenominatorFractionSubtraction } from '../data/primary-math/fraction-subtraction-same-denominator.model';
import type { AnimationProps } from './types';

const DEFAULTS = { n: 8, a: 2, b: 7 };

function fractionText(numerator: number, denominator: number): string {
  return `${numerator}/${denominator}`;
}

export function FractionSubtractionSameDenominatorAnimation({ params, progress }: AnimationProps) {
  const n = params.n === undefined ? DEFAULTS.n : params.n;
  const a = params.a === undefined ? DEFAULTS.a : params.a;
  const b = params.b === undefined ? DEFAULTS.b : params.b;
  const model = getSameDenominatorFractionSubtraction(a, b, n);
  const valid = model !== null;
  const normalizedProgress = Math.max(0, Math.min(1, Number.isFinite(progress) ? progress : 0));
  const stage = normalizedProgress < 0.34
    ? { index: 1, title: `把一个整体平均分成 n=${n} 份` }
    : normalizedProgress < 0.67
      ? { index: 2, title: `从 b=${b} 份中标出要减去的 a=${a} 份` }
      : { index: 3, title: `减去 a 份后，观察剩下的 b−a 份` };
  const showStartingPart = stage.index >= 2;
  const showDifference = stage.index >= 3;
  const stageLabel = `第 ${stage.index} 步：${stage.title}`;
  const differenceNumerator = model?.differenceNumerator ?? 0;
  const invalidMessage = `参数不合法：需要 n 在 2 到 12 之间，a、b 为非负整数，且 0≤a≤b≤n；当前为 n=${n}，a=${a}，b=${b}。请调整外层参数。`;
  const liveAnnouncement = `第 ${stage.index} 步。参数${valid ? '合法' : '不合法'}。`;
  const accessibleName = valid
    ? `同分母分数减法图。一个整体平均分成 ${n} 份，从 ${b} 份中减去 ${a} 份，剩下 ${differenceNumerator} 份。${showDifference ? `${fractionText(b, n)} 减 ${fractionText(a, n)} 等于 ${fractionText(differenceNumerator, n)}。` : ''}${stageLabel}。`
    : `同分母分数减法图。${invalidMessage}${stageLabel}。`;

  const cellWidth = 52;
  const startX = 34;
  const barY = 132;
  const barHeight = 84;
  const barWidth = valid ? n * cellWidth : 0;

  return (
    <div
      className="primary-animation-stage fraction-subtraction-same-denominator-stage"
      role="group"
      aria-label="同分母分数减法动画；窄屏可用左右方向键查看"
      tabIndex={0}
      data-testid="fraction-subtraction-same-denominator-scroll"
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault();
          event.currentTarget.scrollBy({ left: event.key === 'ArrowLeft' ? -110 : 110, behavior: 'smooth' });
        }
      }}
    >
      {!valid && (
        <p className="fraction-subtraction-same-denominator-error" data-testid="fraction-subtraction-same-denominator-error">
          {invalidMessage}
        </p>
      )}

      <p className="fraction-subtraction-same-denominator-step" data-testid="fraction-subtraction-same-denominator-stage">{stageLabel}</p>
      <p className="sr-only" role="status" aria-live="polite" data-testid="fraction-subtraction-same-denominator-live-status">{liveAnnouncement}</p>
      <svg className="primary-svg fraction-subtraction-same-denominator-svg" viewBox="0 0 700 360" role="img" aria-label={accessibleName}>
        <text x="24" y="29" className="primary-svg-kicker">同分母分数减法 · 每份相同，减去份数</text>
        <text x="24" y="55" className="primary-svg-small">从 b/n 中拿走 a/n；每一份仍是同样大小的 1/n</text>
        <text x="24" y="88" className="primary-svg-label">{stageLabel}</text>

        {valid && (
          <g data-testid="fraction-subtraction-same-denominator-whole" aria-label={`整体分成 ${n} 份`}>
            {Array.from({ length: n }, (_, index) => {
              const isSubtracted = index < a;
              const isRemaining = index >= a && index < b;
              const fill = showDifference
                ? isSubtracted ? '#f2c2be' : isRemaining ? '#bde7dc' : '#f5f7fa'
                : showStartingPart && index < b ? isSubtracted ? '#d9d2ff' : '#bde7dc' : '#f5f7fa';
              return (
                <rect
                  key={index}
                  x={startX + index * cellWidth}
                  y={barY}
                  width={cellWidth}
                  height={barHeight}
                  fill={fill}
                  stroke="#25324b"
                  strokeWidth="2"
                />
              );
            })}
            {Array.from({ length: n }, (_, index) => (
              <text key={`label-${index}`} x={startX + index * cellWidth + cellWidth / 2} y={barY + 50} textAnchor="middle" className="fraction-subtraction-same-denominator-cell-label">{index + 1}</text>
            ))}
          </g>
        )}
        {valid && (
          <text x={startX + barWidth / 2} y={barY - 13} textAnchor="middle" className="primary-svg-label">一个整体 = {n} 份</text>
        )}
        {showStartingPart && valid && (
          <>
            <text x={startX} y="246" textAnchor="start" className="primary-svg-label">起始部分：b = {b} 份</text>
            <text x={startX + barWidth} y="274" textAnchor="end" className="primary-svg-label">减去部分：a = {a} 份</text>
          </>
        )}
        <text x="350" y="318" textAnchor="middle" className="primary-svg-caption" data-testid="fraction-subtraction-same-denominator-formula">
          {valid && showDifference ? `${b}/${n} − ${a}/${n} = ${differenceNumerator}/${n}` : valid ? `起始 ${b}/${n}；减去 ${a}/${n}；分母保持为 ${n}` : '结果暂不显示：请先修正不合法参数'}
        </text>
      </svg>

      <div className="primary-animation-readout" data-testid="fraction-subtraction-same-denominator-readout">
        {valid ? (
          <>
            <span><small>减去部分 a/n</small><strong>{a}/{n}</strong></span>
            <span><small>起始部分 b/n</small><strong>{b}/{n}</strong></span>
            <span><small>相减结果（保留未约分形式）</small><strong>{showDifference ? `${b}/${n} − ${a}/${n} = ${differenceNumerator}/${n}` : '第 3 步显示'}</strong></span>
          </>
        ) : <strong>{invalidMessage} 结果不渲染。</strong>}
      </div>
      <p className="primary-animation-note">分母相同表示每一份大小相同；从 b 份中拿走 a 份，剩下 b−a 份，分母仍为 n。这里保留原始同分母形式，不演示异分母、负结果或约分。</p>
      <span className="sr-only" data-testid="fraction-subtraction-same-denominator-progress">{accessibleName}</span>
    </div>
  );
}
