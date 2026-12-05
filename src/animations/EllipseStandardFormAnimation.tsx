import { ellipseFocalDistance, ellipseFocalDistanceSum, ellipsePoint, type EllipseOrientation } from '../lib/ellipse';
import type { AnimationProps } from './types';

const ORIGIN = { x: 360, y: 210 };
const SCALE = 30;
const MAJOR = 5;
const clampProgress = (value: number) => Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));
const rounded = (value: number) => Number(value.toFixed(3)).toString();
const coordinate = (value: number) => Number.isInteger(value) ? `${value}` : rounded(value);
const coordinateText = (x: number, y: number) => `(${coordinate(x)},${coordinate(y)})`;

export default function EllipseStandardFormAnimation({ params, progress }: AnimationProps) {
  const minor = Math.min(MAJOR, Math.max(1, Math.round(params.minor ?? 3)));
  const orientation: EllipseOrientation = params.orientation === 1 ? 'vertical' : 'horizontal';
  const focalDistance = ellipseFocalDistance(MAJOR, minor);
  const angle = 2 * Math.PI * (clampProgress(progress) + 0.125);
  const movingPoint = ellipsePoint(MAJOR, minor, orientation, angle);
  const distanceSum = ellipseFocalDistanceSum(MAJOR, minor, orientation, angle);
  const focus1 = orientation === 'horizontal' ? { x: -focalDistance, y: 0 } : { x: 0, y: -focalDistance };
  const focus2 = orientation === 'horizontal' ? { x: focalDistance, y: 0 } : { x: 0, y: focalDistance };
  const toSvg = (point: { x: number; y: number }) => ({ x: ORIGIN.x + point.x * SCALE, y: ORIGIN.y - point.y * SCALE });
  const p = toSvg(movingPoint);
  const f1 = toSvg(focus1);
  const f2 = toSvg(focus2);
  const isVertical = orientation === 'vertical';
  const radiusX = (isVertical ? minor : MAJOR) * SCALE;
  const radiusY = (isVertical ? MAJOR : minor) * SCALE;
  const equation = isVertical
    ? `x²/${minor * minor} + y²/25 = 1`
    : `x²/25 + y²/${minor * minor} = 1`;
  const focalLabel = Number.isInteger(focalDistance) ? `c = ${focalDistance}` : `c ≈ ${rounded(focalDistance)}`;
  const focusDescription = focalDistance === 0
    ? 'F₁=F₂=O=(0,0)'
    : isVertical
      ? `F₁=${coordinateText(0, -focalDistance)}，F₂=${coordinateText(0, focalDistance)}`
      : `F₁=${coordinateText(-focalDistance, 0)}，F₂=${coordinateText(focalDistance, 0)}`;
  const focusSum = `PF₁+PF₂ ≈ ${rounded(distanceSum)}；理论值 2a=10`;
  const pointDescription = `P≈${coordinateText(movingPoint.x, movingPoint.y)}`;
  const ariaDescription = `中心在原点的${isVertical ? '竖直' : '水平'}椭圆，a=5，b=${minor}，${focalLabel}，标准方程 ${equation}；焦点 ${focusDescription}；点 ${pointDescription}；焦点距离和 ${focusSum}${minor === MAJOR ? '；这是圆，两个焦点重合' : ''}`;
  const shortAxisLabel = isVertical
    ? { x: ORIGIN.x + minor * SCALE + 8, y: ORIGIN.y - 8 }
    : { x: ORIGIN.x + 8, y: ORIGIN.y - minor * SCALE + (minor === MAJOR ? 14 : -8) };
  const focusColor = '#f0c66f';

  return (
    <div className="senior-animation-stage ellipse-standard-stage" role="region" aria-label="椭圆标准方程与焦点动画，可横向滚动查看；聚焦后使用左右方向键" tabIndex={0}>
      <svg className="senior-svg" viewBox="0 0 720 420" role="img" aria-label={ariaDescription}>
        <defs>
          <pattern id="ellipse-standard-grid" width={SCALE} height={SCALE} patternUnits="userSpaceOnUse" x={ORIGIN.x % SCALE} y={ORIGIN.y % SCALE}>
            <path d={`M ${SCALE} 0 L 0 0 0 ${SCALE}`} fill="none" stroke="rgba(145,166,183,.13)" strokeWidth="1" />
          </pattern>
          <marker id="ellipse-focus-arrow" markerWidth="7" markerHeight="7" refX="5.8" refY="3.5" orient="auto">
            <path d="M0,0 L0,7 L7,3.5 z" fill="#f0c66f" />
          </marker>
        </defs>
        <rect x="20" y="28" width="680" height="360" fill="url(#ellipse-standard-grid)" />
        <line x1="30" y1={ORIGIN.y} x2="690" y2={ORIGIN.y} className="senior-axis" />
        <line x1={ORIGIN.x} y1="35" x2={ORIGIN.x} y2="385" className="senior-axis" />
        <line
          x1={isVertical ? ORIGIN.x : ORIGIN.x - MAJOR * SCALE}
          y1={isVertical ? ORIGIN.y - MAJOR * SCALE : ORIGIN.y}
          x2={isVertical ? ORIGIN.x : ORIGIN.x + MAJOR * SCALE}
          y2={isVertical ? ORIGIN.y + MAJOR * SCALE : ORIGIN.y}
          className="senior-guide"
          stroke="#70d8c0"
          strokeDasharray="6 4"
        />
        <line
          x1={isVertical ? ORIGIN.x - minor * SCALE : ORIGIN.x}
          y1={isVertical ? ORIGIN.y : ORIGIN.y - minor * SCALE}
          x2={isVertical ? ORIGIN.x + minor * SCALE : ORIGIN.x}
          y2={isVertical ? ORIGIN.y : ORIGIN.y + minor * SCALE}
          className="senior-guide"
          stroke="#73c8ff"
          strokeDasharray="4 5"
        />
        <ellipse
          cx={ORIGIN.x}
          cy={ORIGIN.y}
          rx={radiusX}
          ry={radiusY}
          fill="rgba(112,216,192,.07)"
          stroke="#70d8c0"
          strokeWidth="2.5"
        />
        <line x1={p.x} y1={p.y} x2={f1.x} y2={f1.y} stroke={focusColor} strokeWidth="1.8" strokeDasharray="5 4" markerEnd="url(#ellipse-focus-arrow)" />
        <line x1={p.x} y1={p.y} x2={f2.x} y2={f2.y} stroke="#73c8ff" strokeWidth="1.8" strokeDasharray="5 4" />
        <circle cx={ORIGIN.x} cy={ORIGIN.y} r="3.5" fill="#e7edf4" />
        <text x={ORIGIN.x + 8} y={ORIGIN.y + 17} className="senior-svg-small">O</text>
        {focalDistance === 0 ? (
          <g>
            <circle className="ellipse-focus" cx={ORIGIN.x} cy={ORIGIN.y} r="7" fill={focusColor} stroke="#111d2c" strokeWidth="2" />
            <text x={ORIGIN.x + 12} y={ORIGIN.y - 8} className="senior-svg-label">F₁=F₂=O</text>
          </g>
        ) : (
          <g>
            <circle className="ellipse-focus" cx={f1.x} cy={f1.y} r="6" fill={focusColor} stroke="#111d2c" strokeWidth="2" />
            <circle className="ellipse-focus" cx={f2.x} cy={f2.y} r="6" fill={focusColor} stroke="#111d2c" strokeWidth="2" />
            <text x={f1.x - 18} y={f1.y - 12} className="senior-svg-label">F₁</text>
            <text x={f2.x + 10} y={f2.y - 12} className="senior-svg-label">F₂</text>
          </g>
        )}
        <circle cx={isVertical ? ORIGIN.x : ORIGIN.x - MAJOR * SCALE} cy={isVertical ? ORIGIN.y - MAJOR * SCALE : ORIGIN.y} r="4.5" fill="#70d8c0" />
        <circle cx={isVertical ? ORIGIN.x : ORIGIN.x + MAJOR * SCALE} cy={isVertical ? ORIGIN.y + MAJOR * SCALE : ORIGIN.y} r="4.5" fill="#70d8c0" />
        <circle cx={isVertical ? ORIGIN.x - minor * SCALE : ORIGIN.x} cy={isVertical ? ORIGIN.y : ORIGIN.y - minor * SCALE} r="4" fill="#73c8ff" />
        <circle cx={isVertical ? ORIGIN.x + minor * SCALE : ORIGIN.x} cy={isVertical ? ORIGIN.y : ORIGIN.y + minor * SCALE} r="4" fill="#73c8ff" />
        <text x="672" y={ORIGIN.y - 9} className="senior-svg-small">x</text>
        <text x={ORIGIN.x + 9} y="48" className="senior-svg-small">y</text>
        <text x={isVertical ? ORIGIN.x + 9 : ORIGIN.x + MAJOR * SCALE + 7} y={isVertical ? ORIGIN.y + MAJOR * SCALE + 4 : ORIGIN.y + 4} className="senior-svg-small">长轴顶点</text>
        <text x={shortAxisLabel.x} y={shortAxisLabel.y} className="senior-svg-small">短轴端点</text>
        <circle cx={p.x} cy={p.y} r="7" fill="#f0c66f" stroke="#111d2c" strokeWidth="2" />
        <text x={p.x + 10} y={p.y - 10} className="senior-svg-label">P</text>
        <text x="36" y="55" className="senior-svg-kicker">{isVertical ? '竖直长轴' : '水平长轴'} · 点 P 沿椭圆运动</text>
        {minor === MAJOR && <text x="545" y="55" className="senior-svg-label">圆的边界：焦点重合</text>}
      </svg>
      <div className="senior-animation-readout ellipse-standard-readout">
        <span>标准方程<strong>{equation}</strong></span>
        <span>焦点<strong>{focusDescription}；{focalLabel}</strong></span>
        <span>焦点距离和<strong>{focusSum}</strong></span>
      </div>
      <p className="senior-animation-note">点 P 由椭圆参数式生成；距离和以三位小数近似显示，理论值始终为 2a。b=a 时椭圆成为圆，焦点合并于中心。</p>
    </div>
  );
}
