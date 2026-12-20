import { computeJuniorSimilarTriangleProportions } from '../lib/juniorSimilarTriangleProportions';
import type { AnimationProps } from './types';

const W = 900;
const H = 460;
const PIXELS_PER_CM = 50;
const SMALL = { aX: 70, bX: 270, baseY: 285, topY: 135 };
const LARGE = { dX: 430, baseY: 385 };

export default function JuniorSimilarTriangleProportionsAnimation({ params, progress }: AnimationProps) {
  const requestedNumerator = params.scaleNumerator;
  const scaleNumerator = Number.isSafeInteger(requestedNumerator) && requestedNumerator >= 1 && requestedNumerator <= 4
    ? requestedNumerator
    : 3;
  const state = computeJuniorSimilarTriangleProportions(scaleNumerator);
  const largeEX = LARGE.dX + PIXELS_PER_CM * state.largeSides.de;
  const largeFY = LARGE.baseY - PIXELS_PER_CM * state.largeSides.ef;
  const step = progress < 1 / 3 ? 1 : progress < 2 / 3 ? 2 : 3;
  const stepText = step === 1
    ? '第 1 步：已知 △ABC ∼ △DEF，顶点顺序给出对应关系 A↔D、B↔E、C↔F。'
    : step === 2
      ? '第 2 步：对应边成比例，AB/DE = BC/EF = AC/DF。'
      : `第 3 步：${state.ratioEquation}；${state.crossMultiplication}；${state.solution}。`;
  const imageLabel = `已知相似三角形 ABC 与 DEF，放大比例 λ=${state.scaleLabel}；AB=4 cm 对应 DE=${state.largeSideLabels.de} cm，BC=3 cm 对应 EF=x=${state.largeSideLabels.ef} cm，AC=5 cm 对应 DF=${state.largeSideLabels.df} cm。`;

  return (
    <div className="junior-animation-stage junior-similar-triangle-proportions-stage" data-testid="junior-similar-triangle-proportions-stage" role="region" aria-label="相似三角形对应边比例演示区，可横向滚动查看" tabIndex={0}>
      <svg className="junior-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={imageLabel}>
        <title>{imageLabel}</title>
        <text x="30" y="28" className="junior-svg-kicker">相似三角形 · 对应边比例</text>
        <text x="30" y="52" className="junior-svg-small">给定 △ABC ∼ △DEF；相似比 λ={state.scaleLabel}（小三角形到大三角形）</text>
        <text x="35" y="88" className="junior-svg-caption">△ABC</text>
        <text x="470" y="88" className="junior-svg-caption">△DEF</text>
        <path d={`M ${SMALL.aX} ${SMALL.baseY} L ${SMALL.bX} ${SMALL.baseY} L ${SMALL.bX} ${SMALL.topY} Z`} fill="rgba(96,165,250,.08)" stroke="#60a5fa" strokeWidth="4" strokeLinejoin="round" />
        <path d={`M ${LARGE.dX} ${LARGE.baseY} L ${largeEX} ${LARGE.baseY} L ${largeEX} ${largeFY} Z`} fill="rgba(96,165,250,.08)" stroke="#60a5fa" strokeWidth="4" strokeLinejoin="round" />
        <line x1={SMALL.aX} y1={SMALL.baseY} x2={SMALL.bX} y2={SMALL.baseY} stroke="#60a5fa" strokeWidth="6" />
        <line x1={SMALL.bX} y1={SMALL.baseY} x2={SMALL.bX} y2={SMALL.topY} stroke="#fbbf24" strokeWidth="6" />
        <line x1={LARGE.dX} y1={LARGE.baseY} x2={largeEX} y2={LARGE.baseY} stroke="#60a5fa" strokeWidth="6" />
        <line x1={largeEX} y1={LARGE.baseY} x2={largeEX} y2={largeFY} stroke="#fbbf24" strokeWidth="6" />
        <path d={`M ${SMALL.bX - 14} ${SMALL.baseY} L ${SMALL.bX - 14} ${SMALL.baseY - 14} L ${SMALL.bX} ${SMALL.baseY - 14}`} fill="none" stroke="#b1c0cd" strokeWidth="2" />
        <path d={`M ${largeEX - 14} ${LARGE.baseY} L ${largeEX - 14} ${LARGE.baseY - 14} L ${largeEX} ${LARGE.baseY - 14}`} fill="none" stroke="#b1c0cd" strokeWidth="2" />
        <text x={(SMALL.aX + SMALL.bX) / 2 - 10} y={SMALL.baseY + 28} className="junior-svg-equation">AB=4 cm</text>
        <text x={SMALL.bX + 14} y={(SMALL.baseY + SMALL.topY) / 2} className="junior-svg-equation">BC=3 cm</text>
        <text x={(SMALL.aX + SMALL.bX) / 2 - 48} y={(SMALL.baseY + SMALL.topY) / 2 - 8} className="junior-svg-small">AC=5 cm</text>
        <text x={(LARGE.dX + largeEX) / 2 - 28} y={LARGE.baseY + 28} className="junior-svg-equation">DE={state.largeSideLabels.de} cm</text>
        <text x={largeEX + 13} y={(LARGE.baseY + largeFY) / 2} className="junior-svg-equation">EF=x={state.largeSideLabels.ef} cm</text>
        <text x={(LARGE.dX + largeEX) / 2 - 48} y={(LARGE.baseY + largeFY) / 2 - 8} className="junior-svg-small">DF={state.largeSideLabels.df} cm</text>
        <text x="450" y="438" textAnchor="middle" className="junior-svg-caption">图形按同一比例缩放；高亮边 BC 与 EF 是一组对应边</text>
      </svg>
      <div className="junior-animation-readout" data-testid="junior-similar-triangle-proportions-readout">
        <span>相似比<strong>λ = {state.scaleLabel}</strong></span>
        <span>比例式<strong>{state.ratioEquation}</strong></span>
        <span>未知边<strong>EF = {state.xLabel} cm</strong></span>
      </div>
      <p className="junior-animation-note" data-testid="junior-similar-triangle-proportions-step">{stepText}</p>
      <p className="junior-animation-note">比例控件只列出 1/2、1、3/2、2 的有限示例；题目已给两三角形相似及对应顺序，不在此演示相似判定。讲解进度只切换步骤，不表示时间。</p>
    </div>
  );
}
