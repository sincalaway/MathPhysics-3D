import { parabolaNormalModel, type ParabolaNormalModel, type ParabolaNormalOrientation } from '../lib/parabolaNormal';
import type { AnimationProps } from './types';

type Point = { x: number; y: number };

const VIEW = { left: 36, top: 30, right: 644, bottom: 438 };
const MAX_T = 1.5;
const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));
const finite = (value: number, fallback: number) => Number.isFinite(value) ? value : fallback;
const numberText = (value: number) => {
  const rounded = Number(value.toFixed(3));
  return rounded < 0 ? `−${Math.abs(rounded)}` : rounded.toString();
};
const coordinate = (value: number) => value < 0 ? `−${numberText(Math.abs(value))}` : numberText(value);
const pointText = (point: Point) => `(${coordinate(point.x)},${coordinate(point.y)})`;
const signed = (value: number) => value < 0 ? `− ${numberText(Math.abs(value))}` : `+ ${numberText(value)}`;

function getOrigin(orientation: ParabolaNormalOrientation): Point {
  return orientation === 'horizontal' ? { x: 150, y: 234 } : { x: 340, y: 390 };
}

function scaleFor(p: number, orientation: ParabolaNormalOrientation, origin: Point): number {
  const margin = 22;
  if (orientation === 'horizontal') {
    const maxY = 2 * p * MAX_T;
    const maxX = p * MAX_T ** 2;
    return Math.min(
      30,
      (origin.y - VIEW.top - margin) / maxY,
      (VIEW.bottom - origin.y - margin) / maxY,
      (VIEW.right - origin.x - margin) / maxX,
    );
  }

  const maxX = 2 * p * MAX_T;
  const maxY = p * MAX_T ** 2;
  return Math.min(
    30,
    (origin.x - VIEW.left - margin) / maxX,
    (VIEW.right - origin.x - margin) / maxX,
    (origin.y - VIEW.top - margin) / maxY,
  );
}

function toSvg(point: Point, origin: Point, scale: number): Point {
  return { x: origin.x + point.x * scale, y: origin.y - point.y * scale };
}

function curvePath(p: number, orientation: ParabolaNormalOrientation, origin: Point, scale: number): string {
  const maxX = Math.max(Math.abs((VIEW.left - origin.x) / scale), Math.abs((VIEW.right - origin.x) / scale));
  const maxY = Math.max(Math.abs((VIEW.top - origin.y) / scale), Math.abs((VIEW.bottom - origin.y) / scale));
  const viewportT = orientation === 'horizontal' ? maxY / (2 * p) : maxX / (2 * p);
  const maxT = Math.max(MAX_T, viewportT) * 1.02;
  const segments = 180;
  return Array.from({ length: segments + 1 }, (_, index) => {
    const t = -maxT + (2 * maxT * index) / segments;
    const point = orientation === 'horizontal'
      ? { x: p * t * t, y: 2 * p * t }
      : { x: 2 * p * t, y: p * t * t };
    const svg = toSvg(point, origin, scale);
    return `${index === 0 ? 'M' : 'L'} ${svg.x.toFixed(2)} ${svg.y.toFixed(2)}`;
  }).join(' ');
}

function visibleLineSegment(a: number, b: number, c: number): [Point, Point] {
  const candidates: Point[] = [];
  const add = (x: number, y: number) => {
    if (x >= VIEW.left - 0.01 && x <= VIEW.right + 0.01 && y >= VIEW.top - 0.01 && y <= VIEW.bottom + 0.01 && !candidates.some((point) => Math.abs(point.x - x) < 0.01 && Math.abs(point.y - y) < 0.01)) candidates.push({ x, y });
  };
  if (Math.abs(b) > 1e-9) { add(VIEW.left, -(a * VIEW.left + c) / b); add(VIEW.right, -(a * VIEW.right + c) / b); }
  if (Math.abs(a) > 1e-9) { add(-(b * VIEW.top + c) / a, VIEW.top); add(-(b * VIEW.bottom + c) / a, VIEW.bottom); }
  if (candidates.length < 2) throw new RangeError('切线未与动画视窗相交');
  return [candidates[0], candidates[1]];
}

