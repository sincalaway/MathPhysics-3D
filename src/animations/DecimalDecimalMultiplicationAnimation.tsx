import { calculateDecimalDecimalMultiplication } from '../lib/decimalDecimalMultiplication';
import type { AnimationProps } from './types';

function clamp01(value: number): number {
  return Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));
}

export default function DecimalDecimalMultiplicationAnimation({ params, progress }: AnimationProps) {
  const result = calculateDecimalDecimalMultiplication(params);
  const currentProgress = clamp01(progress);
  const areaProgress = clamp01((currentProgress - 0.43) / 0.52);
  const revealedMicroCells = Math.round(result.productTenThousandths * areaProgress);
  const stage = currentProgress < 0.2
    ? '第 1 步：把两个因数看作长方形的边长'
    : currentProgress < 0.45
      ? '第 2 步：按位值确定两条边'
      : currentProgress < 0.75
        ? '第 3 步：数交叠区域里的万分之一小格'
        : '第 4 步：把面积读成小数乘积';
  const alignedInputA = result.precisionMode === 1 || result.precisionMode === 3
    ? `${result.factorAInputText} = ${result.factorAText}`
    : result.factorAText;
  const alignedInputB = result.precisionMode === 2 || result.precisionMode === 3
    ? `${result.factorBInputText} = ${result.factorBText}`
    : result.factorBText;
  const calculation = currentProgress < 0.2
    ? `${result.factorAInputText} × ${result.factorBInputText}`
    : currentProgress < 0.45
      ? `${alignedInputA}；${result.hundredthsA}/100 × ${result.hundredthsB}/100`
      : currentProgress < 0.75
        ? `已显示约 ${revealedMicroCells} 格；目标共 ${result.productTenThousandths} 个万分之一`
        : `${alignedInputA}；${result.hundredthsA}/100 × ${result.hundredthsB}/100 = ${result.productTenThousandths}/10000 = ${result.productText}`;
  const label = result.precisionMode === 1
    ? `小数乘小数面积模型：因数 A 输入 ${result.factorAInputText}，补零为 ${result.factorAText}；因数 B 为 ${result.factorBText}，积为 ${result.productText}；单位正方形中交叠 ${result.productTenThousandths} 个万分之一小格。`
    : result.precisionMode === 2
      ? `小数乘小数面积模型：因数 A 为 ${result.factorAText}；因数 B 输入 ${result.factorBInputText}，补零为 ${result.factorBText}，积为 ${result.productText}；单位正方形中交叠 ${result.productTenThousandths} 个万分之一小格。`
      : result.precisionMode === 3
        ? `小数乘小数面积模型：因数 A 输入 ${result.factorAInputText}，补零为 ${result.factorAText}；因数 B 输入 ${result.factorBInputText}，补零为 ${result.factorBText}，积为 ${result.productText}；单位正方形中交叠 ${result.productTenThousandths} 个万分之一小格。`
    : `小数乘小数面积模型：${result.factorAText} × ${result.factorBText} = ${result.productText}；单位正方形中交叠 ${result.productTenThousandths} 个万分之一小格。`;
  const gridX = 56;
  const gridY = 112;
  const cellSize = 2;
  const gridSize = cellSize * 100;
  const dimensionsVisible = currentProgress >= 0.2;
  const gridLines = Array.from({ length: 99 }, (_, index) => {
    const count = index + 1;
    const offset = count * cellSize;
    const isTenth = count % 10 === 0;
    return (
      <g key={`grid-line-${count}`} className={isTenth ? 'decimal-decimal-grid-major' : 'decimal-decimal-grid-minor'}>
        <line x1={gridX + offset} y1={gridY} x2={gridX + offset} y2={gridY + gridSize} />
        <line x1={gridX} y1={gridY + offset} x2={gridX + gridSize} y2={gridY + offset} />
      </g>
    );
  });

  return (
    <div className="primary-animation-stage decimal-decimal-multiplication-stage">
      <svg className="primary-svg decimal-decimal-multiplication-svg" viewBox="0 0 560 365" role="img" aria-label={label}>
        <text x="25" y="27" className="primary-svg-kicker">小数乘小数 · 百分位面积格模型</text>
        <text x="25" y="51" className="primary-svg-small" data-testid="decimal-decimal-multiplication-stage">{stage}</text>
        <text x="25" y="84" className="primary-svg-label decimal-decimal-equation">
          {result.factorAInputText} × {result.factorBInputText}{currentProgress >= 0.88 ? ` = ${result.productText}` : ''}
        </text>
        <text x={gridX} y="101" className="primary-svg-small">单位正方形：100×100 = 10,000 个万分之一小格</text>

        <g data-testid="decimal-decimal-dimensions" data-width={result.hundredthsA} data-height={result.hundredthsB} opacity={dimensionsVisible ? 1 : 0.18}>
          {result.hundredthsA > 0 && (
            <line x1={gridX} y1={gridY - 4} x2={gridX + result.hundredthsA * cellSize} y2={gridY - 4} className="decimal-decimal-dimension-line" />
          )}
          {result.hundredthsB > 0 && (
            <line x1={gridX - 5} y1={gridY + gridSize} x2={gridX - 5} y2={gridY + gridSize - result.hundredthsB * cellSize} className="decimal-decimal-dimension-line" />
          )}
        </g>
        <g data-testid="decimal-decimal-product-grid" data-filled={revealedMicroCells} data-target={result.productTenThousandths} data-total="10000" aria-hidden="true">
          <rect x={gridX} y={gridY} width={gridSize} height={gridSize} className="decimal-decimal-grid-background" />
          <rect
            x={gridX}
            y={gridY + gridSize - result.hundredthsB * cellSize}
            width={result.hundredthsA * cellSize * areaProgress}
            height={result.hundredthsB * cellSize}
            className="decimal-decimal-area-fill"
          />
          {gridLines}
          <rect x={gridX} y={gridY} width={gridSize} height={gridSize} className="decimal-decimal-grid-outline" />
        </g>
        <text x={gridX} y={gridY + gridSize + 18} className="primary-svg-small">0.00</text>
        <text x={gridX + gridSize} y={gridY + gridSize + 18} textAnchor="end" className="primary-svg-small">1.00</text>
        <text x={gridX + gridSize / 2} y={gridY + gridSize + 34} textAnchor="middle" className="primary-svg-small">横边：{alignedInputA}</text>
        <text x="302" y="127" className="primary-svg-label">纵边：{alignedInputB}</text>
        <text x="302" y="154" className="primary-svg-small">交叠小格：{result.hundredthsA} × {result.hundredthsB} = {result.productTenThousandths}</text>
        <text x="302" y="185" className="primary-svg-small" data-testid="decimal-decimal-multiplication-calculation">{calculation}</text>
        <text x="302" y="221" className="primary-svg-label decimal-decimal-result">面积（乘积）= {result.productText}</text>
        <text x="302" y="247" className="primary-svg-small">{result.productTenThousandths}/10000 平方单位</text>
        <text x="302" y="273" className="primary-svg-small" data-testid="decimal-decimal-multiplication-padding">
          {result.precisionMode === 3 ? <>
            <tspan x="302" dy="0">A 补零：{result.factorAInputText} = {result.factorAText}</tspan>
            <tspan x="302" dy="20">B 补零：{result.factorBInputText} = {result.factorBText}</tspan>
          </> : result.precisionMode === 1 ? `十分位输入补零：${result.factorAInputText} = ${result.factorAText}` : result.precisionMode === 2 ? `B 十分位输入补零：${result.factorBInputText} = ${result.factorBText}` : ''}
        </text>
        <text x="25" y="354" className="primary-svg-small">每格面积是 0.0001 平方单位；因数限 0.00–1.00 作面积图示，不限制乘法公式。</text>
      </svg>
      <div className="primary-animation-readout decimal-decimal-multiplication-readout" data-testid="decimal-decimal-multiplication-readout" aria-live="polite">
        <span><small>{result.precisionMode === 1 || result.precisionMode === 3 ? '因数 A（十分位输入→百分位）' : '因数 A（横边）'}</small><strong>{result.precisionMode === 1 || result.precisionMode === 3 ? `${result.factorAInputText} = ${result.factorAText}` : result.factorAInputText}</strong></span>
        <span><small>{result.precisionMode === 2 || result.precisionMode === 3 ? '因数 B（十分位输入→百分位）' : '因数 B（竖边）'}</small><strong>{result.precisionMode === 2 || result.precisionMode === 3 ? `${result.factorBInputText} = ${result.factorBText}` : result.factorBText}</strong></span>
        <span><small>积（保留四位）</small><strong>{result.productText}</strong></span>
      </div>
      <p className="primary-animation-note">把 1×1 单位正方形每边分成 100 份，共有 10,000 个面积相等的小格；交叠矩形覆盖的万分之一小格数表示乘积。十分位输入按等值百分位补零后定位；面积图是理解乘法的模型，滑块范围不限制一般乘法。</p>
      <span className="sr-only" data-testid="decimal-decimal-multiplication-progress">当前步骤：{stage}；{result.factorAInputText} × {result.factorBText} = {result.productText}；交叠 {result.productTenThousandths} 个万分之一小格。</span>
    </div>
  );
}
