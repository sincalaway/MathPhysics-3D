import { quadraticModel, quadraticValue } from '../lib/quadratic';
import type { AnimationProps } from './types';

const WIDTH = 720;
const HEIGHT = 420;
const PAD = 42;
const MIN = -5;
const MAX = 5;
const mapX = (value: number) => PAD + ((value - MIN) / (MAX - MIN)) * (WIDTH - PAD * 2);
const mapY = (value: number) => HEIGHT - PAD - ((value - MIN) / (MAX - MIN)) * (HEIGHT - PAD * 2);
const inWindow = (value: number) => value >= MIN && value <= MAX;
const format = (value: number) => Number.isInteger(value) ? String(value) : value.toFixed(2).replace(/0+$/, '').replace(/\.$/, '');

export default function QuadraticFunctionAnimation({ params, progress }: AnimationProps) {
  const a = params.a ?? 1;
  const b = params.b ?? 0;
  const c = params.c ?? 0;
  const model = quadraticModel(a, b, c);
  const points = Array.from({ length: 121 }, (_, index) => MIN + (MAX - MIN) * index / 120)
    .map((x) => `${mapX(x)},${mapY(quadraticValue(a, b, c, x))}`)
    .join(' ');
  const currentX = MIN + (MAX - MIN) * progress;
  const currentY = quadraticValue(a, b, c, currentX);
  const currentVisible = inWindow(currentY);
  const symmetricX = model.classification === 'quadratic' && model.axisOfSymmetry !== null
    ? 2 * model.axisOfSymmetry - currentX
    : null;
  const symmetricY = symmetricX === null ? null : quadraticValue(a, b, c, symmetricX);
  const symmetricPairVisible = symmetricX !== null && inWindow(symmetricX) && inWindow(symmetricY ?? NaN);
  const stage = progress < 0.25 ? '先读出方程与开口方向' : progress < 0.5 ? '再定位顶点和对称轴' : progress < 0.75 ? '观察对称关系：成对点关于对称轴等距' : '最后判断与 x 轴的交点';
  const classificationText = model.classification === 'quadratic' ? '二次函数' : model.classification === 'linear' ? 'a = 0，退化为一次函数' : 'a = b = 0，退化为常值函数';
  const rootsText = model.classification === 'quadratic'
    ? model.realRoots.length === 0 ? '无实数零点' : model.realRoots.length === 1 ? `一个实数零点 x = ${format(model.realRoots[0])}` : `两个实数零点 x = ${format(model.realRoots[0])}，${format(model.realRoots[1])}`
    : model.classification === 'linear' ? `一个实数零点 x = ${format(model.realRoots[0])}` : model.rootSet === 'all-real' ? '所有实数都是零点' : '没有实数零点';
  const yInterceptText = inWindow(c) ? `y轴截距 (0, ${format(c)})` : `y轴截距 (0, ${format(c)}) 超出图窗`;
  const offWindowFeatures = [
    model.vertex && (!inWindow(model.vertex.x) || !inWindow(model.vertex.y)) ? `顶点 (${format(model.vertex.x)}, ${format(model.vertex.y)}) 超出图窗` : '',
    ...model.realRoots.filter((root) => !inWindow(root)).map((root) => `零点 x = ${format(root)} 超出图窗`),
  ].filter(Boolean).join('；');

  return (
    <div className="graph-stage">
      <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} role="img" aria-label={`${classificationText} y 等于 ${format(a)}x² 加 ${format(b)}x 加 ${format(c)}；图窗 x 从 -5 到 5、y 从 -5 到 5；${yInterceptText}；${rootsText}`}>
        <defs>
          <pattern id="quadratic-grid" width={(WIDTH - PAD * 2) / 10} height={(HEIGHT - PAD * 2) / 10} patternUnits="userSpaceOnUse" x={PAD} y={PAD}><path d={`M ${(WIDTH - PAD * 2) / 10} 0 L 0 0 0 ${(HEIGHT - PAD * 2) / 10}`} fill="none" stroke="var(--grid-line)" strokeWidth="1" /></pattern>
          <clipPath id="quadratic-plot-clip"><rect x={PAD} y={PAD} width={WIDTH - PAD * 2} height={HEIGHT - PAD * 2} /></clipPath>
          <linearGradient id="quadratic-line" x1="0" x2="1"><stop offset="0%" stopColor="#62c6ff" /><stop offset="100%" stopColor="#b875ff" /></linearGradient>
        </defs>
        <rect x={PAD} y={PAD} width={WIDTH - PAD * 2} height={HEIGHT - PAD * 2} fill="url(#quadratic-grid)" />
        <line x1={mapX(MIN)} y1={mapY(0)} x2={mapX(MAX)} y2={mapY(0)} className="graph-axis" />
        <line x1={mapX(0)} y1={mapY(MAX)} x2={mapX(0)} y2={mapY(MIN)} className="graph-axis" />
        {model.axisOfSymmetry !== null && inWindow(model.axisOfSymmetry) && <line x1={mapX(model.axisOfSymmetry)} y1={mapY(MAX)} x2={mapX(model.axisOfSymmetry)} y2={mapY(MIN)} className="graph-guide" />}
        <polyline points={points} fill="none" stroke="url(#quadratic-line)" strokeWidth="4" strokeLinecap="round" clipPath="url(#quadratic-plot-clip)" />
        {model.vertex && inWindow(model.vertex.x) && inWindow(model.vertex.y) && <circle cx={mapX(model.vertex.x)} cy={mapY(model.vertex.y)} r="8" className="graph-point" />}
        {model.realRoots.map((root) => inWindow(root) && <circle key={root} cx={mapX(root)} cy={mapY(0)} r="6" fill="#78e0b5" stroke="#111d2c" strokeWidth="3" />)}
        {inWindow(c) && <circle cx={mapX(0)} cy={mapY(c)} r="6" fill="#f0c66f" stroke="#111d2c" strokeWidth="3" />}
        {currentVisible && <circle cx={mapX(currentX)} cy={mapY(currentY)} r="5" fill="#f0c66f" />}
        {symmetricPairVisible && <circle cx={mapX(symmetricX!)} cy={mapY(symmetricY!)} r="5" fill="#ff8fa3" />}
        <text x={mapX(4.7)} y={mapY(-0.35)} className="graph-label">x</text><text x={mapX(0.2)} y={mapY(4.65)} className="graph-label">y</text>
      </svg>
      <div className="graph-readout" aria-live="polite">
        <span>{classificationText}</span><strong>图窗 x ∈ [-5, 5]，y ∈ [-5, 5]；{yInterceptText} · 顶点 {model.vertex ? `(${format(model.vertex.x)}, ${format(model.vertex.y)})` : '不适用'} · {model.axisOfSymmetry === null ? '二次函数对称轴不适用' : `对称轴 x = ${format(model.axisOfSymmetry)}`}</strong>
        <small>{stage}；Δ {model.discriminant === null ? '不适用（已退化）' : format(model.discriminant)}；{rootsText}。{offWindowFeatures || '标注的顶点和零点均在图窗内。'} {symmetricX !== null ? symmetricPairVisible ? `当前对称点对 (${format(currentX)}, ${format(currentY)}) 与 (${format(symmetricX)}, ${format(symmetricY!)})。` : `当前对称点对中至少一点超出图窗：(${format(currentX)}, ${format(currentY)}) 与 (${format(symmetricX)}, ${format(symmetricY!)} )。` : 'a = 0，不绘制二次函数对称点。'}{currentVisible ? '' : ' 当前点超出图窗，曲线按范围裁切。'}</small>
      </div>
    </div>
  );
}
