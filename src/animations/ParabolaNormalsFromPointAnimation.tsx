import { parabolaNormalsFromPoint } from '../lib/parabolaNormalsFromPoint';
import type { AnimationProps } from './types';

type Point = { x: number; y: number };
type Bounds = { minX: number; maxX: number; minY: number; maxY: number };

const VIEW = { left: 30, top: 28, right: 650, bottom: 430 };
const VIEW_MARGIN = 28;
const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));
const finite = (v: number, fallback: number) => Number.isFinite(v) ? v : fallback;
const num = (v: number) => { const n = Number(v.toFixed(3)); return n < 0 ? `−${Math.abs(n)}` : `${n}`; };
const uncertainNum = (v: number) => v.toExponential(3).replace('-', '−');
const coord = (v: number) => num(v);
const pointText = (p: Point) => `(${coord(p.x)},${coord(p.y)})`;
const signed = (v: number) => v < 0 ? `− ${num(Math.abs(v))}` : `+ ${num(v)}`;
const toSvg = (point: Point, origin: Point, scale: number): Point => ({ x: origin.x + point.x * scale, y: origin.y - point.y * scale });

function lineSegment(a: number, b: number, c: number): [Point, Point] {
  const points: Point[] = [];
  const add = (x: number, y: number) => {
    if (x >= VIEW.left && x <= VIEW.right && y >= VIEW.top && y <= VIEW.bottom && !points.some((p) => Math.hypot(p.x - x, p.y - y) < 0.1)) points.push({ x, y });
  };
  if (Math.abs(b) > 1e-10) { add(VIEW.left, -(a * VIEW.left + c) / b); add(VIEW.right, -(a * VIEW.right + c) / b); }
  if (Math.abs(a) > 1e-10) { add(-(b * VIEW.top + c) / a, VIEW.top); add(-(b * VIEW.bottom + c) / a, VIEW.bottom); }
  return points.length >= 2 ? [points[0], points[1]] : [{ x: VIEW.left, y: VIEW.top }, { x: VIEW.right, y: VIEW.bottom }];
}

function scaleFor(points: Point[]): { origin: Point; scale: number } {
  const bounds = points.reduce<Bounds>((result, point) => ({
    minX: Math.min(result.minX, point.x), maxX: Math.max(result.maxX, point.x),
    minY: Math.min(result.minY, point.y), maxY: Math.max(result.maxY, point.y),
  }), { minX: 0, maxX: 0, minY: 0, maxY: 0 });
  const width = Math.max(bounds.maxX - bounds.minX, 1);
  const height = Math.max(bounds.maxY - bounds.minY, 1);
  const scale = Math.min(28, (VIEW.right - VIEW.left - 2 * VIEW_MARGIN) / width, (VIEW.bottom - VIEW.top - 2 * VIEW_MARGIN) / height);
  return {
    scale,
    origin: {
      x: VIEW.left + VIEW_MARGIN - bounds.minX * scale,
      y: VIEW.bottom - VIEW_MARGIN + bounds.minY * scale,
    },
  };
}

function curvePath(p: number, origin: Point, scale: number): string {
  const maxX = Math.max(Math.abs((VIEW.left - origin.x) / scale), Math.abs((VIEW.right - origin.x) / scale));
  const maxY = Math.max(Math.abs((VIEW.top - origin.y) / scale), Math.abs((VIEW.bottom - origin.y) / scale));
  const maxT = Math.max(Math.sqrt(maxX / p), maxY / (2 * p)) * 1.02;
  return Array.from({ length: 181 }, (_, i) => { const t = -maxT + (2 * maxT * i) / 180; const svg = toSvg({ x: p * t * t, y: 2 * p * t }, origin, scale); return `${i ? 'L' : 'M'} ${svg.x.toFixed(2)} ${svg.y.toFixed(2)}`; }).join(' ');
}

