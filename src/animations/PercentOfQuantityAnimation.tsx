import { calculatePercentOfQuantity, formatQuantity } from '../lib/percentOfQuantity';
import type { AnimationProps } from './types';

function integerParam(value: number | undefined, fallback: number, min: number, max: number, step = 1): number {
  const candidate = Number.isFinite(value) ? Math.round(value as number / step) * step : fallback;
  return Math.max(min, Math.min(max, candidate));
}

function normalized(value: number): number {
  return Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));
}

export default function PercentOfQuantityAnimation({ params, progress }: AnimationProps) {
  const whole = integerParam(params.whole, 60, 10, 100, 10);
  const percent = integerParam(params.percent, 30, 0, 100, 10);
  const targetGroups = percent / 10;
  const currentGroups = Math.floor(targetGroups * normalized(progress));
  const currentPercent = currentGroups * 10;
  const target = calculatePercentOfQuantity(whole, percent);
  const current = calculatePercentOfQuantity(whole, currentPercent);
  const groupQuantity = whole / 10;
  const stage = normalized(progress) < 0.25
    ? '第一步：把整体量平均分成 10 组'
    : normalized(progress) < 1
      ? `第二步：选中 ${currentGroups} 组，即 ${currentPercent}%`
      : `完成：${percent}% 的整体量是 ${formatQuantity(target.part)}`;
  const label = `求一个数量的百分之几：整体量 ${whole}；目标 ${percent}%；当前选中 ${currentGroups} 组即 ${currentPercent}%；当前部分量 ${formatQuantity(current.part)}；目标部分量 ${formatQuantity(target.part)}`;

  return (
    <div className="primary-animation-stage">
      <svg className="primary-svg percent-of-quantity-svg" viewBox="0 0 760 500" role="img" aria-label={label}>
        <text x="38" y="30" className="primary-svg-kicker">求一个数量的百分之几 · 十等分模型</text>
        <text x="38" y="57" className="primary-svg-small">部分量 = 整体量 × 百分数；整体量作单位 1，百分数是无单位比值</text>
        <text x="38" y="91" className="primary-svg-label" data-testid="percent-of-quantity-stage">{stage}</text>
        <g transform="translate(38 125)" aria-label="整体量平均分成十个相等的组">
          {Array.from({ length: 10 }, (_, index) => {
            const selected = index < currentGroups;
            return (
              <g key={`quantity-group-${index}`} data-testid="quantity-group" data-selected={selected}>
                <rect x={index * 69} y="0" width="60" height="115" rx="8" fill={selected ? '#70d8c0' : 'rgba(255,255,255,.06)'} stroke={selected ? '#b9f2e5' : 'rgba(255,255,255,.28)'} strokeWidth="2" />
                <text x={index * 69 + 30} y="53" textAnchor="middle" className="primary-svg-label" style={{ fill: selected ? '#12332e' : '#e6f0f5', fontSize: 19, fontWeight: 700 }}>{formatQuantity(groupQuantity)}</text>
                <text x={index * 69 + 30} y="83" textAnchor="middle" className="primary-svg-small" style={{ fill: selected ? '#12332e' : '#b1c0cd' }}>第 {index + 1} 组</text>
              </g>
            );
          })}
        </g>
        <text x="38" y="278" className="primary-svg-small">每组 = {formatQuantity(whole)} ÷ 10 = {formatQuantity(groupQuantity)}（与整体量同单位）</text>
        <text x="38" y="315" className="primary-svg-label">当前：{currentGroups} 组 = {currentPercent}% · {formatQuantity(current.part)}</text>
        <text x="38" y="350" className="primary-svg-label">目标：{targetGroups} 组 = {percent}% · {formatQuantity(target.part)}</text>
        <text x="38" y="399" className="primary-svg-small">{formatQuantity(target.part)} = {formatQuantity(whole)} × {percent}% = {formatQuantity(whole)} × {target.decimalPercent}</text>
        <text x="38" y="432" className="primary-svg-small">0% 得 0；100% 得整个整体量；百分率不带单位，结果与整体量同单位</text>
        <text x="38" y="465" className="primary-svg-small">本模型滑块按十等分显示，不能限制数学关系；例如 80 的 25% = 20</text>
      </svg>
      <div className="primary-animation-readout" data-testid="percent-of-quantity-readout" aria-live="polite">
        <span>整体量<strong>{formatQuantity(whole)}</strong></span>
        <span>每组<strong>{formatQuantity(groupQuantity)}</strong></span>
        <span>当前选中<strong>{currentGroups} 组 / {currentPercent}%</strong></span>
        <span>当前部分量<strong>{formatQuantity(current.part)}</strong></span>
        <span>目标<strong>{percent}% = {formatQuantity(target.part)}</strong></span>
      </div>
      <p className="primary-animation-note">整体量作为单位 1；百分数表示“每 100 份中的多少份”，是无单位的比值；部分量与整体量使用相同单位。动画只用十个相等的组帮助观察，完整公式也适用于 25% 等非整十百分率。</p>
      <span className="sr-only" data-testid="percent-of-quantity-progress">当前步骤：{stage}；当前选中 {currentGroups} 组、{currentPercent}%；当前部分量 {formatQuantity(current.part)}；目标 {percent}%、{formatQuantity(target.part)}。</span>
    </div>
  );
}