export default function ParabolaNormalAnimation({ params, progress }: AnimationProps) {
  const p = clamp(finite(params.p, 3), 1, 5);
  const orientation: ParabolaNormalOrientation = params.orientation === 1 ? 'vertical' : 'horizontal';
  const amount = clamp(finite(progress, 0), 0, 1);
  const t = -MAX_T + 2 * MAX_T * amount;
  const model: ParabolaNormalModel = parabolaNormalModel(p, t, orientation);
  const origin = getOrigin(orientation);
  const scale = scaleFor(p, orientation, origin);
  const svgPoint = toSvg(model.point, origin, scale);

  // Convert ax+by+c=0 from world coordinates into SVG pixel coordinates.
  const svgLine = {
    a: model.coefficients.a,
    b: -model.coefficients.b,
    c: -model.coefficients.a * origin.x + model.coefficients.b * origin.y + model.coefficients.c * scale,
  };
  const line = visibleLineSegment(svgLine.a, svgLine.b, svgLine.c);
  const orientationLabel = orientation === 'horizontal' ? '水平向右' : '竖直向上';
  const curveEquation = orientation === 'horizontal' ? `y² = ${numberText(4 * p)}x` : `x² = ${numberText(4 * p)}y`;
  const normalEquation = t === 0
    ? (orientation === 'horizontal' ? 'y = 0' : 'x = 0')
    : orientation === 'horizontal'
      ? `y ${signed(t)}x ${signed(-p * t * (t * t + 2))} = 0`
      : `x ${signed(t)}y ${signed(-p * t * (t * t + 2))} = 0`;
  const coefficientEquation = `${numberText(model.coefficients.a)}x ${signed(model.coefficients.b)}y ${signed(model.coefficients.c)} = 0`;
  const ariaDescription = `${orientationLabel}抛物线 ${curveEquation}，参数 p=${numberText(p)}；切点 T=${pointText(model.point)}，法线参数 t=${numberText(t)}，法线 ${normalEquation}；法线为视窗内部分`;

  return (
    <div className="senior-animation-stage parabola-normal-stage" role="region" aria-label="抛物线法线动画，可横向滚动查看；聚焦后使用左右方向键" tabIndex={0}>
      <svg className="senior-svg" viewBox="0 0 680 480" role="img" aria-label={ariaDescription}>
        <defs>
          <pattern id="parabola-normal-grid" width={scale} height={scale} patternUnits="userSpaceOnUse" x={origin.x % scale} y={origin.y % scale}>
            <path d={`M ${scale} 0 L 0 0 0 ${scale}`} fill="none" stroke="rgba(145,166,183,.13)" strokeWidth="1" />
          </pattern>
          <clipPath id="parabola-normal-viewport"><rect x={VIEW.left} y={VIEW.top} width={VIEW.right - VIEW.left} height={VIEW.bottom - VIEW.top} /></clipPath>
        </defs>
        <rect x={VIEW.left} y={VIEW.top} width={VIEW.right - VIEW.left} height={VIEW.bottom - VIEW.top} fill="url(#parabola-normal-grid)" />
        <line x1={VIEW.left} y1={origin.y} x2={VIEW.right} y2={origin.y} className="senior-axis" />
        <line x1={origin.x} y1={VIEW.top} x2={origin.x} y2={VIEW.bottom} className="senior-axis" />
        <g clipPath="url(#parabola-normal-viewport)">
          <path d={curvePath(p, orientation, origin, scale)} fill="none" stroke="#70d8c0" strokeWidth="3" data-testid="parabola-normal-curve" />
          <line className="parabola-normal-line" data-testid="parabola-normal-line" x1={line[0].x} y1={line[0].y} x2={line[1].x} y2={line[1].y} stroke="#f0c66f" strokeWidth="3" />
        </g>
        <circle className="parabola-normal-point" data-testid="parabola-normal-point" cx={svgPoint.x} cy={svgPoint.y} r="7" fill="#f0c66f" stroke="#111d2c" strokeWidth="2" />
        <text x={svgPoint.x + 10} y={svgPoint.y - 10} className="senior-svg-label">T</text>
        <circle cx={origin.x} cy={origin.y} r="4" fill="#e7edf4" />
        <text x={origin.x + 8} y={origin.y + 17} className="senior-svg-small">O</text>
        <text x="44" y="55" className="senior-svg-kicker">法线动画 · {orientationLabel} · p={numberText(p)}</text>
        <text x="44" y="77" className="senior-svg-small">金色线为视窗内部分；进度表示参数 t，不表示时间</text>
        <text x="625" y={origin.y - 9} className="senior-svg-small">x</text>
        <text x={origin.x + 9} y="47" className="senior-svg-small">y</text>
      </svg>
      <div className="senior-animation-readout parabola-normal-readout" data-testid="parabola-normal-readout">
        <span>标准方程<strong>{curveEquation}</strong></span>
        <span>参数<strong>p = {numberText(p)}；t = {numberText(t)}</strong></span>
        <span>切点<strong>T = {pointText(model.point)}</strong></span>
        <span>法线<strong>{normalEquation}</strong></span>
        <span>系数式<strong>{coefficientEquation}</strong></span>
      </div>
      <p className="senior-animation-note">法线只绘制视窗内部分；{orientation === 'horizontal' ? '水平抛物线满足 y²=4px。' : '竖直抛物线满足 x²=4py。'} t=0 时法线经过顶点，模型直接使用系数式避免斜率除零。</p>
    </div>
  );
}
