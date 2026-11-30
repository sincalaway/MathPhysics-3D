import { calculateDecimalDecimalMultiplication } from '../lib/decimalDecimalMultiplication';
import type { AnimationProps } from './types';

function clamp01(value: number): number {
  return Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));
}

export default function DecimalDecimalMultiplicationAnimation({ params, progress }: AnimationProps) {
  const result = calculateDecimalDecimalMultiplication(params);
  const currentProgress = clamp01(progress);
  const areaProgress = clamp01((currentProgress - 0.43) / 0.52);
  const targetCells: number[] = [];
  for (let rowFromBottom = 0; rowFromBottom < result.tenthsB; rowFromBottom += 1) {
    for (let column = 0; column < result.tenthsA; column += 1) {
      targetCells.push((9 - rowFromBottom) * 10 + column);
    }
  }
  const revealedCells = Math.round(targetCells.length * areaProgress);
  const visibleCells = new Set(targetCells.slice(0, revealedCells));
  const stage = currentProgress < 0.2
    ? '第 1 步：把两个因数看作长方形的边长'
    : currentProgress < 0.45
      ? '第 2 步：用十分位刻度确定两条边'
      : currentProgress < 0.75
        ? '第 3 步：数交叠区域里的百分之一小格'
        : '第 4 步：把面积读成小数乘积';
  const calculation = currentProgress < 0.2
    ? `${result.factorAText} × ${result.factorBText}`
    : currentProgress < 0.45
      ? `${result.tenthsA}/10 × ${result.tenthsB}/10`
      : currentProgress < 0.75
        ? `已显示 ${revealedCells} 格；目标共 ${result.productHundredths} 个百分之一`
        : `${result.tenthsA}/10 × ${result.tenthsB}/10 = ${result.productHundredths}/100 = ${result.productText}`;
  const label = `小数乘小数面积模型：${result.factorAText} × ${result.factorBText} = ${result.productText}；单位正方形中交叠 ${result.productHundredths} 个百分之一小格，面积为 ${result.productText} 平方单位。`;
  const gridCells = Array.from({ length: 100 }, (_, index) => index);
  const gridX = 56;
  const gridY = 112;
  const cellSize = 20;
  const gridSize = cellSize * 10;
  const dimensionsVisible = currentProgress >= 0.2;

  return (
    <div className="primary-animation-stage decimal-decimal-multiplication-stage">
      <svg className="primary-svg decimal-decimal-multiplication-svg" viewBox="0 0 560 365" role="img" aria-label={label}>
        <text x="25" y="27" className="primary-svg-kicker">小数乘小数 · 10×10 面积格模型</text>
        <text x="25" y="51" className="primary-svg-small" data-testid="decimal-decimal-multiplication-stage">{stage}</text>
        <text x="25" y="84" className="primary-svg-label decimal-decimal-equation">
          {result.factorAText} × {result.factorBText}{currentProgress >= 0.88 ? ` = ${result.productText}` : ''}
        </text>
        <text x={gridX} y="101" className="primary-svg-small">1 × 1 单位正方形：100 个相同面积小格</text>

        <g data-testid="decimal-decimal-dimensions" data-width={result.tenthsA} data-height={result.tenthsB} opacity={dimensionsVisible ? 1 : 0.18}>
          {result.tenthsA > 0 && (
            <line x1={gridX} y1={gridY - 4} x2={gridX + result.tenthsA * cellSize} y2={gridY - 4} className="decimal-decimal-dimension-line" />
          )}
          {result.tenthsB > 0 && (
            <line x1={gridX - 5} y1={gridY + gridSize} x2={gridX - 5} y2={gridY + gridSize - result.tenthsB * cellSize} className="decimal-decimal-dimension-line" />
          )}
        </g>
        <g data-testid="decimal-decimal-product-grid" data-filled={revealedCells} data-target={result.productHundredths} data-total="100" aria-hidden="true">
          {gridCells.map((index) => {
            const column = index % 10;
            const row = Math.floor(index / 10);
            return (
              <rect
                key={`area-cell-${index}`}
                x={gridX + column * cellSize + 0.45}
                y={gridY + row * cellSize + 0.45}
                width={cellSize - 1.1}
                height={cellSize - 1.1}
                rx="1.2"
                className={visibleCells.has(index) ? 'decimal-decimal-cell is-filled' : 'decimal-decimal-cell'}
              />
            );
          })}
        </g>
        <rect x={gridX} y={gridY} width={gridSize} height={gridSize} className="decimal-decimal-grid-outline" />
        <text x={gridX} y={gridY + gridSize + 18} className="primary-svg-small">0.0</text>
        <text x={gridX + gridSize} y={gridY + gridSize + 18} textAnchor="end" className="primary-svg-small">1.0</text>
        <text x={gridX + gridSize / 2} y={gridY + gridSize + 34} textAnchor="middle" className="primary-svg-small">横边：{result.factorAText} 单位</text>
        <text x="302" y="127" className="primary-svg-label">纵边：{result.factorBText} 单位</text>
        <text x="302" y="154" className="primary-svg-small">交叠小格：{result.tenthsA} × {result.tenthsB} = {result.productHundredths}</text>
        <text x="302" y="185" className="primary-svg-small" data-testid="decimal-decimal-multiplication-calculation">{calculation}</text>
        <text x="302" y="221" className="primary-svg-label decimal-decimal-result">面积（乘积）= {result.productText}</text>
        <text x="302" y="247" className="primary-svg-small">{result.productHundredths}/100 平方单位</text>
        <text x="25" y="354" className="primary-svg-small">每格面积是 0.01 平方单位；滑块只选十分位示例，不限制一般小数乘法。</text>
      </svg>
      <div className="primary-animation-readout decimal-decimal-multiplication-readout" data-testid="decimal-decimal-multiplication-readout" aria-live="polite">
        <span><small>因数 A（横边）</small><strong>{result.factorAText}</strong></span>
        <span><small>因数 B（竖边）</small><strong>{result.factorBText}</strong></span>
        <span><small>积（保留两位）</small><strong>{result.productText}</strong></span>
      </div>
      <p className="primary-animation-note">把 1×1 单位正方形每边平均分成 10 份，交叠矩形中的小格数表示百分之一面积。示例 0.4×0.6 覆盖 24 格，所以积为 24/100=0.24。面积图是理解乘法的模型，因数范围不是乘法公式的限制。</p>
      <span className="sr-only" data-testid="decimal-decimal-multiplication-progress">当前步骤：{stage}；{result.factorAText} × {result.factorBText} = {result.productText}；交叠 {result.productHundredths} 个百分之一小格。</span>
    </div>
  );
}
