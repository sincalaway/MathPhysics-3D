import { classifyComplex, conjugate, formatComplex, magnitude, type Complex } from '../lib/complexPlane';
import type { AnimationProps } from './types';

const WIDTH = 720;
const HEIGHT = 430;
const ORIGIN = { x: 360, y: 220 };
const SCALE = 30;
const MIN = -5;
const MAX = 5;

const clampInteger = (value: number | undefined, fallback: number) => {
  const candidate = Number.isFinite(value) ? Math.round(value as number) : fallback;
  return Math.max(MIN, Math.min(MAX, candidate));
};

const formatNumber = (value: number) => Number.isInteger(value) ? String(value) : value.toFixed(3).replace(/0+$/, '').replace(/\.$/, '');
const formatMagnitude = (value: number) => `${Number.isInteger(value) ? '=' : '≈'} ${formatNumber(value)}`;
const point = (z: Complex) => ({ x: ORIGIN.x + z.real * SCALE, y: ORIGIN.y - z.imaginary * SCALE });
const clampProgress = (value: number) => Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));

export default function ComplexPlaneAnimation({ params, progress }: AnimationProps) {
  const z: Complex = {
    real: clampInteger(params.real, 3),
    imaginary: clampInteger(params.imaginary, 4),
  };
  const reflected = conjugate(z);
  const zPoint = point(z);
  const reflectedPoint = point(reflected);
  const zMagnitude = magnitude(z);
  const category = classifyComplex(z);
  const normalizedProgress = clampProgress(progress);
  const active = normalizedProgress < 0.5 ? 'z' : 'conjugate';
  const overlap = z.imaginary === 0;
  const zLabel = formatComplex(z);
  const conjugateLabel = formatComplex(reflected);
  const accessibleName = `复数平面图；z=${zLabel}，共轭 ${conjugateLabel}；实部 ${z.real}，虚部 ${z.imaginary}；模长 ${Number.isInteger(zMagnitude) ? `等于 ${formatNumber(zMagnitude)}` : `约 ${formatNumber(zMagnitude)}`}；分类 ${category}；关于实轴镜像${overlap ? '，z 与共轭点重合，因为 b=0' : ''}`;

  return (
    <div className="senior-animation-stage complex-plane-stage" role="region" aria-label="复数平面动画，可横向滚动查看；聚焦后使用左右方向键" tabIndex={0}>
      <svg className="senior-svg" viewBox={`0 0 ${WIDTH} ${HEIGHT}`} role="img" aria-label={accessibleName}>
        <defs>
          <pattern id="complex-plane-grid" width={SCALE} height={SCALE} patternUnits="userSpaceOnUse" x={ORIGIN.x % SCALE} y={ORIGIN.y % SCALE}>
            <path d={`M ${SCALE} 0 L 0 0 0 ${SCALE}`} fill="none" stroke="var(--grid-line)" strokeWidth="1" />
          </pattern>
          <marker id="complex-plane-arrow-z" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#70d8c0" /></marker>
          <marker id="complex-plane-arrow-conjugate" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto"><path d="M0,0 L0,6 L7,3 z" fill="#72c8ff" /></marker>
        </defs>
        <rect x="30" y="35" width="660" height="330" fill="url(#complex-plane-grid)" />
        <line x1="30" y1={ORIGIN.y} x2="690" y2={ORIGIN.y} className="graph-axis" />
        <line x1={ORIGIN.x} y1="35" x2={ORIGIN.x} y2="365" className="graph-axis" />
        <text x="674" y={ORIGIN.y - 9} className="graph-label">实轴 Re</text>
        <text x={ORIGIN.x + 8} y="49" className="graph-label">虚轴 Im</text>
        <text x="42" y="27" className="senior-svg-kicker">复数平面 · z=a+bi；共轭关于实轴镜像</text>
        {Array.from({ length: 11 }, (_, index) => index - 5).map((value) => (
          <g key={value}>
            {value !== 0 && <><text x={ORIGIN.x + value * SCALE - 4} y={ORIGIN.y + 18} className="graph-label">{value}</text><text x={ORIGIN.x + 7} y={ORIGIN.y - value * SCALE + 4} className="graph-label">{value}</text></>}
          </g>
        ))}
        <line x1={ORIGIN.x} y1={ORIGIN.y} x2={zPoint.x} y2={zPoint.y} stroke="#70d8c0" strokeWidth="4" markerEnd="url(#complex-plane-arrow-z)" opacity={active === 'z' ? 1 : 0.55} />
        {!overlap && <line x1={ORIGIN.x} y1={ORIGIN.y} x2={reflectedPoint.x} y2={reflectedPoint.y} stroke="#72c8ff" strokeWidth="4" markerEnd="url(#complex-plane-arrow-conjugate)" opacity={active === 'conjugate' ? 1 : 0.55} />}
        {!overlap && <line x1={zPoint.x} y1={zPoint.y} x2={reflectedPoint.x} y2={reflectedPoint.y} stroke="#f6cf78" strokeWidth="2" strokeDasharray="6 5" opacity="0.9" />}
        <circle cx={ORIGIN.x} cy={ORIGIN.y} r="4" fill="#f6cf78" />
        <circle cx={zPoint.x} cy={zPoint.y} r="7" fill="#70d8c0" />
        {!overlap && <circle cx={reflectedPoint.x} cy={reflectedPoint.y} r="7" fill="#72c8ff" />}
        <text x={zPoint.x + 10} y={zPoint.y - 10} className="senior-svg-label">z={zLabel}</text>
        {!overlap && <text x={reflectedPoint.x + 10} y={reflectedPoint.y + 20} className="senior-svg-label">z̄={conjugateLabel}</text>}
        {overlap && <text x={zPoint.x + 10} y={zPoint.y + 20} className="senior-svg-label">z=z̄（b=0，点重合）</text>}
        <text x="40" y="405" className="senior-svg-caption">图窗仅为演示范围；a、b 取 −5 到 5 的整数示例，不是一般定义域</text>
      </svg>
      <div className="senior-animation-readout complex-plane-readout" aria-live="polite">
        <span>复数<strong>z = {zLabel}；z̄ = {conjugateLabel}</strong></span>
        <span>坐标<strong>实部 a = {z.real}；虚部 b = {z.imaginary}</strong></span>
        <span>模长<strong>|z| {formatMagnitude(zMagnitude)}</strong></span>
        <span>分类<strong>{category}</strong></span>
        <span>{overlap ? '镜像关系' : '关于实轴镜像'}<strong>{overlap ? 'z 与共轭点重合（b=0）' : 'z 与 z̄ 关于实轴对称；虚部变为 −b'}</strong></span>
      </div>
      <p className="senior-animation-note">共轭把 z=a+bi 变为 z̄=a−bi：实部不变、虚部变号，模长保持不变。这里的坐标范围仅服务于动画演示；当 b=0 时，z 与 z̄ 是同一个点。</p>
    </div>
  );
}
