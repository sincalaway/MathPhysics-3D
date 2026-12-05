import { hyperbolaAsymptoteSlope, hyperbolaCenterToFocusDistance, hyperbolaFocalDistanceDifference, hyperbolaFoci, hyperbolaPoint, type HyperbolaBranch, type HyperbolaOrientation } from '../lib/hyperbola';
import type { AnimationProps } from './types';

const ORIGIN = { x: 360, y: 210 };
const SCALE = 24;
const MAX_PARAMETER = 0.9;
const X_LIMIT = 13.35;
const Y_LIMIT = 7.45;
const clampProgress = (value: number) => Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));
const rounded = (value: number) => Number(value.toFixed(3)).toString();
const coordinate = (value: number) => {
  const formatted = rounded(Math.abs(value));
  return value < 0 ? `−${formatted}` : formatted;
};
const coordinateText = (x: number, y: number) => `(${coordinate(x)},${coordinate(y)})`;
const toSvg = (point: { x: number; y: number }) => ({ x: ORIGIN.x + point.x * SCALE, y: ORIGIN.y - point.y * SCALE });

function curvePath(major: number, conjugate: number, orientation: HyperbolaOrientation, branch: HyperbolaBranch): string {
  const segments = 64;
  return Array.from({ length: segments + 1 }, (_, index) => {
    const parameter = -MAX_PARAMETER + (2 * MAX_PARAMETER * index) / segments;
    const point = toSvg(hyperbolaPoint(major, conjugate, orientation, branch, parameter));
    return `${index === 0 ? 'M' : 'L'} ${point.x.toFixed(2)} ${point.y.toFixed(2)}`;
  }).join(' ');
}

