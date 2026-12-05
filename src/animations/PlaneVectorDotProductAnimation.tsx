import { arePerpendicular, dotProduct, vectorAngleDegrees, vectorMagnitude, type Vector2 } from '../lib/planeVector';
import type { AnimationProps } from './types';

const WIDTH = 720;
const HEIGHT = 410;
const ORIGIN = { x: 360, y: 215 };
const SCALE = 27;
const format = (value: number) => Number.isInteger(value) ? String(value) : value.toFixed(3).replace(/0+$/, '').replace(/\.$/, '');
const formatMagnitude = (value: number) => Number.isInteger(value) ? `= ${format(value)}` : `≈ ${format(value)}`;
const formatAngle = (value: number | null) => {
  if (value === null) return '未定义';
  const special = [0, 90, 180].find((candidate) => Math.abs(value - candidate) < 1e-9);
  return special === undefined ? `≈ ${format(value)}°` : `= ${special}°`;
};
const vectorFrom = (params: Record<string, number>, prefix: 'u' | 'v'): Vector2 => ({ x: Math.round(params[`${prefix}x`] ?? (prefix === 'u' ? 3 : -2)), y: Math.round(params[`${prefix}y`] ?? (prefix === 'u' ? 2 : 3)) });
const point = (vector: Vector2) => ({ x: ORIGIN.x + vector.x * SCALE, y: ORIGIN.y - vector.y * SCALE });
const clamp = (value: number) => Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));

export default function PlaneVectorDotProductAnimation({ params, progress }: AnimationProps) {
  const u = vectorFrom(params, 'u');
  const v = vectorFrom(params, 'v');
  const uEnd = point(u);
  const vEnd = point(v);
  const product = dotProduct(u, v);
  const uLength = vectorMagnitude(u);
  const vLength = vectorMagnitude(v);
  const angle = vectorAngleDegrees(u, v);
  const perpendicular = arePerpendicular(u, v);
  const bothNonZero = uLength > 0 && vLength > 0;
  const normalizedProgress = clamp(progress);
  const active = normalizedProgress < 0.5 ? 'u' : 'v';
  const status = !bothNonZero
    ? '至少一个向量为零向量；夹角未定义，不能判定垂直'
    : perpendicular
      ? '点积为 0，两个非零向量垂直'
      : angle === 0
        ? '点积为正，两个非零向量同向'
        : angle === 180
          ? '点积为负，两个非零向量反向'
          : product > 0
            ? '点积为正，夹角为锐角'
            : product < 0
              ? '点积为负，夹角为钝角'
              : '点积为 0，两个非零向量垂直';
  const angleText = formatAngle(angle);
  const vectorLabel = (name: string, vector: Vector2) => `${name}=(${vector.x},${vector.y})`;
  const magnitudeText = `|u|${formatMagnitude(uLength)}，|v|${formatMagnitude(vLength)}`;
  return (
    <div className="senior-animation-stage plane-vector-dot-stage" role="region" aria-label="平面向量数量积图，可横向滚动查看；聚焦后使用左右方向键" tabIndex={0}>
      <svg className="senior-svg" viewBox={`0 0 ${WIDTH} ${HEIGHT}`} role="img" aria-label={`平面向量数量积图；${vectorLabel('u', u)}，${vectorLabel('v', v)}；点积 ${product}；夹角 ${angle === null ? '未定义' : `${angleText.replace('≈ ', '约 ')}${angleText.includes('°') ? '' : '°'}`}；${status}`}>
        <defs>
          <pattern id="plane-vector-grid" width={SCALE} height={SCALE} patternUnits="userSpaceOnUse" x={ORIGIN.x % SCALE} y={ORIGIN.y % SCALE}><path d={`M ${SCALE} 0 L 0 0 0 ${SCALE}`} fill="none" stroke="var(--grid-line)" strokeWidth="1" /></pattern>
          <marker id="plane-vector-arrow-u" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#70d8c0" /></marker>
          <marker id="plane-vector-arrow-v" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#72c8ff" /></marker>
        </defs>
        <rect x="32" y="32" width="656" height="320" fill="url(#plane-vector-grid)" />
        <line x1="32" y1={ORIGIN.y} x2="688" y2={ORIGIN.y} className="graph-axis" /><line x1={ORIGIN.x} y1="32" x2={ORIGIN.x} y2="352" className="graph-axis" />
        <text x="674" y={ORIGIN.y - 8} className="graph-label">x</text><text x={ORIGIN.x + 8} y="45" className="graph-label">y</text>
        {uLength > 0 && <line x1={ORIGIN.x} y1={ORIGIN.y} x2={uEnd.x} y2={uEnd.y} stroke="#70d8c0" strokeWidth="4" markerEnd="url(#plane-vector-arrow-u)" opacity={active === 'u' ? 1 : 0.72} />}
        {vLength > 0 && <line x1={ORIGIN.x} y1={ORIGIN.y} x2={vEnd.x} y2={vEnd.y} stroke="#72c8ff" strokeWidth="4" markerEnd="url(#plane-vector-arrow-v)" opacity={active === 'v' ? 1 : 0.72} />}
        {uLength > 0 && <text x={uEnd.x + 8} y={uEnd.y - 8} className="senior-svg-label">u</text>}
        {vLength > 0 && <text x={vEnd.x + 8} y={vEnd.y + 16} className="senior-svg-label">v</text>}
        <circle cx={ORIGIN.x} cy={ORIGIN.y} r="4" fill="#f6cf78" />
        <text x="40" y="25" className="senior-svg-kicker">平面向量 · u·v = ac + bd；非零向量时 u·v = |u||v|cosθ</text>
        <text x="40" y="390" className="senior-svg-caption">图窗仅为演示范围；四个分量限定在 −5 到 5，零向量允许但夹角未定义</text>
      </svg>
      <div className="senior-animation-readout plane-vector-dot-readout" aria-live="polite">
        <span>分量<strong>{vectorLabel('u', u)}；{vectorLabel('v', v)}</strong></span>
        <span>点积<strong>u·v = {u.x}×{v.x} + {u.y}×{v.y} = {product}</strong></span>
        <span>长度与夹角<strong>{magnitudeText}；θ {angleText}</strong></span>
        <span>判定<strong>{status}</strong></span>
      </div>
      <p className="senior-animation-note">分量形式 u·v=ac+bd 对零向量仍成立；仅当两个向量都非零时，才使用 u·v=|u||v|cosθ 及其夹角 θ。非零向量的夹角在 0°–180°；计算 arccos 前已将浮点比值裁剪到 [−1,1]。圆整读数使用“≈”，精确特殊角使用“=”。零向量不绘制方向箭头，也不据此宣称垂直。</p>
    </div>
  );
}
