import { calculatePercentChange, formatPercentChange } from '../lib/percentChange';
import type { AnimationProps } from './types';

const integerParam = (value: number | undefined, fallback: number, min: number, max: number) => {
  const candidate = Number.isFinite(value) ? Math.round((value as number) / 10) * 10 : fallback;
  return Math.max(min, Math.min(max, candidate));
};
const clamp = (value: number) => Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));

export default function PercentChangeAnimation({ params, progress }: AnimationProps) {
  const original = integerParam(params.original, 60, 20, 100);
  const next = integerParam(params.next, 90, 0, 200);
  const result = calculatePercentChange(next, original);
  const p = clamp(progress);
  const stage = p < 0.25 ? `第一步：确认原量 O=${original}` : p < 0.5 ? `第二步：读出新量 N=${next}` : p < 0.75 ? `第三步：变化量 |N−O|=${result.change}` : p < 1 ? `第四步：按原量求变化率` : `完成：${result.direction}${formatPercentChange(result.rate)}`;
  const reveal = clamp((p - 0.25) / 0.5);
  const differenceReveal = clamp((p - 0.5) / 0.25);
  const scale = 1.42; // 三条横条使用同一数量刻度，最长 200 对应 284。
  const accessible = `百分比增加与减少：原量 O ${original}；${p >= 0.25 ? `新量 N ${next}；` : ''}${p >= 0.5 ? `${result.direction}；变化量 ${result.change}；` : ''}${p >= 1 ? `变化率 ${formatPercentChange(result.rate)}；` : ''}当前步骤：${stage}`;
  return <div className="primary-animation-stage">
    <svg className="primary-svg percent-change-svg" viewBox="0 0 360 340" role="img" aria-label={accessible}>
      <text x="15" y="25" className="percent-change-heading" data-testid="percent-change-stage">{stage}</text>
      <text x="15" y="57" className="percent-change-label">原量 O（比较基准，记为 100%）</text>
      <rect x="15" y="66" width="284" height="28" rx="5" fill="rgba(255,255,255,.06)" stroke="rgba(255,255,255,.24)" />
      <rect data-testid="percent-change-original-fill" x="15" y="66" width={original * scale} height="28" rx="5" fill="#70d8c0" />
      <text x="305" y="85" className="percent-change-value">{original}</text>
      <text x="15" y="125" className="percent-change-label">新量 N</text>
      <rect x="15" y="134" width="284" height="28" rx="5" fill="rgba(255,255,255,.06)" stroke="rgba(255,255,255,.24)" />
      <rect data-testid="percent-change-next-fill" x="15" y="134" width={next * scale * reveal} height="28" rx="5" fill={result.direction === '减少' ? '#f0c36a' : '#8ec5ff'} />
      {p >= 0.25 && <text x="305" y="153" className="percent-change-value">{next}</text>}
      <text x="15" y="193" className="percent-change-label">变化量 |N−O|</text>
      <rect x="15" y="202" width="284" height="28" rx="5" fill="rgba(255,255,255,.06)" stroke="rgba(255,255,255,.24)" />
      <rect data-testid="percent-change-difference-fill" x="15" y="202" width={result.change * scale * differenceReveal} height="28" rx="5" fill="#c99cf4" />
      {p >= 0.5 && <text x="305" y="221" className="percent-change-value">{result.change}</text>}
      <text x="15" y="270" className="percent-change-label">变化率（以原量 O 作分母）</text>
      <text x="15" y="300" className="percent-change-value">{p >= 0.75 ? `${result.change} ÷ ${original} × 100%${p >= 1 ? ` = ${formatPercentChange(result.rate)}` : ''}` : '等待计算'}</text>
      <text x="15" y="327" className="percent-change-caption">横条长度使用同一数量刻度，并非百分比刻度。</text>
    </svg>
    <div className="primary-animation-readout" data-testid="percent-change-readout">
      <span>原量 O<strong>{original}</strong></span><span>新量 N<strong>{p >= 0.25 ? next : '待读出'}</strong></span><span>变化量<strong>{p >= 0.5 ? result.change : '待求'}</strong></span><span>变化率<strong>{p >= 1 ? formatPercentChange(result.rate) : '待计算'}</strong></span>
    </div>
    <p className="primary-animation-note">先判增加、减少或不变，再求 |N−O|，最后始终除以原量 O。需要舍入时保留至多两位小数并标“≈”。</p>
    <span className="sr-only" data-testid="percent-change-progress">当前步骤：{stage}</span>
  </div>;
}