export default function HyperbolaStandardFormAnimation({ params, progress }: AnimationProps) {
  const major = Math.min(5, Math.max(1, Math.round(params.major ?? 3)));
  const conjugate = Math.min(5, Math.max(1, Math.round(params.conjugate ?? 4)));
  const orientation: HyperbolaOrientation = params.orientation === 1 ? 'vertical' : 'horizontal';
  const branch: HyperbolaBranch = params.branch === -1 ? -1 : 1;
  const centerToFocus = hyperbolaCenterToFocusDistance(major, conjugate);
  const parameter = MAX_PARAMETER * (2 * clampProgress(progress) - 1);
  const movingPoint = hyperbolaPoint(major, conjugate, orientation, branch, parameter);
  const distanceDifference = hyperbolaFocalDistanceDifference(major, conjugate, orientation, branch, parameter);
  const [focus1, focus2] = hyperbolaFoci(major, conjugate, orientation);
  const p = toSvg(movingPoint);
  const f1 = toSvg(focus1);
  const f2 = toSvg(focus2);
  const isVertical = orientation === 'vertical';
  const orientationLabel = isVertical ? '竖直实轴' : '水平实轴';
  const branchLabel = branch === 1 ? (isVertical ? '上支' : '右支') : (isVertical ? '下支' : '左支');
  const equation = isVertical
    ? `y²/${major * major} − x²/${conjugate * conjugate} = 1`
    : `x²/${major * major} − y²/${conjugate * conjugate} = 1`;
  const asymptoteEquation = isVertical
    ? `y = ±(${major}/${conjugate})x`
    : `y = ±(${conjugate}/${major})x`;
  const slope = hyperbolaAsymptoteSlope(major, conjugate, orientation);
  const lineHalfX = Math.min(X_LIMIT, Y_LIMIT / slope);
  const focusDescription = `F₁=${coordinateText(focus1.x, focus1.y)}，F₂=${coordinateText(focus2.x, focus2.y)}`;
  const focalLabel = Number.isInteger(centerToFocus) ? `中心到焦点距离 c = ${centerToFocus}` : `中心到焦点距离 c ≈ ${rounded(centerToFocus)}`;
  const pointDescription = `P≈${coordinateText(movingPoint.x, movingPoint.y)}`;
  const differenceReadout = `|PF₁−PF₂| ≈ ${rounded(distanceDifference)}；理论值 2a=${2 * major}`;
  const ariaDescription = `中心在原点的${orientationLabel}双曲线，a=${major}，b=${conjugate}，方程 ${equation}；焦点 ${focusDescription}；渐近线 ${asymptoteEquation}；当前${branchLabel}上的${pointDescription}；焦点距离差 ${differenceReadout}`;
  const activeBranchPath = curvePath(major, conjugate, orientation, branch);
  const oppositeBranchPath = curvePath(major, conjugate, orientation, branch === 1 ? -1 : 1);
  const rectangleHalfWidth = (isVertical ? conjugate : major) * SCALE;
  const rectangleHalfHeight = (isVertical ? major : conjugate) * SCALE;
  const rectangleLeft = ORIGIN.x - rectangleHalfWidth;
  const rectangleTop = ORIGIN.y - rectangleHalfHeight;
  const centerLabel = isVertical ? 'a 沿 y 轴' : 'a 沿 x 轴';

  return (
    <div className="senior-animation-stage hyperbola-standard-stage" role="region" aria-label="双曲线标准方程与焦点动画，可横向滚动查看；聚焦后使用左右方向键" tabIndex={0}>
      <svg className="senior-svg" viewBox="0 0 720 420" role="img" aria-label={ariaDescription}>
        <defs>
          <pattern id="hyperbola-standard-grid" width={SCALE} height={SCALE} patternUnits="userSpaceOnUse" x={ORIGIN.x % SCALE} y={ORIGIN.y % SCALE}>
            <path d={`M ${SCALE} 0 L 0 0 0 ${SCALE}`} fill="none" stroke="rgba(145,166,183,.13)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect x="20" y="25" width="680" height="370" fill="url(#hyperbola-standard-grid)" />
        <line x1="30" y1={ORIGIN.y} x2="690" y2={ORIGIN.y} className="senior-axis" />
        <line x1={ORIGIN.x} y1="25" x2={ORIGIN.x} y2="395" className="senior-axis" />
        <line x1={ORIGIN.x - lineHalfX * SCALE} y1={ORIGIN.y + slope * lineHalfX * SCALE} x2={ORIGIN.x + lineHalfX * SCALE} y2={ORIGIN.y - slope * lineHalfX * SCALE} className="senior-guide" stroke="#a399ff" strokeDasharray="6 5" />
        <line x1={ORIGIN.x - lineHalfX * SCALE} y1={ORIGIN.y - slope * lineHalfX * SCALE} x2={ORIGIN.x + lineHalfX * SCALE} y2={ORIGIN.y + slope * lineHalfX * SCALE} className="senior-guide" stroke="#a399ff" strokeDasharray="6 5" />
        <rect className="hyperbola-guide-rectangle" x={rectangleLeft} y={rectangleTop} width={2 * rectangleHalfWidth} height={2 * rectangleHalfHeight} fill="rgba(163,153,255,.035)" stroke="rgba(163,153,255,.72)" strokeWidth="1.3" strokeDasharray="5 5" />
        <path className="hyperbola-branch-path" d={oppositeBranchPath} fill="none" stroke="#70d8c0" strokeOpacity=".38" strokeWidth="2.2" />
        <path className="hyperbola-branch-path" d={activeBranchPath} fill="none" stroke="#70d8c0" strokeWidth="2.8" />
        <line x1={p.x} y1={p.y} x2={f1.x} y2={f1.y} stroke="#f0c66f" strokeWidth="1.6" strokeDasharray="5 4" />
        <line x1={p.x} y1={p.y} x2={f2.x} y2={f2.y} stroke="#73c8ff" strokeWidth="1.6" strokeDasharray="5 4" />
        <circle cx={f1.x} cy={f1.y} r="5.5" fill="#f0c66f" stroke="#111d2c" strokeWidth="2" />
        <circle cx={f2.x} cy={f2.y} r="5.5" fill="#f0c66f" stroke="#111d2c" strokeWidth="2" />
        <text x={f1.x - 19} y={f1.y - 12} className="senior-svg-label">F₁</text>
        <text x={f2.x + 10} y={f2.y - 12} className="senior-svg-label">F₂</text>
        <circle cx={ORIGIN.x} cy={ORIGIN.y} r="3.5" fill="#e7edf4" />
        <text x={ORIGIN.x + 8} y={ORIGIN.y + 17} className="senior-svg-small">O</text>
        <circle cx={isVertical ? ORIGIN.x : ORIGIN.x - major * SCALE} cy={isVertical ? ORIGIN.y - major * SCALE : ORIGIN.y} r="4.5" fill="#a399ff" />
        <circle cx={isVertical ? ORIGIN.x : ORIGIN.x + major * SCALE} cy={isVertical ? ORIGIN.y + major * SCALE : ORIGIN.y} r="4.5" fill="#a399ff" />
        <circle cx={isVertical ? ORIGIN.x - conjugate * SCALE : ORIGIN.x} cy={isVertical ? ORIGIN.y : ORIGIN.y - conjugate * SCALE} r="4" fill="#73c8ff" />
        <circle cx={isVertical ? ORIGIN.x + conjugate * SCALE : ORIGIN.x} cy={isVertical ? ORIGIN.y : ORIGIN.y + conjugate * SCALE} r="4" fill="#73c8ff" />
        <text x={isVertical ? ORIGIN.x + 8 : ORIGIN.x + major * SCALE + 7} y={isVertical ? ORIGIN.y - major * SCALE - 8 : ORIGIN.y + 17} className="senior-svg-small">a</text>
        <text x={isVertical ? ORIGIN.x + conjugate * SCALE + 7 : ORIGIN.x + 8} y={isVertical ? ORIGIN.y + 15 : ORIGIN.y - conjugate * SCALE - 8} className="senior-svg-small">b</text>
        <text x="672" y={ORIGIN.y - 9} className="senior-svg-small">x</text>
        <text x={ORIGIN.x + 9} y="42" className="senior-svg-small">y</text>
        <circle className="hyperbola-moving-point" cx={p.x} cy={p.y} r="7" fill="#f0c66f" stroke="#111d2c" strokeWidth="2" />
        <text x={p.x + 10} y={p.y - 10} className="senior-svg-label">P</text>
        <text x="36" y="52" className="senior-svg-kicker">{orientationLabel} · {branchLabel} · 仅显示有限曲线片段</text>
        <text x="36" y="71" className="senior-svg-small">中心矩形半边为 a、b；渐近线穿过矩形对角线</text>
        <text x="558" y="52" className="senior-svg-label">{centerLabel}</text>
      </svg>
      <div className="senior-animation-readout hyperbola-standard-readout">
        <span>标准方程<strong>{equation}</strong></span>
        <span>焦点与中心距<strong>{focusDescription}；{focalLabel}</strong></span>
        <span>渐近线<strong>{asymptoteEquation}</strong></span>
        <span>焦点距离差<strong>{differenceReadout}</strong></span>
      </div>
      <p className="senior-animation-note">实轴与共轭轴半长 a、b 可独立取正值；曲线由双曲参数式生成，图中只绘制有限参数片段。渐近线是曲线的趋近方向，并不与双曲线分支相交。</p>
    </div>
  );
}
