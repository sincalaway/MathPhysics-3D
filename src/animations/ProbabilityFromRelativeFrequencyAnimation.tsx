import { estimateProbabilityFromRelativeFrequency } from '../lib/probabilityFromRelativeFrequency';
import type { AnimationProps } from './types';

function clamp01(value: number): number {
  return Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));
}

function stepFor(progress: number): { index: number; title: string } {
  if (progress < 0.25) return { index: 1, title: '读出这份记录中的 m 和 n' };
  if (progress < 0.5) return { index: 2, title: '把事件出现次数放在前面' };
  if (progress < 0.75) return { index: 3, title: '写出相对频率 m/n' };
  return { index: 4, title: '换成小数与百分数，并说明是估计' };
}

export default function ProbabilityFromRelativeFrequencyAnimation({ params, progress }: AnimationProps) {
  const m = params.m ?? 13;
  const n = params.n ?? 20;
  const estimate = estimateProbabilityFromRelativeFrequency(m, n);
  const step = stepFor(clamp01(progress));
  const chartLabel = estimate.valid
    ? `有限记录数量示意：事件出现 m=${m} 次，总次数 n=${n} 次；相对频率 ${estimate.rawFractionLabel}，约分后 ${estimate.simplifiedFractionLabel}，小数 ${estimate.decimalLabel}，百分数 ${estimate.percentLabel}。方格只表示输入的计数，不生成随机记录。`
    : `输入无效：m=${String(m)}，n=${String(n)}。${estimate.error}当前未计算概率估计。`;

  return (
    <div className="primary-animation-stage relative-frequency-stage">
      <p className="relative-frequency-step" data-testid="relative-frequency-stage">第 {step.index} 步：{step.title}</p>
      <svg className="primary-svg relative-frequency-svg" viewBox="0 0 560 238" role="img" aria-label={chartLabel}>
        <text x="22" y="27" className="primary-svg-kicker">相对频率 · 一份有限记录的概率估计</text>
        <text x="22" y="49" className="primary-svg-small">方格按输入的 m、n 展示数量；不生成随机试验或下一次结果</text>
        {estimate.valid ? (
          <>
            <g data-testid="relative-frequency-record">
              {Array.from({ length: estimate.n }, (_, index) => {
                const occurred = index < estimate.m;
                const x = 24 + (index % 10) * 51;
                const y = 68 + Math.floor(index / 10) * 46;
                return (
                  <g key={index} data-testid="relative-frequency-trial" data-event-occurred={occurred ? 'true' : 'false'}>
                    <rect className={`relative-frequency-cell ${occurred ? 'is-event' : 'is-no-event'}`} x={x} y={y} width="42" height="32" rx="6" />
                    <text className="relative-frequency-cell-label" x={x + 21} y={y + 21}>{occurred ? '发' : '未'}</text>
                  </g>
                );
              })}
            </g>
            <text x="24" y="174" className="primary-svg-label" data-testid="relative-frequency-svg-count">m={estimate.m} 次发生 / n={estimate.n} 次记录</text>
            <g transform="translate(24 193)">
              <rect className="relative-frequency-cell is-event" width="18" height="16" rx="3" />
              <text x="26" y="13" className="primary-svg-small">事件发生</text>
              <rect className="relative-frequency-cell is-no-event" x="140" width="18" height="16" rx="3" />
              <text x="166" y="13" className="primary-svg-small">事件未发生</text>
              <text x="326" y="13" className="primary-svg-small">方格不表示原始试验顺序</text>
            </g>
          </>
        ) : (
          <text x="24" y="110" className="relative-frequency-error" data-testid="relative-frequency-svg-error">{estimate.error}当前未计算估计值。</text>
        )}
      </svg>

      <div className="primary-animation-readout relative-frequency-readout" aria-live="polite">
        <span><small>事件出现次数 m</small><strong data-testid="relative-frequency-m">{m}</strong></span>
        <span><small>试验总次数 n</small><strong data-testid="relative-frequency-n">{n}</strong></span>
        <span><small>原始频率 m/n</small><strong data-testid="relative-frequency-raw">{estimate.valid ? estimate.rawFractionLabel : '—'}</strong></span>
        <span><small>约分后分数</small><strong data-testid="relative-frequency-fraction">{estimate.valid ? estimate.simplifiedFractionLabel : '—'}</strong></span>
        <span><small>小数</small><strong data-testid="relative-frequency-decimal">{estimate.valid ? estimate.decimalLabel : '—'}</strong></span>
        <span><small>百分数</small><strong data-testid="relative-frequency-percent">{estimate.valid ? estimate.percentLabel : '—'}</strong></span>
      </div>

      {estimate.valid ? (
        <p className="relative-frequency-interpretation" data-testid="relative-frequency-interpretation">
          这份有限记录的事件相对频率为 {estimate.rawFractionLabel}，可作为概率估计；它不等于已知的真实概率，也不保证未来频率稳定或收敛。
        </p>
      ) : (
        <p className="relative-frequency-warning" role="alert" data-testid="relative-frequency-warning">
          {estimate.error}当前未计算概率估计。
        </p>
      )}
      <span className="sr-only" data-testid="relative-frequency-progress">第 {step.index} 步，共 4 步：{step.title}；讲解进度只切换内容，不表示随机过程或真实时间。</span>
    </div>
  );
}
