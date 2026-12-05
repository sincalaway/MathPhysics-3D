import { hyperbolaPoint, type HyperbolaOrientation } from '../lib/hyperbola';
import { hyperbolaEccentricityModel } from '../lib/hyperbolaEccentricity';
import type { AnimationProps } from './types';

const ORIGIN = { x: 260, y: 230 };
const SCALE = 18;
const START_RATIO = 0.25;
const MAX_PARAMETER = 0.8;
const clamp = (value: number, minimum: number, maximum: number) => Math.max(minimum, Math.min(maximum, value));
const clampProgress = (value: number) => clamp(Number.isFinite(value) ? value : 0, 0, 1);
const numberText = (value: number, digits = 3) => Number(value.toFixed(digits)).toString();
const signed = (value: number) => value < 0 ? `−${numberText(Math.abs(value))}` : numberText(value);
const pointText = (x: number, y: number) => `(${signed(x)},${signed(y)})`;
const toSvg = (point: { x: number; y: number }) => ({ x: ORIGIN.x + point.x * SCALE, y: ORIGIN.y - point.y * SCALE });

function branchPath(
  major: number,
  conjugate: number,
  orientation: HyperbolaOrientation,
  branch: -1 | 1,
): string {
  const segments = 56;
  return Array.from({ length: segments + 1 }, (_, index) => {
    const parameter = -MAX_PARAMETER + (2 * MAX_PARAMETER * index) / segments;
    const point = toSvg(hyperbolaPoint(major, conjugate, orientation, branch, parameter));
    return `${index === 0 ? 'M' : 'L'} ${point.x.toFixed(2)} ${point.y.toFixed(2)}`;
  }).join(' ');
}

