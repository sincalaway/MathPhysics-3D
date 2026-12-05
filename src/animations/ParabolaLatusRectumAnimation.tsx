import { parabolaLatusRectumModel, type ParabolaLatusRectumOrientation, type Point2D } from '../lib/parabolaLatusRectum';
import type { AnimationProps } from './types';

const SCALE = 16;
const MAX_PARAMETER = 1.35;
const clampProgress = (value: number) => Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));
const rounded = (value: number) => Number(value.toFixed(3)).toString();
const coordinate = (value: number) => value < 0 ? `−${rounded(Math.abs(value))}` : rounded(value);
const coordinateText = (point: Point2D) => `(${coordinate(point.x)},${coordinate(point.y)})`;

function toSvg(point: Point2D, origin: Point2D): Point2D {
  return { x: origin.x + point.x * SCALE, y: origin.y - point.y * SCALE };
}

function curvePath(p: number, orientation: ParabolaLatusRectumOrientation, origin: Point2D): string {
  const segments = 72;
  return Array.from({ length: segments + 1 }, (_, index) => {
    const t = -MAX_PARAMETER + (2 * MAX_PARAMETER * index) / segments;
    const point = orientation === 'horizontal'
      ? { x: p * t * t, y: 2 * p * t }
      : { x: 2 * p * t, y: p * t * t };
    const svgPoint = toSvg(point, origin);
    return `${index === 0 ? 'M' : 'L'} ${svgPoint.x.toFixed(2)} ${svgPoint.y.toFixed(2)}`;
  }).join(' ');
}

export default function ParabolaLatusRectumAnimation({ params, progress }: AnimationProps) {
  const pValue = Number.isFinite(params.p) ? params.p : 3;
  const p = Math.min(5, Math.max(1, pValue));
  const orientation: ParabolaLatusRectumOrientation = params.orientation === 1 ? 'vertical' : 'horizontal';
  const model = parabolaLatusRectumModel(p, orientation);
  const amount = clampProgress(progress);
  const isVertical = orientation === 'vertical';
  const orientationLabel = isVertical ? '竖直向上' : '水平向右';
  const origin = { x: 260, y: isVertical ? 365 : 240 };
  const svgFocus = toSvg(model.focus, origin);
  const svgEndpoints = model.endpoints.map((point) => toSvg(point, origin));
  const halfVisibleLength = 2 * p * amount;
  const activeEndpoints: [Point2D, Point2D] = isVertical
    ? [{ x: -halfVisibleLength, y: p }, { x: halfVisibleLength, y: p }]
    : [{ x: p, y: -halfVisibleLength }, { x: p, y: halfVisibleLength }];
  const activeSvgEndpoints = activeEndpoints.map((point) => toSvg(point, origin));
  const lineEquation = isVertical ? `y=${coordinate(p)}` : `x=${coordinate(p)}`;
  const endpointLabel = model.endpoints.map(coordinateText).join('、');
  const ariaDescription = `顶点在原点、${orientationLabel}的抛物线 ${model.equation}；焦点 F=${coordinateText(model.focus)}；通径所在直线 ${lineEquation}；端点 ${endpointLabel}；通径长度 ${rounded(model.length)}；当前已展开 ${Math.round(amount * 100)}%`;

  return (
    <div className="senior-animation-stage parabola-latus-rectum-stage" role="region" aria-label="标准抛物线通径动画，可横向滚动查看；聚焦后使用左右方向键" tabIndex={0}>
      <svg className="senior-svg" viewBox="0 0 680 480" role="img" aria-label={ariaDescription}>
        <defs>
          <pattern id="parabola-latus-grid" width={SCALE} height={SCALE} patternUnits="userSpaceOnUse" x={origin.x % SCALE} y={origin.y % SCALE}>
            <path d={`M ${SCALE} 0 L 0 0 0 ${SCALE}`} fill="none" stroke="rgba(145,166,183,.13)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect x="30" y="30" width="620" height="420" fill="url(#parabola-latus-grid)" />
        <line x1="30" y1={origin.y} x2="650" y2={origin.y} className="senior-axis" />
        <line x1={origin.x} y1="30" x2={origin.x} y2="450" className="senior-axis" />
        <path d={curvePath(p, orientation, origin)} fill="none" stroke="#70d8c0" strokeWidth="3" />
        <line
          x1={svgEndpoints[0].x}
          y1={svgEndpoints[0].y}
          x2={svgEndpoints[1].x}
          y2={svgEndpoints[1].y}
          stroke="#f0c66f"
          strokeWidth="2"
          strokeDasharray="6 6"
          opacity=".52"
        />
        <line
          className="parabola-latus-rectum-active"
          x1={activeSvgEndpoints[0].x}
          y1={activeSvgEndpoints[0].y}
          x2={activeSvgEndpoints[1].x}
          y2={activeSvgEndpoints[1].y}
          stroke="#f0c66f"
          strokeWidth="5"
          strokeLinecap="round"
        />
        {svgEndpoints.map((point, index) => (
          <g key={index}>
            <circle cx={point.x} cy={point.y} r="6" fill="#f0c66f" stroke="#111d2c" strokeWidth="2" />
            <text x={point.x + (isVertical ? (index === 0 ? -22 : 10) : 10)} y={point.y - 9} className="senior-svg-label">{index === 0 ? 'A' : 'B'}</text>
          </g>
        ))}
        <circle className="parabola-focus-point" cx={svgFocus.x} cy={svgFocus.y} r="6" />
        <text x={svgFocus.x + 9} y={svgFocus.y - 10} className="senior-svg-label">F</text>
        <circle cx={origin.x} cy={origin.y} r="4" fill="#e7edf4" />
        <text x={origin.x + 8} y={origin.y + 17} className="senior-svg-small">O</text>
        <text x="38" y="55" className="senior-svg-kicker">顶点 O · {orientationLabel} · 通径经过焦点 F</text>
        <text x="38" y="76" className="senior-svg-small">过焦点且平行准线；虚线为完整通径</text>
        <text x="625" y={origin.y - 9} className="senior-svg-small">x</text>
        <text x={origin.x + 9} y="44" className="senior-svg-small">y</text>
      </svg>
      <div className="senior-animation-readout parabola-latus-rectum-readout">
        <span>标准方程<strong>{model.equation}</strong></span>
        <span>焦点与通径直线<strong>F={coordinateText(model.focus)}；{lineEquation}</strong></span>
        <span>通径端点<strong>{endpointLabel}</strong></span>
        <span>通径长度<strong>L = 4p = {rounded(model.length)}</strong></span>
      </div>
      <p className="senior-animation-note">p&gt;0。{isVertical ? 'x²=4py 时，在 y=p 处代入得 x=±2p。' : 'y²=4px 时，在 x=p 处代入得 y=±2p。'}进度表示通径线段从焦点向两端展开的比例。</p>
    </div>
  );
}
