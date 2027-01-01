import { getSameDenominatorFractionAddition } from '../data/primary-math/fraction-addition-same-denominator.model';
import type { AnimationProps } from './types';

const DEFAULTS = { n: 8, a: 3, b: 2 };

function fractionText(numerator: number, denominator: number): string {
  return `${numerator}/${denominator}`;
}

export function FractionAdditionSameDenominatorAnimation({ params, progress }: AnimationProps) {
  const n = params.n === undefined ? DEFAULTS.n : params.n;
  const a = params.a === undefined ? DEFAULTS.a : params.a;
  const b = params.b === undefined ? DEFAULTS.b : params.b;
  const model = getSameDenominatorFractionAddition(a, b, n);
  const valid = model !== null;
  const normalizedProgress = Math.max(0, Math.min(1, Number.isFinite(progress) ? progress : 0));
  const stage = normalizedProgress < 0.34
    ? { index: 1, title: `同一个整体平均分成 n=${n} 份` }
    : normalizedProgress < 0.67
      ? { index: 2, title: `标出 a=${a} 份和 b=${b} 份` }
      : { index: 3, title: '合并两组，得到和' };
  const showGroups = stage.index >= 2;
  const showFormula = stage.index >= 3;
  const stageLabel = `第 ${stage.index} 步：${stage.title}`;
  const invalidMessage = `参数不合法：需要 n 在 2 到 12 之间，a、b 为非负整数，且 a+b≤n；当前为 n=${n}，a=${a}，b=${b}。请调整外层参数。`;
  const liveAnnouncement = `第 ${stage.index} 步。参数${valid ? '合法' : '不合法'}。`;
  const accessibleName = valid
    ? `同分母分数加法图。一个整体平均分成 ${n} 份，标出 ${a} 份和 ${b} 份。${showFormula ? `${fractionText(a, n)} 加 ${fractionText(b, n)} 等于 ${fractionText(a + b, n)}。` : ''}${stageLabel}。`
    : `同分母分数加法图。${invalidMessage}${stageLabel}。`;

  const cellWidth = 52;
  const startX = 34;
  const barY = 132;
  const barHeight = 84;
  const barWidth = valid ? n * cellWidth : 0;
  const resultNumerator = model?.sumNumerator ?? 0;

  return (
    <div
      className="primary-animation-stage fraction-addition-same-denominator-stage"
      role="group"
      aria-label="同分母分数加法动画；窄屏可用左右方向键查看"
      tabIndex={0}
      data-testid="fraction-addition-same-denominator-scroll"
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault();
          event.currentTarget.scrollBy({ left: event.key === 'ArrowLeft' ? -110 : 110, behavior: 'smooth' });
        }
      }}
    >
      {!valid && (
        <p className="fraction-addition-same-denominator-error" data-testid="fraction-addition-same-denominator-error">
          {invalidMessage}
        </p>
      )}

      <p className="fraction-addition-same-denominator-step" data-testid="fraction-addition-same-denominator-stage">{stageLabel}</p>
      <p className="sr-only" role="status" aria-live="polite" data-testid="fraction-addition-same-denominator-live-status">{liveAnnouncement}</p>
      <svg className="primary-svg fraction-addition-same-denominator-svg" viewBox="0 0 700 360" role="img" aria-label={accessibleName}>
        <text x="24" y="29" className="primary-svg-kicker">同分母分数加法 · 分母相同，份数相加</text>
        <text x="24" y="55" className="primary-svg-small">同一个整体平均分成 n 份；不把整体切成更多份</text>
        <text x="24" y="88" className="primary-svg-label">{stageLabel}</text>

        {valid && (
          <g data-testid="fraction-addition-same-denominator-whole" aria-label={`整体分成 ${n} 份`}>
            {Array.from({ length: n }, (_, index) => {
              const isA = index < a;
              const active = showGroups && (isA || (index >= a && index < a + b));
              return (
                <rect
                  key={index}
                  x={startX + index * cellWidth}
                  y={barY}
                  width={cellWidth}
                  height={barHeight}
                  fill={active ? (isA ? '#bde7dc' : '#d9d2ff') : '#f5f7fa'}
                  stroke="#25324b"
                  strokeWidth="2"
                />
              );
            })}
            {Array.from({ length: n }, (_, index) => (
              <text key={`label-${index}`} x={startX + index * cellWidth + cellWidth / 2} y={barY + 50} textAnchor="middle" className="fraction-addition-same-denominator-cell-label">{index + 1}</text>
            ))}
          </g>
        )}
        {valid && (
          <text x={startX + barWidth / 2} y={barY - 13} textAnchor="middle" className="primary-svg-label">一个整体 = {n} 份</text>
        )}
        {showGroups && valid && (
          <>
            <text x={startX} y="246" textAnchor="start" className="primary-svg-label">第一组：a = {a} 份</text>
            <text x={startX + barWidth} y="274" textAnchor="end" className="primary-svg-label">第二组：b = {b} 份</text>
          </>
        )}
        <text x="350" y="318" textAnchor="middle" className="primary-svg-caption" data-testid="fraction-addition-same-denominator-formula">
          {valid && showFormula ? `${a}/${n} + ${b}/${n} = ${resultNumerator}/${n}` : valid ? `同一整体的每份大小相同：${a}/${n} 与 ${b}/${n}` : '结果暂不显示：请先修正不合法参数'}
        </text>
      </svg>

      <div className="primary-animation-readout" data-testid="fraction-addition-same-denominator-readout">
        {valid ? (
          <>
            <span><small>第一组</small><strong>{a}/{n}</strong></span>
            <span><small>第二组</small><strong>{b}/{n}</strong></span>
            <span><small>合并结果（保留未约分形式）</small><strong>{showFormula ? `${a}/${n} + ${b}/${n} = ${resultNumerator}/${n}` : '第 3 步显示'}</strong></span>
          </>
        ) : <strong>{invalidMessage} 结果不渲染。</strong>}
      </div>
      <p className="primary-animation-note">分母相同表示每一份大小相同，所以只把分子代表的份数相加；这里保留未约分的形式（例如 8/8），不演示异分母、通分或约分。</p>
      <span className="sr-only" data-testid="fraction-addition-same-denominator-progress">{accessibleName}</span>
    </div>
  );
}
