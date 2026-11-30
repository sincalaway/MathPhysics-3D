import { calculateDecimalIntegerMultiplication } from '../lib/decimalIntegerMultiplication';
import type { AnimationProps } from './types';

function clamp01(value: number): number {
  return Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));
}

export default function DecimalIntegerMultiplicationAnimation({ params, progress }: AnimationProps) {
  const result = calculateDecimalIntegerMultiplication(params);
  const currentProgress = clamp01(progress);
  const groupProgress = clamp01((currentProgress - 0.12) / 0.36);
  const revealedGroups = currentProgress >= 0.48
    ? result.multiplier
    : Math.floor(result.multiplier * groupProgress + 1e-9);
  const modelProgress = clamp01((currentProgress - 0.48) / 0.48);
  const revealedHundredths = Math.round(result.productHundredths * modelProgress);
  const visibleWholeUnits = Math.floor(revealedHundredths / 100);
  const visibleRemainderHundredths = revealedHundredths % 100;
  const repeatedExpression = result.multiplier === 0
    ? '没有重复组'
    : Array.from({ length: result.multiplier }, () => result.multiplicandText).join(' + ');
  const stage = currentProgress < 0.2
    ? '第 1 步：把小数写成百分之一的个数'
    : currentProgress < 0.48
      ? '第 2 步：按整数乘法数出重复的组'
      : currentProgress < 0.76
        ? '第 3 步：每 10 个百分之一合成 1 个十分之一'
        : '第 4 步：每 100 个百分之一合成 1 个整体';
  const calculation = currentProgress < 0.24
    ? `${result.multiplicandText} = ${result.multiplicandHundredths} 个百分之一`
    : currentProgress < 0.52
      ? `${result.multiplier} 组：${repeatedExpression}`
      : currentProgress < 0.8
        ? `${result.multiplicandHundredths} × ${result.multiplier} = ${result.productHundredths} 个百分之一`
        : `${result.productHundredths}/100 = ${result.productText}`;
  const label = `小数乘整数模型：${result.multiplicandText} × ${result.multiplier} = ${result.productText}；${result.multiplicandText} 表示 ${result.multiplicandHundredths} 个百分之一，重复 ${result.multiplier} 组，共 ${result.productHundredths} 个百分之一，即 ${result.wholeUnits} 个整单位和 ${result.remainderHundredths} 个百分之一。`;
  const gridCells = Array.from({ length: 100 }, (_, index) => index);
  const shownWholeUnits = Math.min(visibleWholeUnits, 8);
  const unitTiles = Array.from({ length: shownWholeUnits }, (_, index) => index);
  const cellSize = 7.4;
  const gridX = 356;
  const gridY = 252;

  return (
    <div className="primary-animation-stage decimal-integer-multiplication-stage">
      <svg className="primary-svg decimal-integer-multiplication-svg" viewBox="0 0 560 400" role="img" aria-label={label}>
        <text x="28" y="28" className="primary-svg-kicker">小数乘整数 · 先数百分之一，再重组位值</text>
        <text x="28" y="55" className="primary-svg-small" data-testid="decimal-integer-multiplication-stage">{stage}</text>
        <text x="28" y="88" className="primary-svg-label decimal-integer-multiplication-equation">
          {result.multiplicandText} × {result.multiplier}{currentProgress >= 0.88 ? ` = ${result.productText}` : ''}
        </text>
        <text x="28" y="111" className="primary-svg-small" data-testid="decimal-integer-precision-note">
          {result.precisionMode === 1 ? `十分位补 0：${result.wholePart}.${result.tenths} = ${result.multiplicandText}；每格代表 0.01` : '每格代表 0.01；重复加法与乘法表示同一组数'}
        </text>

        {result.multiplier === 0 ? (
          <text x="28" y="148" className="primary-svg-small">乘数为 0，没有重复组，积为 0.00。</text>
        ) : (
          <g aria-hidden="true">
            {Array.from({ length: result.multiplier }, (_, index) => {
              const x = 27 + index * 58;
              const active = index < revealedGroups;
              return (
                <g key={`group-${index}`} opacity={active ? 1 : 0.22} data-testid="decimal-integer-repeated-group">
                  <rect x={x} y="127" width="43" height="29" rx="7" className="decimal-integer-group-chip" />
                  <text x={x + 21.5} y="147" textAnchor="middle" className="primary-svg-small">{result.multiplicandText}</text>
                  {index > 0 && <text x={x - 11} y="147" textAnchor="middle" className="primary-svg-label decimal-integer-plus">+</text>}
                </g>
              );
            })}
          </g>
        )}

        <text x="28" y="188" className="primary-svg-label decimal-integer-calculation" data-testid="decimal-integer-multiplication-calculation">{calculation}</text>
        <text x="28" y="215" className="primary-svg-small">整单位（每个单位 = 1.00）</text>
        {visibleWholeUnits === 0 ? (
          <text x="28" y="250" className="primary-svg-small">尚未凑成 1 个整体</text>
        ) : (
          <g data-testid="decimal-integer-whole-units" data-count={visibleWholeUnits} data-shown={shownWholeUnits}>
            {unitTiles.map((unit) => {
              const x = 28 + (unit % 4) * 48;
              const y = 228 + Math.floor(unit / 4) * 32;
              return (
                <g key={`whole-${unit}`}>
                  <rect x={x} y={y} width="41" height="25" rx="5" className="decimal-integer-whole-tile" />
                  <text x={x + 20.5} y={y + 17} textAnchor="middle" className="primary-svg-small">1.00</text>
                </g>
              );
            })}
            {visibleWholeUnits > shownWholeUnits && (
              <text x="28" y="303" className="primary-svg-small" data-testid="decimal-integer-whole-unit-overflow">
                共 {visibleWholeUnits} 个整单位（示出 {shownWholeUnits} 个，另有 {visibleWholeUnits - shownWholeUnits} 个）
              </text>
            )}
          </g>
        )}

        <text x={gridX} y="215" className="primary-svg-small">剩余百分之一（10 × 10 格）</text>
        <g data-testid="decimal-integer-product-grid" data-filled={visibleRemainderHundredths} data-total={result.remainderHundredths} aria-hidden="true">
          {gridCells.map((index) => {
            const x = gridX + (index % 10) * cellSize;
            const y = gridY + Math.floor(index / 10) * cellSize;
            return (
              <rect
                key={`hundredth-${index}`}
                x={x}
                y={y}
                width={cellSize - 0.7}
                height={cellSize - 0.7}
                rx="0.8"
                className={index < visibleRemainderHundredths ? 'decimal-integer-hundredth is-filled' : 'decimal-integer-hundredth'}
              />
            );
          })}
        </g>
        <text x="28" y="348" className="primary-svg-small">当前合计：{revealedHundredths} 个百分之一 = {visibleWholeUnits} 个整单位 + {visibleRemainderHundredths} 个百分之一</text>
        <text x="28" y="374" className="primary-svg-small">结果保留两位小数；滑块范围只为演示，不限制其他小数乘整数计算。</text>
      </svg>
      <div className="primary-animation-readout decimal-integer-multiplication-readout" data-testid="decimal-integer-multiplication-readout" aria-live="polite">
        <span><small>小数因数</small><strong>{result.multiplicandText}</strong></span>
        <span><small>整数因数</small><strong>{result.multiplier}</strong></span>
        <span><small>总百分之一数</small><strong>{result.productHundredths}</strong></span>
        <span><small>积（保留两位）</small><strong>{result.productText}</strong></span>
      </div>
      <p className="primary-animation-note">先把小数看成整数个百分之一，再做整数乘法；10 个百分之一是 1 个十分之一，100 个百分之一是 1 个整体。{result.precisionMode === 1 ? '十分位模式将当前小数的百分位补 0 后计算。' : ''}本演示只选 0.00–9.99 乘 0–9 的非负整数；它是位值模型示例，不是公式的定义域限制。</p>
      <span className="sr-only" data-testid="decimal-integer-multiplication-progress">当前步骤：{stage}；{result.multiplicandText} × {result.multiplier} = {result.productText}；总计 {result.productHundredths} 个百分之一。</span>
    </div>
  );
}
