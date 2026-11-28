import { calculateWholeFromPercent, formatWholeQuantity } from '../lib/wholeFromPercent';
import type { AnimationProps } from './types';

const steppedParam = (value: number | undefined, fallback: number, min: number, max: number) => {
  const candidate = Number.isFinite(value) ? Math.round((value as number) / 10) * 10 : fallback;
  return Math.max(min, Math.min(max, candidate));
};

const clamp = (value: number) => Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));

export default function WholeFromPercentAnimation({ params, progress }: AnimationProps) {
  const part = steppedParam(params.part, 30, 10, 100);
  const percent = steppedParam(params.percent, 50, 10, 200);
  const result = calculateWholeFromPercent(part, percent);
  const p = clamp(progress);
  const wholeText = formatWholeQuantity(result.whole);
  const resultOperator = wholeText.startsWith('≈') ? '≈' : '=';
  const wholeDigits = wholeText.replace(/^≈/, '');
  const stage = p < 0.25
    ? `第一步：已知 A=${part} kg，p=${percent}%`
    : p < 0.5
      ? `第二步：把 p% 化为小数 ${result.decimalPercent}`
      : p < 0.75
        ? `第三步：用 A ÷ (p/100) 求整体量`
        : p < 1
          ? `第四步：代入 ${part} ÷ ${result.decimalPercent}`
          : `完成：基准量 N ${resultOperator} ${wholeDigits} kg`;
  const partVisible = p >= 0;
  const decimalVisible = p >= 0.25;
  const divisionVisible = p >= 0.5;
  const wholeVisible = p >= 1;
  const maxValue = Math.max(part, result.whole);
  const partWidth = (part / maxValue) * 284;
  const wholeWidth = (result.whole / maxValue) * 284 * (wholeVisible ? 1 : 0);
  const accessible = `已知比较量与百分率反求基准量，${part} 千克是基准量的 ${percent}%，${decimalVisible ? `百分率小数为 ${result.decimalPercent}；` : ''}${divisionVisible ? `计算式为 ${part} 除以 ${result.decimalPercent}；` : ''}${wholeVisible ? `基准量为 ${wholeText} 千克；` : ''}当前步骤：${stage}`;
  return <div className="primary-animation-stage">
    <svg className="primary-svg whole-from-percent-svg" viewBox="0 0 360 330" role="img" aria-label={accessible}>
      <text x="15" y="25" className="percent-change-heading" data-testid="whole-percent-stage">{stage}</text>
      <text x="15" y="57" className="percent-change-label">已知比较量 A（kg）</text>
      <text x="345" y="57" textAnchor="end" className="percent-change-value">{part} kg</text>
      <rect x="15" y="66" width="284" height="28" rx="5" fill="rgba(255,255,255,.06)" stroke="rgba(255,255,255,.24)" />
      {partVisible && <rect data-testid="whole-percent-part-fill" x="15" y="66" width={partWidth} height="28" rx="5" fill="#70d8c0" />}
      <text x="15" y="125" className="percent-change-label">反求基准量 N（同一数量刻度）</text>
      {wholeVisible && <text x="345" y="125" textAnchor="end" className="percent-change-value">{wholeText} kg</text>}
      <rect x="15" y="134" width="284" height="28" rx="5" fill="rgba(255,255,255,.06)" stroke="rgba(255,255,255,.24)" />
      {wholeVisible && <rect data-testid="whole-percent-whole-fill" x="15" y="134" width={wholeWidth} height="28" rx="5" fill="#8ec5ff" />}
      <text x="15" y="195" className="percent-change-label">计算过程</text>
      <text x="15" y="225" className="percent-change-value" data-testid="whole-percent-formula">{decimalVisible ? `p/100 = ${percent} ÷ 100 = ${result.decimalPercent}` : '等待把百分率化为小数'}</text>
      <text x="15" y="255" className="percent-change-value" data-testid="whole-percent-division">{divisionVisible ? `${part} ÷ ${result.decimalPercent}${wholeVisible ? ` ${resultOperator} ${wholeDigits} kg` : ''}` : '等待除法计算'}</text>
      <text x="15" y="295" className="percent-change-caption">两条横条采用相同数量刻度。</text>
      <text x="15" y="315" className="percent-change-caption">p&gt;100% 时，A 是比较量，不表示严格子集。</text>
    </svg>
    <div className="primary-animation-readout" data-testid="whole-percent-readout">
      <span>已知 A<strong>{part} kg</strong></span>
      <span>p/100<strong>{decimalVisible ? result.decimalPercent : '待换算'}</strong></span>
      <span>A ÷ (p/100)<strong>{divisionVisible ? `${part} ÷ ${result.decimalPercent}` : '待计算'}</strong></span>
      <span>基准量 N<strong>{wholeVisible ? `${wholeText} kg` : '待求'}</strong></span>
    </div>
    <p className="primary-animation-note">应用范围：A 与 N 必须是同单位的连续数量（本动画用 kg）；需要舍入时使用“≈”。p&gt;100% 时，A 是相对于基准的比较量，而非严格子集。</p>
    <span className="sr-only" data-testid="whole-percent-progress">当前步骤：{stage}</span>
  </div>;
}
