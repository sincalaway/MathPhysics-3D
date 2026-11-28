import { calculatePercentRate, formatPercentRate, formatRateFraction } from '../lib/percentRate';
import type { AnimationProps } from './types';

const scaleStart = 124;
const scaleWidth = 580;
const scaleEndPercent = 400;

function integerParam(value: number | undefined, fallback: number, min: number, max: number, step = 1): number {
  const candidate = Number.isFinite(value) ? Math.round((value as number) / step) * step : fallback;
  return Math.max(min, Math.min(max, candidate));
}

function normalized(value: number): number {
  return Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));
}

export default function PercentRateAnimation({ params, progress }: AnimationProps) {
  const reference = integerParam(params.reference, 60, 50, 100, 10);
  const compared = integerParam(params.compared, 40, 0, 200, 10);
  const result = calculatePercentRate(compared, reference);
  const fraction = formatRateFraction(compared, reference);
  const percentText = formatPercentRate(result.percent);
  const currentProgress = normalized(progress);
  const comparisonReveal = Math.max(0, Math.min(1, (currentProgress - 0.25) / 0.25));
  const targetWidth = scaleWidth * Math.min(scaleEndPercent, result.percent) / scaleEndPercent;
  const currentWidth = targetWidth * comparisonReveal;
  const stage = currentProgress < 0.25
    ? `第一步：把基准量 ${reference} 看作 100%`
    : currentProgress < 0.5
      ? '第二步：在百分率刻度上定位比较量'
    : currentProgress < 0.75
      ? `第三步：比较量 ÷ 基准量 = ${compared}/${reference} = ${fraction}`
        : currentProgress < 1
          ? '第四步：把比值乘 100%，换成百分数'
          : `完成：${compared} 是 ${reference} 的 ${percentText}`;
  const accessibleLabel = `一个数是另一个数的百分之几：基准量 ${reference} 对应 100%；比较量 ${compared}；比值 ${compared}/${reference}=${fraction}；目标百分率 ${percentText}；当前步骤：${stage}`;
  const currentComparedLabel = currentProgress >= 0.5 ? String(compared) : '定位中';
  const currentRatioLabel = currentProgress >= 0.5 ? fraction : '待求';
  const currentPercentLabel = currentProgress >= 1 ? percentText : '待换算';

  return (
    <div className="primary-animation-stage">
      <svg className="primary-svg percent-rate-svg" viewBox="0 0 760 500" role="img" aria-label={accessibleLabel}>
        <text x="38" y="31" className="primary-svg-kicker">一个数是另一个数的百分之几 · 百分率刻度</text>
        <text x="38" y="59" className="primary-svg-small">百分率 = 比较量 ÷ 基准量 × 100%（基准量 N &gt; 0）</text>
        <text x="38" y="94" className="primary-svg-label" data-testid="percent-rate-stage">{stage}</text>
        <text x={scaleStart} y="128" className="primary-svg-small">刻度：每一个 100% 都等于一个基准量 N</text>

        <g aria-label="百分率刻度，范围为 0% 到 400%">
          <line x1={scaleStart} y1="151" x2={scaleStart + scaleWidth} y2="151" stroke="rgba(255,255,255,.55)" strokeWidth="2" />
          {Array.from({ length: 41 }, (_, index) => {
            const percent = index * 10;
            const x = scaleStart + scaleWidth * percent / scaleEndPercent;
            const major = percent % 100 === 0;
            return (
              <line
                key={`rate-tick-${percent}`}
                data-testid="percent-rate-tick"
                x1={x}
                y1={major ? 143 : 147}
                x2={x}
                y2={major ? 160 : 155}
                stroke={major ? '#f0c36a' : 'rgba(255,255,255,.38)'}
                strokeWidth={major ? 2 : 1}
              />
            );
          })}
          {[0, 100, 200, 300, 400].map((percent) => (
            <text key={`rate-label-${percent}`} x={scaleStart + scaleWidth * percent / scaleEndPercent} y="177" textAnchor="middle" className="primary-svg-small">{percent}%</text>
          ))}
        </g>

        <text x="39" y="211" className="primary-svg-label">基准 N</text>
        <rect x={scaleStart} y="185" width={scaleWidth} height="38" rx="7" fill="rgba(255,255,255,.06)" stroke="rgba(255,255,255,.24)" />
        <rect x={scaleStart} y="185" width={scaleWidth / 4} height="38" rx="7" fill="#70d8c0" />
        <text x={scaleStart + scaleWidth / 8} y="210" textAnchor="middle" style={{ fill: '#12332e', fontSize: 15, fontWeight: 700 }}>N={reference} · 100%</text>

        <text x="39" y="276" className="primary-svg-label">比较 A</text>
        <rect x={scaleStart} y="250" width={scaleWidth} height="38" rx="7" fill="rgba(255,255,255,.06)" stroke="rgba(255,255,255,.24)" />
        <rect data-testid="percent-rate-comparison-fill" x={scaleStart} y="250" width={currentWidth} height="38" rx="7" fill="#f0c36a" />
        {currentWidth > 42 && (
          <text x={scaleStart + currentWidth / 2} y="276" textAnchor="middle" style={{ fill: '#34260c', fontSize: 15, fontWeight: 700 }}>A={compared}</text>
        )}
        {currentWidth <= 42 && currentProgress >= 0.5 && (
          <text x={scaleStart + currentWidth + 8} y="276" className="primary-svg-small">A={compared}</text>
        )}
        {currentProgress < 0.5 && <text x={scaleStart + 8} y="276" className="primary-svg-small">等待定位 A</text>}

        <text x="38" y="324" className="primary-svg-small">A 与 N 使用相同单位；A 可以小于、等于或大于 N，因此百分率可以超过 100%。</text>
        <text x="38" y="363" className="primary-svg-label">比值 A/N：{currentProgress >= 0.75 ? `${compared}/${reference} = ${fraction}` : '先比较 A 与 N'}</text>
        <text x="38" y="400" className="primary-svg-label">百分率：{currentProgress >= 1 ? percentText : '比值 × 100%'}</text>
        <text x="38" y="445" className="primary-svg-small">默认例：40 ÷ 60 = 2/3；百分数小数需舍入时用“≈”标明近似。</text>
        <text x="38" y="473" className="primary-svg-small">本动画只演示非负数量；滑块范围 0–400% 是模型选择，不限制公式。</text>
      </svg>

      <div className="primary-animation-readout" data-testid="percent-rate-readout" aria-live="polite">
        <span>基准量<strong>{reference} = 100%</strong></span>
        <span>比较量<strong>{currentComparedLabel}</strong></span>
        <span>比值 A/N<strong>{currentRatioLabel}</strong></span>
        <span>百分率<strong>{currentPercentLabel}</strong></span>
      </div>
      <p className="primary-animation-note">先把基准量 N 看作 100%，再计算 A÷N 并乘 100%。同单位是比较数量的前提；若小数结果不能有限写出，百分数读数保留两位小数并标“≈”。</p>
      <span className="sr-only" data-testid="percent-rate-progress">当前步骤：{stage}；基准量 {reference} 对应 100%；比较量 {currentComparedLabel}；比值 {currentRatioLabel}；百分率 {currentPercentLabel}。</span>
    </div>
  );
}
