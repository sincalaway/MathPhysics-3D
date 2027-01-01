import { getFractionMultiplicationArea } from '../data/primary-math/fraction-multiplication-area.model';
import type { AnimationProps } from './types';

const DEFAULTS = { numeratorA: 2, denominatorA: 3, numeratorB: 3, denominatorB: 5 };
const RECT_X = 265;
const RECT_Y = 140;
const RECT_SIZE = 230;

function getStage(progress: number, valid: boolean, numeratorA: number, denominatorA: number, numeratorB: number, denominatorB: number) {
  if (!valid) {
    const index = progress < 0.34 ? 1 : progress < 0.67 ? 2 : 3;
    return { index, title: '参数无效，请把两个因数都调整为正真分数' };
  }
  if (progress < 0.34) {
    return { index: 1, title: `沿宽度把整体分成 ${denominatorB} 份，先取 ${numeratorB} 份` };
  }
  if (progress < 0.67) {
    return { index: 2, title: `再沿高度分成 ${denominatorA} 份，取 ${numeratorA} 份并数出重叠格` };
  }
  return { index: 3, title: '用重叠小格数作分子、总小格数作分母，再约成最简分数' };
}

export function FractionMultiplicationAreaAnimation({ params, progress }: AnimationProps) {
  const numeratorA = params.numeratorA ?? DEFAULTS.numeratorA;
  const denominatorA = params.denominatorA ?? DEFAULTS.denominatorA;
  const numeratorB = params.numeratorB ?? DEFAULTS.numeratorB;
  const denominatorB = params.denominatorB ?? DEFAULTS.denominatorB;
  const model = getFractionMultiplicationArea(numeratorA, denominatorA, numeratorB, denominatorB);
  const valid = model !== null;
  const normalizedProgress = Math.max(0, Math.min(1, Number.isFinite(progress) ? progress : 0));
  const stage = getStage(normalizedProgress, valid, numeratorA, denominatorA, numeratorB, denominatorB);
  const showCrossSection = stage.index >= 2 && valid;
  const showResult = stage.index >= 3 && valid;
  const invalidMessage = `参数无效：需要 1≤a<b≤12 且 1≤c<d≤12 的整数；当前为 ${numeratorA}/${denominatorA} × ${numeratorB}/${denominatorB}。请调整外层参数。`;
  const stageLabel = `第 ${stage.index} 步：${stage.title}`;
  const accessibleName = model
    ? `分数乘法矩形面积图。因数 A 为 ${numeratorA}/${denominatorA}，因数 B 为 ${numeratorB}/${denominatorB}。${showCrossSection ? `总格数 ${model.totalCellCount}，重叠格数 ${model.overlapCellCount}，面积分数 ${model.productNumerator}/${model.productDenominator}。` : ''}${showResult ? `约分后为 ${model.simplifiedNumerator}/${model.simplifiedDenominator}。` : ''}${stageLabel}。`
    : `分数乘法矩形面积图。${invalidMessage}${stageLabel}。`;
  const cellWidth = model ? RECT_SIZE / denominatorB : 0;
  const cellHeight = model ? RECT_SIZE / denominatorA : 0;
  const equation = model
    ? `${numeratorA}/${denominatorA} × ${numeratorB}/${denominatorB} = ${model.productNumerator}/${model.productDenominator} = ${model.simplifiedNumerator}/${model.simplifiedDenominator}`
    : '';

  return (
    <div
      className="primary-animation-stage fraction-multiplication-area-stage"
      role="group"
      aria-label="分数乘法矩形面积动画；窄屏可用左右方向键查看"
      tabIndex={0}
      data-testid="fraction-multiplication-area-scroll"
      onKeyDown={(event) => {
        if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
          event.preventDefault();
          event.currentTarget.scrollBy({ left: event.key === 'ArrowLeft' ? -110 : 110, behavior: 'smooth' });
        }
      }}
    >
      {!valid && <p className="fraction-simplification-error" data-testid="fraction-multiplication-area-error">{invalidMessage}</p>}
      <p className="fraction-simplification-step" data-testid="fraction-multiplication-area-stage">{stageLabel}</p>
      <p className="sr-only" role="status" aria-live="polite" data-testid="fraction-multiplication-area-live-status">第 {stage.index} 步。参数{valid ? '合法' : '不合法'}。</p>
      <svg className="primary-svg fraction-multiplication-area-svg" viewBox="0 0 760 430" role="img" aria-label={accessibleName}>
        <text x="24" y="28" className="primary-svg-kicker">分数乘法 · 矩形面积模型</text>
        <text x="24" y="53" className="primary-svg-small">一个因数表示高度，另一个因数表示宽度；交叉部分就是乘积面积</text>
        <text x="24" y="81" className="primary-svg-label">{stageLabel}</text>
        {model && (
          <>
            <text x="24" y="103" className="primary-svg-small" data-testid="fraction-multiplication-area-instructions">
              {showCrossSection
                ? `宽取 ${numeratorB}/${denominatorB}，高取 ${numeratorA}/${denominatorA}；深色重叠格占整个矩形的比例`
                : `先沿宽度平均分成 ${denominatorB} 份，取其中 ${numeratorB} 份，表示 ${numeratorB}/${denominatorB}`}
            </text>
            <text x={RECT_X + RECT_SIZE / 2} y="130" textAnchor="middle" className="primary-svg-small">宽度：B={numeratorB}/{denominatorB}</text>
            <text x={RECT_X - 14} y={RECT_Y + RECT_SIZE / 2} textAnchor="end" className="primary-svg-small">高度：A={numeratorA}/{denominatorA}</text>
            {showCrossSection
              ? Array.from({ length: model.totalCellCount }, (_, index) => {
                  const row = Math.floor(index / denominatorB);
                  const column = index % denominatorB;
                  const inA = row < numeratorA;
                  const inB = column < numeratorB;
                  const overlap = inA && inB;
                  const fill = overlap ? '#168a6b' : inA ? '#f1d27a' : inB ? '#8fcaf0' : '#f5f7fa';
                  return (
                    <rect
                      key={`cell-${row}-${column}`}
                      data-testid="fraction-multiplication-area-cell"
                      data-selected-a={inA}
                      data-selected-b={inB}
                      data-overlap={overlap}
                      x={RECT_X + column * cellWidth}
                      y={RECT_Y + row * cellHeight}
                      width={cellWidth}
                      height={cellHeight}
                      fill={fill}
                      stroke="#25324b"
                      strokeWidth="1"
                    />
                  );
                })
              : Array.from({ length: denominatorB }, (_, column) => (
                  <rect
                    key={`column-${column}`}
                    data-testid={column === 0 ? 'fraction-multiplication-area-bands' : undefined}
                    x={RECT_X + column * cellWidth}
                    y={RECT_Y}
                    width={cellWidth}
                    height={RECT_SIZE}
                    fill={column < numeratorB ? '#8fcaf0' : '#f5f7fa'}
                    stroke="#25324b"
                    strokeWidth="1.2"
                  />
                ))}
            {showCrossSection && (
              <g data-testid="fraction-multiplication-area-grid-counts">
                <text x="24" y="378" className="primary-svg-label" data-testid="fraction-multiplication-area-operation">
                  重叠小格 {model.overlapCellCount} 个 ÷ 总小格 {model.totalCellCount} 个 = {model.productNumerator}/{model.productDenominator}
                </text>
                <text x="24" y="400" className="primary-svg-small">
                  {showResult
                    ? model.greatestCommonDivisor > 1
                      ? `分子、分母同除最大公因数 ${model.greatestCommonDivisor}，得到最简分数 ${model.simplifiedNumerator}/${model.simplifiedDenominator}`
                      : `最大公因数为 1，${model.simplifiedNumerator}/${model.simplifiedDenominator} 已是最简分数`
                    : '横向与纵向分割后，每个小格等大；数深色交叉区域'}
                </text>
              </g>
            )}
          </>
        )}
        <text x="380" y="423" textAnchor="middle" className="primary-svg-caption" data-testid="fraction-multiplication-area-formula">
          {model ? showResult ? equation : showCrossSection ? `${model.overlapCellCount}/${model.totalCellCount} 个小格表示乘积面积` : `先表示第二个因数：${numeratorB}/${denominatorB}` : '结果暂不显示：请先修正不合法参数'}
        </text>
      </svg>

      <div className="primary-animation-readout" data-testid="fraction-multiplication-area-readout">
        {model ? (
          <>
            <span><small>因数 A（高度）</small><strong>{numeratorA}/{denominatorA}</strong></span>
            <span><small>因数 B（宽度）</small><strong>{numeratorB}/{denominatorB}</strong></span>
            <span><small>乘积最简形式</small><strong>{showResult ? `${model.simplifiedNumerator}/${model.simplifiedDenominator}` : '第 3 步显示'}</strong></span>
          </>
        ) : <strong>{invalidMessage} 结果不渲染。</strong>}
      </div>
      <p className="primary-animation-note">矩形被分成 b×d 个等大小格，a×c 个格位于两个因数表示区域的交叉处，所以乘积为 ac/bd，再把分子、分母同除最大公因数约分。交互分母 2–12 只是动画范围。本专题不处理零分数、假分数、带分数、整数因子或分数除法。</p>
      <span className="sr-only" data-testid="fraction-multiplication-area-accessible-description">{accessibleName}</span>
    </div>
  );
}
