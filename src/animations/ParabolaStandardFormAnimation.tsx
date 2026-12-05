import { parabolaDirectrix, parabolaDirectrixDistance, parabolaFocus, parabolaFocusDistance, parabolaFootOnDirectrix, parabolaPoint, type ParabolaOrientation } from '../lib/parabola';
import type { AnimationProps } from './types';

const ORIGIN = { x: 360, y: 210 };
const SCALE = 28;
const MAX_PARAMETER = 0.65;
const clampProgress = (value: number) => Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));
const rounded = (value: number) => Number(value.toFixed(3)).toString();
const coordinate = (value: number) => value < 0 ? `−${rounded(Math.abs(value))}` : rounded(value);
const coordinateText = (point: { x: number; y: number }) => `(${coordinate(point.x)},${coordinate(point.y)})`;
const toSvg = (point: { x: number; y: number }) => ({ x: ORIGIN.x + point.x * SCALE, y: ORIGIN.y - point.y * SCALE });

function curvePath(p: number, orientation: ParabolaOrientation): string {
  const segments = 64;
  return Array.from({ length: segments + 1 }, (_, index) => {
    const t = -MAX_PARAMETER + (2 * MAX_PARAMETER * index) / segments;
    const point = toSvg(parabolaPoint(p, orientation, t));
    return `${index === 0 ? 'M' : 'L'} ${point.x.toFixed(2)} ${point.y.toFixed(2)}`;
  }).join(' ');
}

export default function ParabolaStandardFormAnimation({ params, progress }: AnimationProps) {
  const pValue = Number.isFinite(params.p) ? params.p : 3;
  const p = Math.min(5, Math.max(1, pValue));
  const orientation: ParabolaOrientation = params.orientation === 1 ? 'vertical' : 'horizontal';
  const parameter = MAX_PARAMETER * (2 * clampProgress(progress) - 1);
  const point = parabolaPoint(p, orientation, parameter);
  const focus = parabolaFocus(p, orientation);
  const foot = parabolaFootOnDirectrix(p, orientation, parameter);
  const directrix = parabolaDirectrix(p, orientation);
  const focusDistance = parabolaFocusDistance(p, orientation, parameter);
  const directrixDistance = parabolaDirectrixDistance(p, orientation, parameter);
  const isVertical = orientation === 'vertical';
  const equation = isVertical ? `x² = ${4 * p}y` : `y² = ${4 * p}x`;
  const orientationLabel = isVertical ? '竖直向上' : '水平向右';
  const svgPoint = toSvg(point);
  const svgFocus = toSvg(focus);
  const svgFoot = toSvg(foot);
  const directrixLine = isVertical
    ? { x1: 28, y1: ORIGIN.y + p * SCALE, x2: 692, y2: ORIGIN.y + p * SCALE }
    : { x1: ORIGIN.x - p * SCALE, y1: 28, x2: ORIGIN.x - p * SCALE, y2: 392 };
  const ariaDescription = `顶点在原点、${orientationLabel}的抛物线，方程 ${equation}；焦点 F=${coordinateText(focus)}；准线 ${isVertical ? `y=${coordinate(directrix)}` : `x=${coordinate(directrix)}`}；动点 P=${coordinateText(point)}；动点到焦点距离 ${rounded(focusDistance)}，到准线距离 ${rounded(directrixDistance)}`;

  return (
    <div className="senior-animation-stage parabola-standard-stage" role="region" aria-label="抛物线标准方程与焦点动画，可横向滚动查看；聚焦后使用左右方向键" tabIndex={0}>
      <svg className="senior-svg" viewBox="0 0 720 420" role="img" aria-label={ariaDescription}>
        <defs><pattern id="parabola-standard-grid" width={SCALE} height={SCALE} patternUnits="userSpaceOnUse" x={ORIGIN.x % SCALE} y={ORIGIN.y % SCALE}><path d={`M ${SCALE} 0 L 0 0 0 ${SCALE}`} fill="none" stroke="rgba(145,166,183,.13)" strokeWidth="1" /></pattern></defs>
        <rect x="20" y="25" width="680" height="370" fill="url(#parabola-standard-grid)" />
        <line x1="30" y1={ORIGIN.y} x2="690" y2={ORIGIN.y} className="senior-axis" /><line x1={ORIGIN.x} y1="25" x2={ORIGIN.x} y2="395" className="senior-axis" />
        <line className="parabola-directrix" {...directrixLine} />
        <path className="parabola-curve-path" d={curvePath(p, orientation)} fill="none" stroke="#70d8c0" strokeWidth="3" />
        <line className="parabola-focus-segment" x1={svgPoint.x} y1={svgPoint.y} x2={svgFocus.x} y2={svgFocus.y} />
        <line className="parabola-directrix-perpendicular" x1={svgPoint.x} y1={svgPoint.y} x2={svgFoot.x} y2={svgFoot.y} />
        <circle className="parabola-focus-point" cx={svgFocus.x} cy={svgFocus.y} r="6" /><text x={svgFocus.x + 9} y={svgFocus.y - 10} className="senior-svg-label">F</text>
        <circle cx={ORIGIN.x} cy={ORIGIN.y} r="4" fill="#e7edf4" /><text x={ORIGIN.x + 8} y={ORIGIN.y + 17} className="senior-svg-small">O</text>
        <circle className="parabola-moving-point" cx={svgPoint.x} cy={svgPoint.y} r="7" fill="#f0c66f" stroke="#111d2c" strokeWidth="2" /><text x={svgPoint.x + 10} y={svgPoint.y < 40 ? svgPoint.y + 20 : svgPoint.y - 10} className="senior-svg-label parabola-point-label">P</text>
        <text x="36" y="52" className="senior-svg-kicker">顶点 O · {orientationLabel} · 仅显示有限曲线片段</text><text x="36" y="71" className="senior-svg-small">焦点连线与准线垂线展示定义</text>
        <text x="672" y={ORIGIN.y - 9} className="senior-svg-small">x</text><text x={ORIGIN.x + 9} y="42" className="senior-svg-small">y</text>
        <text x={isVertical ? 40 : ORIGIN.x - p * SCALE - 42} y={isVertical ? ORIGIN.y + p * SCALE + 18 : 42} className="senior-svg-label">准线</text>
      </svg>
      <div className="senior-animation-readout parabola-standard-readout"><span>标准方程<strong>{equation}</strong></span><span>焦点与准线<strong>F={coordinateText(focus)}；{isVertical ? `y=${coordinate(directrix)}` : `x=${coordinate(directrix)}`}</strong></span><span>动点读数<strong>P={coordinateText(point)}；t={rounded(parameter)}</strong></span><span>定义验证<strong>PF={rounded(focusDistance)}；到准线={rounded(directrixDistance)}</strong></span></div>
      <p className="senior-animation-note">p&gt;0；参数点为 {isVertical ? 'P(t)=(2pt,pt²)' : 'P(t)=(pt²,2pt)'}。交互范围 p=1–5、|t|≤0.65 仅作演示，不限制一般抛物线定义。</p>
    </div>
  );
}