export default function ParabolaNormalsFromPointAnimation({ params, progress }: AnimationProps) {
  const p = clamp(finite(params.p, 3), 1, 5);
  const h = clamp(finite(params.h, 9), -4, 16);
  const k = clamp(finite(params.k, 0), -12, 12);
  const amount = clamp(finite(progress, 0), 0, 1);
  const model = parabolaNormalsFromPoint(p, h, k);
  const worldPoints = [{ x: 0, y: 0 }, { x: h, y: k }, ...model.roots.map((root) => root.point)];
  const { origin, scale } = scaleFor(worldPoints);
  const q = toSvg({ x: h, y: k }, origin, scale);
  const visibleRootCount = amount >= 1 ? model.roots.length : Math.floor(amount * (model.roots.length + 1));
  const equation = `y² = ${num(4 * p)}x`;
  const isUncertain = model.discriminantStatus === 'uncertain';
  const discriminantText = isUncertain ? uncertainNum(model.discriminant) : num(model.discriminant);
  const countText = isUncertain ? `约 ${model.distinctRootCount} 条（数值估计，精确分类不确定）` : `${model.distinctRootCount} 条`;
  const visibleCountText = isUncertain ? `约 ${visibleRootCount} 条（数值估计）` : `${visibleRootCount} 条`;
  const aria = `给定点 Q=${pointText({ x: h, y: k })}，右开口抛物线 ${equation}；判别式 ${discriminantText}${isUncertain ? '（接近重根，数值分类不确定）' : ''}，有 ${countText}不同实法线；已显示 ${visibleCountText}`;
  return <div className="senior-animation-stage parabola-normals-point-stage" role="region" aria-label="给定平面点作法线动画，进度逐步显示各条法线" tabIndex={0}>
    <svg className="senior-svg" viewBox="0 0 680 470" role="img" aria-label={aria}>
      <defs><pattern id="parabola-normals-point-grid" width={Math.max(scale, 1)} height={Math.max(scale, 1)} patternUnits="userSpaceOnUse" x={origin.x % scale} y={origin.y % scale}><path d={`M ${scale} 0 L 0 0 0 ${scale}`} fill="none" stroke="rgba(145,166,183,.13)" /></pattern><clipPath id="parabola-normals-point-viewport"><rect x={VIEW.left} y={VIEW.top} width={VIEW.right - VIEW.left} height={VIEW.bottom - VIEW.top} /></clipPath></defs>
      <rect x={VIEW.left} y={VIEW.top} width={VIEW.right - VIEW.left} height={VIEW.bottom - VIEW.top} fill="url(#parabola-normals-point-grid)" />
      <line x1={VIEW.left} y1={origin.y} x2={VIEW.right} y2={origin.y} className="senior-axis" /><line x1={origin.x} y1={VIEW.top} x2={origin.x} y2={VIEW.bottom} className="senior-axis" />
      <g clipPath="url(#parabola-normals-point-viewport)"><path d={curvePath(p, origin, scale)} fill="none" stroke="#70d8c0" strokeWidth="3" data-testid="parabola-normals-point-curve" />
        {model.roots.slice(0, visibleRootCount).map((root, index) => { const line = lineSegment(root.coefficients.a, -root.coefficients.b, -root.coefficients.a * origin.x + root.coefficients.b * origin.y + root.coefficients.c * scale); return <line key={root.t} data-testid={`parabola-normals-point-line-${index}`} x1={line[0].x} y1={line[0].y} x2={line[1].x} y2={line[1].y} stroke="#f0c66f" strokeWidth="2.5" />; })}
      </g>
      {model.roots.slice(0, visibleRootCount).map((root, index) => { const t = toSvg(root.point, origin, scale); return <g key={`point-${root.t}`}><circle data-testid={`parabola-normals-point-contact-${index}`} cx={t.x} cy={t.y} r="6" fill="#f0c66f" stroke="#111d2c" strokeWidth="2" /><text x={t.x + 8} y={t.y - 8} className="senior-svg-small">T{index + 1}</text></g>; })}
      <circle data-testid="parabola-normals-point-q" cx={q.x} cy={q.y} r="7" fill="#ff8f8f" stroke="#111d2c" strokeWidth="2" /><text x={q.x + 9} y={q.y - 10} className="senior-svg-label">Q</text><circle cx={origin.x} cy={origin.y} r="4" fill="#e7edf4" /><text x={origin.x + 8} y={origin.y + 17} className="senior-svg-small">O</text>
      <text x="42" y="52" className="senior-svg-kicker">给定点作法线 · y²=4px · p={num(p)}</text><text x="42" y="73" className="senior-svg-small">进度逐步显示法线；当前 {visibleRootCount}/{model.roots.length} 条，金色线为视窗内部分</text>
    </svg>
    <div className="senior-animation-readout parabola-normals-point-readout" data-testid="parabola-normals-point-readout">
      <span>给定点<strong>Q = {pointText({ x: h, y: k })}</strong></span><span>抛物线<strong>{equation}</strong></span><span>演示进度<strong>{visibleRootCount}/{model.roots.length} 条法线已显示</strong></span><span>判别式<strong>Δ = {discriminantText}{isUncertain ? '（接近重根，数值分类不确定）' : ''}</strong></span><span>不同实法线<strong>{countText}；三次方程根的代数重数总计 3（含复根）</strong></span>
      {model.roots.map((root, index) => <span key={root.t}>法线 {index + 1}{isUncertain ? '（数值估计）' : ''}<strong>{isUncertain ? 't≈' : 't='}{num(root.t)}{root.multiplicity > 1 ? `（${root.multiplicity}重）` : ''}；T={pointText(root.point)}；y {signed(root.t)}x {signed(root.coefficients.c)} = 0</strong></span>)}
    </div>
    <p className="senior-animation-note">进度从曲线与给定点 Q 开始，随后按根逐条显示法线及其接触点，100% 显示全部不同实法线。视窗按 Q、原点和所有接触点动态缩放；法线只绘制视窗内部分。控件范围仅为演示窗口，不限制公式中的 p&gt;0、h、k 或 t；接近重根时受浮点精度影响，分类明确标为数值不确定，不宣称非零判别式为精确零。</p>
  </div>;
}
