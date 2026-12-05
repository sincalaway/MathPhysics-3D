import { parabolaTangentsFromPoint } from '../lib/parabolaTangentsFromPoint';
import type { AnimationProps } from './types';
type Point = { x: number; y: number };
const VIEW = { left: 30, top: 28, right: 650, bottom: 430 };
const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v));
const finite = (v: number, fallback: number) => Number.isFinite(v) ? v : fallback;
const num = (v: number) => { const n = Number(v.toFixed(3)); return n < 0 ? `−${Math.abs(n)}` : `${n}`; };
const sci = (v: number) => v.toExponential(3).replace('-', '−');
const pointText = (p: Point) => `(${num(p.x)},${num(p.y)})`;
const signed = (v: number) => v < 0 ? `− ${num(Math.abs(v))}` : `+ ${num(v)}`;
const toSvg = (p: Point, origin: Point, scale: number): Point => ({ x: origin.x + p.x * scale, y: origin.y - p.y * scale });
function lineSegment(a: number, b: number, c: number): [Point, Point] {
  const points: Point[] = [];
  const add = (x: number, y: number) => { if (x >= VIEW.left && x <= VIEW.right && y >= VIEW.top && y <= VIEW.bottom && !points.some((q) => Math.hypot(q.x - x, q.y - y) < .1)) points.push({ x, y }); };
  if (Math.abs(b) > 1e-10) { add(VIEW.left, -(a * VIEW.left + c) / b); add(VIEW.right, -(a * VIEW.right + c) / b); }
  if (Math.abs(a) > 1e-10) { add(-(b * VIEW.top + c) / a, VIEW.top); add(-(b * VIEW.bottom + c) / a, VIEW.bottom); }
  return points.length >= 2 ? [points[0], points[1]] : [{ x: VIEW.left, y: VIEW.top }, { x: VIEW.right, y: VIEW.bottom }];
}
function viewFor(h: number, k: number, roots: { x: number; y: number }[]) {
  const xs = [0, h, ...roots.map((q) => q.x)]; const ys = [0, k, ...roots.map((q) => q.y)];
  const minX = Math.min(...xs), maxX = Math.max(...xs), minY = Math.min(...ys), maxY = Math.max(...ys);
  const scale = Math.min(28, (VIEW.right - VIEW.left - 56) / Math.max(maxX - minX, 1), (VIEW.bottom - VIEW.top - 56) / Math.max(maxY - minY, 1));
  return { scale, origin: { x: VIEW.left + 28 - minX * scale, y: VIEW.bottom - 28 + minY * scale } };
}
function curvePath(p: number, origin: Point, scale: number) {
  const maxX = Math.max(Math.abs((VIEW.left - origin.x) / scale), Math.abs((VIEW.right - origin.x) / scale));
  const maxY = Math.max(Math.abs((VIEW.top - origin.y) / scale), Math.abs((VIEW.bottom - origin.y) / scale));
  const maxT = Math.max(Math.sqrt(maxX / p), maxY / (2 * p)) * 1.03;
  return Array.from({ length: 181 }, (_, i) => { const t = -maxT + 2 * maxT * i / 180; const q = toSvg({ x: p * t * t, y: 2 * p * t }, origin, scale); return `${i ? 'L' : 'M'} ${q.x.toFixed(2)} ${q.y.toFixed(2)}`; }).join(' ');
}
export default function ParabolaTangentsFromPointAnimation({ params, progress }: AnimationProps) {
  const p = clamp(finite(params.p, 2), 1, 5), h = clamp(finite(params.h, -2), -4, 16), k = clamp(finite(params.k, 0), -12, 12);
  const model = parabolaTangentsFromPoint(p, h, k); const amount = clamp(finite(progress, 0), 0, 1);
  const visible = amount >= 1 ? model.roots.length : Math.floor(amount * (model.roots.length + 1));
  const { origin, scale } = viewFor(h, k, model.roots.map((r) => r.point)); const q = toSvg({ x: h, y: k }, origin, scale);
  const uncertain = model.discriminantStatus === 'uncertain'; const delta = uncertain ? sci(model.discriminant) : num(model.discriminant);
  const count = uncertain ? `约 ${model.distinctRootCount} 条（数值估计，精确分类不确定）` : `${model.distinctRootCount} 条`;
  const equation = `y² = ${num(4 * p)}x`;
  const aria = `给定点 Q=${pointText({ x: h, y: k })}，右开口抛物线 ${equation}；判别式 S=${delta}${uncertain ? '（接近边界，数值分类不确定）' : ''}，有 ${count}不同实切线；已显示 ${visible} 条`;
  return <div className="senior-animation-stage parabola-tangents-point-stage" role="region" aria-label="给定点作标准抛物线切线动画，进度逐步显示各条切线" tabIndex={0}>
    <svg className="senior-svg" viewBox="0 0 680 470" role="img" aria-label={aria}>
      <defs><pattern id="parabola-tangents-point-grid" width={Math.max(scale, 1)} height={Math.max(scale, 1)} patternUnits="userSpaceOnUse" x={origin.x % scale} y={origin.y % scale}><path d={`M ${scale} 0 L 0 0 0 ${scale}`} fill="none" stroke="rgba(145,166,183,.13)" /></pattern><clipPath id="parabola-tangents-point-viewport"><rect x={VIEW.left} y={VIEW.top} width={VIEW.right - VIEW.left} height={VIEW.bottom - VIEW.top} /></clipPath></defs>
      <rect x={VIEW.left} y={VIEW.top} width={VIEW.right - VIEW.left} height={VIEW.bottom - VIEW.top} fill="url(#parabola-tangents-point-grid)" /><line x1={VIEW.left} y1={origin.y} x2={VIEW.right} y2={origin.y} className="senior-axis" /><line x1={origin.x} y1={VIEW.top} x2={origin.x} y2={VIEW.bottom} className="senior-axis" />
      <g clipPath="url(#parabola-tangents-point-viewport)"><path d={curvePath(p, origin, scale)} fill="none" stroke="#70d8c0" strokeWidth="3" data-testid="parabola-tangents-point-curve" />{model.roots.slice(0, visible).map((root, i) => { const line = lineSegment(root.coefficients.a, -root.coefficients.b, -root.coefficients.a * origin.x + root.coefficients.b * origin.y + root.coefficients.c * scale); return <line key={root.t} data-testid={`parabola-tangents-point-line-${i}`} x1={line[0].x} y1={line[0].y} x2={line[1].x} y2={line[1].y} stroke="#f0c66f" strokeWidth="2.5" />; })}</g>
      {model.roots.slice(0, visible).map((root, i) => { const t = toSvg(root.point, origin, scale); return <g key={`contact-${root.t}`}><circle data-testid={`parabola-tangents-point-contact-${i}`} cx={t.x} cy={t.y} r="6" fill="#f0c66f" stroke="#111d2c" strokeWidth="2" /><text x={t.x + 8} y={t.y - 8} className="senior-svg-small">T{i + 1}</text></g>; })}
      <circle data-testid="parabola-tangents-point-q" cx={q.x} cy={q.y} r="7" fill="#ff8f8f" stroke="#111d2c" strokeWidth="2" /><text x={q.x + 9} y={q.y - 10} className="senior-svg-label">Q</text><circle cx={origin.x} cy={origin.y} r="4" fill="#e7edf4" /><text x={origin.x + 8} y={origin.y + 17} className="senior-svg-small">O</text>
      <text x="42" y="52" className="senior-svg-kicker">给定点作切线 · y²=4px · p={num(p)}</text><text x="42" y="73" className="senior-svg-small">当前 {visible}/{model.roots.length} 条；金色线为视窗内部分</text>
    </svg>
    <div className="senior-animation-readout parabola-tangents-point-readout" data-testid="parabola-tangents-point-readout"><span>给定点<strong>Q = {pointText({ x: h, y: k })}</strong></span><span>抛物线<strong>{equation}</strong></span><span>演示进度<strong>{visible}/{model.roots.length} 条切线已显示</strong></span><span>判别式<strong>S = {delta}{uncertain ? '（接近边界，数值分类不确定）' : ''}</strong></span><span>不同实切线<strong>{count}</strong></span>{model.roots.map((root, i) => <span key={root.t}>切线 {i + 1}{uncertain ? '（数值估计）' : ''}<strong>{uncertain ? 't≈' : 't='}{num(root.t)}；T={pointText(root.point)}；x {signed(-root.t)}y {signed(root.coefficients.c)} = 0{root.t === 0 ? '；顶点切线，竖直 x=0（不是水平线）' : ''}</strong></span>)}</div>
    <p className="senior-animation-note">切线只绘制视窗内部分；控件范围仅用于演示，不限制 p&gt;0、h、k 或 t 的数学范围。t=0 对应顶点处的竖直切线 x=0，不称为水平线；接近判别边界时保留“数值估计”提示，不把非零 S 当作精确零。</p>
  </div>;
}