export default function HyperbolaEccentricityAnimation({ params, progress }: AnimationProps) {
  const major = clamp(Number.isFinite(params.transverseSemiAxis) ? params.transverseSemiAxis : 3, 2, 4);
  const targetRatio = clamp(Number.isFinite(params.axisRatio) ? params.axisRatio : 1.25, START_RATIO, 2);
  const currentProgress = clampProgress(progress);
  const axisRatio = START_RATIO + (targetRatio - START_RATIO) * currentProgress;
  const orientation: HyperbolaOrientation = params.orientation === 1 ? 'vertical' : 'horizontal';
  const model = hyperbolaEccentricityModel(major, axisRatio);
  const isVertical = orientation === 'vertical';
  const orientationLabel = isVertical ? '竖直实轴' : '水平实轴';
  const equation = isVertical
    ? `y²/${numberText(major ** 2)} − x²/${numberText(model.conjugateSemiAxis ** 2)} = 1`
    : `x²/${numberText(major ** 2)} − y²/${numberText(model.conjugateSemiAxis ** 2)} = 1`;
  const ratioText = axisRatio.toFixed(3);
  const targetRatioText = targetRatio.toFixed(2);
  const eccentricityText = model.eccentricity.toFixed(3);
  const focalText = numberText(model.focalDistance);
  const focus1 = toSvg(isVertical ? { x: 0, y: -model.focalDistance } : { x: -model.focalDistance, y: 0 });
  const focus2 = toSvg(isVertical ? { x: 0, y: model.focalDistance } : { x: model.focalDistance, y: 0 });
  const vertex1 = toSvg(isVertical ? { x: 0, y: -major } : { x: -major, y: 0 });
  const vertex2 = toSvg(isVertical ? { x: 0, y: major } : { x: major, y: 0 });
  const coVertex1 = toSvg(isVertical ? { x: -model.conjugateSemiAxis, y: 0 } : { x: 0, y: -model.conjugateSemiAxis });
  const coVertex2 = toSvg(isVertical ? { x: model.conjugateSemiAxis, y: 0 } : { x: 0, y: model.conjugateSemiAxis });
  const focusDescription = `F₁=${pointText(isVertical ? 0 : -model.focalDistance, isVertical ? -model.focalDistance : 0)}，F₂=${pointText(isVertical ? 0 : model.focalDistance, isVertical ? model.focalDistance : 0)}`;
  const slope = isVertical ? 1 / axisRatio : axisRatio;
  const lineHalfX = Math.min(12, 9 / slope);
  const rectangleHalfWidth = (isVertical ? model.conjugateSemiAxis : major) * SCALE;
  const rectangleHalfHeight = (isVertical ? major : model.conjugateSemiAxis) * SCALE;
  const rectangleLeft = ORIGIN.x - rectangleHalfWidth;
  const rectangleTop = ORIGIN.y - rectangleHalfHeight;
  const ariaDescription = `中心在原点的${orientationLabel}双曲线，方程 ${equation}；a=${numberText(major)}，b=${numberText(model.conjugateSemiAxis)}，c=${focalText}；半轴比 b/a=${ratioText}；离心率 e=c/a=${eccentricityText}，大于 1；${focusDescription}`;

  return (
    <div
      className="senior-animation-stage hyperbola-eccentricity-stage"
      data-testid="hyperbola-eccentricity-stage"
      data-progress={currentProgress.toFixed(2)}
      data-axis-ratio={ratioText}
      data-eccentricity={eccentricityText}
      role="region"
      aria-label="双曲线离心率与半轴比动画，可横向滚动查看；聚焦后使用左右方向键"
      tabIndex={0}
    >
      <svg className="senior-svg" viewBox="0 0 760 460" role="img" aria-label={ariaDescription}>
        <defs>
          <pattern id="hyperbola-eccentricity-grid" width={SCALE} height={SCALE} patternUnits="userSpaceOnUse" x={ORIGIN.x % SCALE} y={ORIGIN.y % SCALE}>
            <path d={`M ${SCALE} 0 L 0 0 0 ${SCALE}`} fill="none" stroke="rgba(145,166,183,.13)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect x="34" y="34" width="456" height="384" fill="url(#hyperbola-eccentricity-grid)" />
        <line x1="38" y1={ORIGIN.y} x2="490" y2={ORIGIN.y} className="senior-axis" />
        <line x1={ORIGIN.x} y1="40" x2={ORIGIN.x} y2="418" className="senior-axis" />
        <line x1={ORIGIN.x - lineHalfX * SCALE} y1={ORIGIN.y + slope * lineHalfX * SCALE} x2={ORIGIN.x + lineHalfX * SCALE} y2={ORIGIN.y - slope * lineHalfX * SCALE} className="senior-guide" stroke="#a399ff" strokeDasharray="6 5" />
        <line x1={ORIGIN.x - lineHalfX * SCALE} y1={ORIGIN.y - slope * lineHalfX * SCALE} x2={ORIGIN.x + lineHalfX * SCALE} y2={ORIGIN.y + slope * lineHalfX * SCALE} className="senior-guide" stroke="#a399ff" strokeDasharray="6 5" />
        <rect x={rectangleLeft} y={rectangleTop} width={2 * rectangleHalfWidth} height={2 * rectangleHalfHeight} fill="rgba(163,153,255,.025)" stroke="rgba(163,153,255,.5)" strokeDasharray="5 5" />
        <path className="hyperbola-eccentricity-branch" d={branchPath(major, model.conjugateSemiAxis, orientation, -1)} fill="none" stroke="#70d8c0" strokeWidth="2.5" />
        <path className="hyperbola-eccentricity-branch" d={branchPath(major, model.conjugateSemiAxis, orientation, 1)} fill="none" stroke="#70d8c0" strokeWidth="2.5" />
        <line x1={vertex1.x} y1={vertex1.y} x2={vertex2.x} y2={vertex2.y} stroke="rgba(112,216,192,.35)" strokeDasharray="4 5" />
        <line x1={coVertex1.x} y1={coVertex1.y} x2={coVertex2.x} y2={coVertex2.y} stroke="rgba(115,200,255,.38)" strokeDasharray="4 5" />
        <circle cx={ORIGIN.x} cy={ORIGIN.y} r="3.5" fill="#e7edf4" />
        <text x={ORIGIN.x + 8} y={ORIGIN.y + 16} className="senior-svg-small">O</text>
        <circle cx={vertex1.x} cy={vertex1.y} r="4.5" fill="#70d8c0" />
        <circle cx={vertex2.x} cy={vertex2.y} r="4.5" fill="#70d8c0" />
        <circle cx={coVertex1.x} cy={coVertex1.y} r="4" fill="#73c8ff" />
        <circle cx={coVertex2.x} cy={coVertex2.y} r="4" fill="#73c8ff" />
        <circle cx={focus1.x} cy={focus1.y} r="5.5" fill="#f0c66f" stroke="#111d2c" strokeWidth="2" />
        <circle cx={focus2.x} cy={focus2.y} r="5.5" fill="#f0c66f" stroke="#111d2c" strokeWidth="2" />
        <text x={focus1.x - 19} y={focus1.y - 11} className="senior-svg-label">F₁</text>
        <text x={focus2.x + 8} y={focus2.y - 11} className="senior-svg-label">F₂</text>
        <text x={isVertical ? ORIGIN.x + 9 : vertex2.x + 8} y={isVertical ? vertex2.y - 8 : ORIGIN.y + 17} className="senior-svg-small">a</text>
        <text x={isVertical ? coVertex2.x + 7 : coVertex2.x + 8} y={isVertical ? coVertex2.y + 15 : coVertex2.y - 8} className="senior-svg-small">b</text>
        <text x="476" y={ORIGIN.y - 9} className="senior-svg-small">x</text>
        <text x={ORIGIN.x + 9} y="54" className="senior-svg-small">y</text>
        <text x="48" y="57" className="senior-svg-kicker">{orientationLabel} · 中心 O=(0,0)</text>
        <text x="48" y="78" className="senior-svg-small">渐近线穿过中心矩形的对角线</text>

        <g aria-hidden="true">
          <rect x="516" y="74" width="214" height="310" rx="8" fill="rgba(255,255,255,.025)" stroke="rgba(190,213,239,.18)" />
          <text x="534" y="108" className="senior-svg-kicker">焦距比例决定离心率</text>
          <text x="534" y="146" className="senior-svg-label">c² = a² + b²</text>
          <text x="534" y="179" className="senior-svg-label">e = c / a</text>
          <text x="534" y="213" className="senior-svg-small">e² = 1 + (b/a)²</text>
          <text x="534" y="243" className="senior-svg-small">e = √(1 + (b/a)²)</text>
          <rect x="534" y="265" width="176" height="12" rx="6" fill="rgba(145,166,183,.2)" />
          <rect x="534" y="265" width={176 * Math.min(1, (model.eccentricity - 1) / 1.5)} height="12" rx="6" fill="#f0c66f" />
          <text x="534" y="305" className="senior-svg-label">当前 e = {eccentricityText}（&gt;1）</text>
          <text x="534" y="333" className="senior-svg-small">当前 b/a = {ratioText}</text>
          <text x="534" y="359" className="senior-svg-small">目标 b/a = {targetRatioText}</text>
        </g>
      </svg>
      <div className="senior-animation-readout hyperbola-eccentricity-readout">
        <span>标准方程<strong>{equation}</strong></span>
        <span>半轴与焦距<strong>a={numberText(major)}，b={numberText(model.conjugateSemiAxis)}，c={focalText}</strong></span>
        <span>当前半轴比<strong>b/a={ratioText}</strong></span>
        <span>离心率<strong>e=c/a={eccentricityText}（始终大于 1）</strong></span>
        <span>反向关系<strong>b/a=√(e²−1)</strong></span>
      </div>
      <p className="senior-animation-note">播放进度把 b/a 从 0.25 连续变到目标值；a 只改变整体尺寸，不改变 e。水平与竖直标准式使用相同的 e—b/a 关系，交互数值范围仅为示例。</p>
    </div>
  );
}
