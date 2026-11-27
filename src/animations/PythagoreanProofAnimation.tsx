import type { AnimationProps } from './types';

const format = (value: number) => Number.isInteger(value) ? String(value) : Number(value.toFixed(2)).toString();

export default function PythagoreanProofAnimation({ params, progress }: AnimationProps) {
  const a = params.legA ?? 3;
  const b = params.legB ?? 4;
  const c = Math.hypot(a, b);
  const a2 = a * a;
  const b2 = b * b;
  const c2 = a2 + b2;
  const side = a + b;
  const scale = 216 / side;
  const originX = 204;
  const originY = 22;
  const point = (x: number, y: number) => `${originX + x * scale},${originY + y * scale}`;
  const showAreas = progress >= 0.24;
  const showDecomposition = progress >= 0.52;
  const showConclusion = progress >= 0.78;
  const step = showConclusion ? 4 : showDecomposition ? 3 : showAreas ? 2 : 1;
  const areaEquation = `(${format(a)} + ${format(b)})² = 4 · (${format(a)} × ${format(b)} ÷ 2) + ${format(c)}²`;
  const numericEquation = `${format(side * side)} = ${format(4 * (a * b / 2))} + ${format(c2)}`;
  const conclusion = `${format(a2)} + ${format(b2)} = ${format(c2)}`;
  const ariaLabel = `直角边 ${format(a)} 厘米和 ${format(b)} 厘米，斜边 ${format(c)} 厘米；${showConclusion ? `勾股定理 ${conclusion}` : showDecomposition ? areaEquation : '四个全等直角三角形围成中央正方形'}`;

  return (
    <div className="junior-animation-stage pythagorean-animation-stage">
      <svg className="junior-svg pythagorean-svg" viewBox="0 0 640 365" role="img" aria-label={ariaLabel}>
        <text x="320" y="17" textAnchor="middle" className="junior-svg-kicker">四个全等直角三角形放入边长 a + b 的大正方形</text>
        <rect x={originX} y={originY} width="216" height="216" className="pythagorean-outer" />
        <polygon points={[point(0, 0), point(a, 0), point(0, b)].join(' ')} className="pythagorean-triangle" />
        <polygon points={[point(side, 0), point(side - b, 0), point(side, a)].join(' ')} className="pythagorean-triangle" />
        <polygon points={[point(side, side), point(side - a, side), point(side, side - b)].join(' ')} className="pythagorean-triangle" />
        <polygon points={[point(0, side), point(b, side), point(0, side - a)].join(' ')} className="pythagorean-triangle" />
        <polygon points={[point(a, 0), point(side, a), point(side - a, side), point(0, side - b)].join(' ')} className={showAreas ? 'pythagorean-center is-visible' : 'pythagorean-center'} />
        <text x={originX + 108} y={originY - 5} textAnchor="middle" className="junior-svg-small">a + b = {format(side)} cm</text>
        <text x={originX + 16} y={originY + 19} className="junior-svg-small">a={format(a)}</text>
        <text x={originX + 4} y={originY + 128} className="junior-svg-small">b={format(b)}</text>
        <text x={originX + 110} y={originY + 117} textAnchor="middle" className="pythagorean-center-label">{showAreas ? `c² = ${format(c2)}` : '斜边 c'}</text>
        <text x="320" y="267" textAnchor="middle" className="junior-svg-step">{showConclusion ? '展开并消去相同项，得到勾股定理' : showDecomposition ? '同一个大正方形的面积有两种算法' : showAreas ? '中央小正方形边长是斜边 c' : '先观察四个全等直角三角形的拼放'}</text>
        <text x="320" y="291" textAnchor="middle" className="junior-svg-equation">{showConclusion ? `a² + b² = c²   ·   ${conclusion}` : showDecomposition ? areaEquation : '大正方形面积 = 4 个三角形面积 + 中央正方形面积'}</text>
        {showDecomposition && <text x="320" y="314" textAnchor="middle" className="junior-svg-caption">{numericEquation}</text>}
        {showConclusion && <text x="320" y="337" textAnchor="middle" className="junior-svg-caption">{format(a2)} + {format(b2)} = {format(c2)}；斜边长度 c = {format(c)} cm</text>}
      </svg>
      <div className="junior-animation-readout" aria-live="polite">
        <span>直角边平方<strong>a² = {format(a2)} cm²</strong></span>
        <span>直角边平方<strong>b² = {format(b2)} cm²</strong></span>
        <span>斜边平方<strong>c² = a² + b² = {format(c2)} cm²</strong></span>
      </div>
      <p className="junior-animation-note">拼图证明仅适用于直角三角形；c 是斜边，面积读数采用 cm²。当前边长参数为正整数。</p>
      <span className="sr-only">步骤 {step} / 4</span>
    </div>
  );
}
