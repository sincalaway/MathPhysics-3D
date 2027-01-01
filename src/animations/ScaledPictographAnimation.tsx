import { calculateScaledPictograph } from '../lib/scaledPictograph';
import type { AnimationProps } from './types';

const ROW_BASELINES = [150, 192, 234, 276];
const STAR_POINTS = '0,-11 2.7,-3.5 10.9,-3.5 4.2,1.3 6.8,9.8 0,4.7 -6.8,9.8 -4.2,1.3 -10.9,-3.5 -2.7,-3.5';
const SYMBOL_SPACING = 34;

function clamp01(value: number): number {
  return Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));
}

export default function ScaledPictographAnimation({ params, progress }: AnimationProps) {
  const result = calculateScaledPictograph(params);
  const currentProgress = clamp01(progress);
  const totalSymbols = result.categories.reduce((total, category) => total + category.symbolCount, 0);
  const symbolProgress = clamp01((currentProgress - 0.14) / 0.66);
  const revealedSymbols = Math.floor(symbolProgress * totalSymbols);
  const valuesVisible = currentProgress >= 0.82;
  const stage = currentProgress < 0.14
    ? '第 1 步：先读图例单位'
    : currentProgress < 0.82
      ? '第 2 步：逐类数完整星形'
      : currentProgress < 0.96
        ? '第 3 步：图标数乘单位值'
        : '第 4 步：比较分类数量';
  const moreLabel = result.mostCategories.join('、');
  const lessLabel = result.leastCategories.join('、');
  const chartLabel = `四类别象形统计图。每个完整星形代表 ${result.keyUnit} 票。${result.categories.map((category) => `${category.label} ${category.symbolCount} 个完整星形，${category.value} 票`).join('；')}。${moreLabel}比${lessLabel}多 ${result.difference} 票。`;
  let symbolOffset = 0;

  return (
    <div className="primary-animation-stage scaled-pictograph-stage">
      <svg className="primary-svg scaled-pictograph-svg" viewBox="0 0 500 330" role="img" aria-label={chartLabel}>
        <text x="22" y="26" className="primary-svg-kicker">象形统计图 · 先看图例再读数量</text>
        <text x="22" y="48" className="primary-svg-small">固定示例：四类水果的投票数；每个完整图标代表相同票数</text>
        <text x="22" y="73" className="primary-svg-label" data-testid="scaled-pictograph-stage">{stage}</text>

        <rect x="22" y="88" width="244" height="35" rx="8" className="scaled-pictograph-legend-box" />
        <text x="38" y="111" className="primary-svg-label scaled-pictograph-legend">图例：每个完整 ★ 代表 {result.keyUnit} 票</text>
        <text x="350" y="111" textAnchor="middle" className="primary-svg-small">读出总票数</text>

        {result.categories.map((category, index) => {
          const baseline = ROW_BASELINES[index];
          const offset = symbolOffset;
          symbolOffset += category.symbolCount;
          return (
            <g key={category.key} data-testid="scaled-pictograph-row" data-category={category.label} data-value={category.value}>
              <text x="28" y={baseline + 5} className="primary-svg-label">{category.label}</text>
              {Array.from({ length: category.symbolCount }, (_, symbolIndex) => {
                const globalIndex = offset + symbolIndex;
                const revealed = globalIndex < revealedSymbols;
                return (
                  <polygon
                    key={`${category.key}-${symbolIndex}`}
                    points={STAR_POINTS}
                    transform={`translate(${150 + symbolIndex * SYMBOL_SPACING} ${baseline})`}
                    className="scaled-pictograph-star"
                    fill={category.color}
                    opacity={revealed ? 1 : 0.16}
                    data-testid="scaled-pictograph-symbol"
                    data-category={category.label}
                    data-revealed={revealed}
                  />
                );
              })}
              <text x="350" y={baseline + 5} textAnchor="middle" className="primary-svg-label scaled-pictograph-value">
                {valuesVisible ? `${category.value} 票` : '—'}
              </text>
            </g>
          );
        })}
        <text x="250" y="316" textAnchor="middle" className="primary-svg-small">每个 ★ 都表示相同数量；只计完整图标</text>
      </svg>

      <div className="primary-animation-readout scaled-pictograph-readout" data-testid="scaled-pictograph-readout" aria-live="polite">
        {result.categories.map(({ key, label, value }) => (
          <span key={key}><small>{label}</small><strong>{value} 票</strong></span>
        ))}
      </div>
      <p className="scaled-pictograph-comparison" data-testid="scaled-pictograph-comparison">{moreLabel}比{lessLabel}多 {result.difference} 票。</p>
      <p className="primary-animation-note">四类与每类的完整星形数固定；滑块只改变图例中每个星形代表的票数。此示例不含半图标，也不代表真实调查。</p>
      <span className="sr-only" data-testid="scaled-pictograph-progress">当前步骤：{stage}；图例：每个完整星形代表 {result.keyUnit} 票；{result.categories.map(({ label, symbolCount, value }) => `${label} ${symbolCount} 个星形，共 ${value} 票`).join('；')}；{moreLabel}比{lessLabel}多 {result.difference} 票。</span>
    </div>
  );
}
