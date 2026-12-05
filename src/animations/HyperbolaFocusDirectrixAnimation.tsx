import { hyperbolaFocusDirectrixModel, type HyperbolaFocusDirectrixBranch, type HyperbolaFocusDirectrixOrientation, type Point2D } from '../lib/hyperbolaFocusDirectrix';
import type { AnimationProps } from './types';

const ORIGIN = { x: 235, y: 230 };
const SCALE = 17;
const MAX_PARAMETER = 1.25;
const clamp = (value: number, minimum: number, maximum: number) => Math.max(minimum, Math.min(maximum, value));
const clampProgress = (value: number) => clamp(Number.isFinite(value) ? value : 0, 0, 1);
const numberText = (value: number, digits = 3) => Number(value.toFixed(digits)).toString();
const signed = (value: number) => value < 0 ? `−${numberText(Math.abs(value))}` : numberText(value);
const pointText = (point: Point2D) => `(${signed(point.x)}, ${signed(point.y)})`;
const toSvg = (point: Point2D) => ({ x: ORIGIN.x + point.x * SCALE, y: ORIGIN.y - point.y * SCALE });

function branchPath(
  transverseSemiAxis: number,
  conjugateSemiAxis: number,
  orientation: HyperbolaFocusDirectrixOrientation,
  branch: HyperbolaFocusDirectrixBranch,
): string {
  const segments = 72;
  return Array.from({ length: segments + 1 }, (_, index) => {
    const parameter = -MAX_PARAMETER + (2 * MAX_PARAMETER * index) / segments;
    const point = orientation === 'horizontal'
      ? { x: branch * transverseSemiAxis * Math.cosh(parameter), y: conjugateSemiAxis * Math.sinh(parameter) }
      : { x: conjugateSemiAxis * Math.sinh(parameter), y: branch * transverseSemiAxis * Math.cosh(parameter) };
    const svgPoint = toSvg(point);
    return `${index === 0 ? 'M' : 'L'} ${svgPoint.x.toFixed(2)} ${svgPoint.y.toFixed(2)}`;
  }).join(' ');
}

export default function HyperbolaFocusDirectrixAnimation({ params, progress }: AnimationProps) {
  const transverseSemiAxis = clamp(Number.isFinite(params.transverseSemiAxis) ? params.transverseSemiAxis : 3, 2, 4);
  const eccentricity = clamp(Number.isFinite(params.eccentricity) ? params.eccentricity : 1.75, 1.25, 2.5);
  const targetParameter = clamp(Number.isFinite(params.pointParameter) ? params.pointParameter : 0.75, 0.25, MAX_PARAMETER);
  const orientation: HyperbolaFocusDirectrixOrientation = params.orientation === 1 ? 'vertical' : 'horizontal';
  const branch: HyperbolaFocusDirectrixBranch = params.branch === -1 ? -1 : 1;
  const currentProgress = clampProgress(progress);
  const parameter = targetParameter * currentProgress;
  const model = hyperbolaFocusDirectrixModel(transverseSemiAxis, eccentricity, orientation, branch, parameter);
  const isHorizontal = orientation === 'horizontal';
  const axisLabel = isHorizontal ? '水平实轴' : '竖直实轴';
  const branchLabel = branch === 1 ? (isHorizontal ? '右支' : '上支') : (isHorizontal ? '左支' : '下支');
  const equation = isHorizontal
    ? `x²/${numberText(transverseSemiAxis ** 2)} − y²/${numberText(model.conjugateSemiAxis ** 2)} = 1`
    : `y²/${numberText(transverseSemiAxis ** 2)} − x²/${numberText(model.conjugateSemiAxis ** 2)} = 1`;
  const directrixAxis = isHorizontal ? 'x' : 'y';
  const directrixPoint = toSvg(isHorizontal ? { x: model.directrixCoordinate, y: 0 } : { x: 0, y: model.directrixCoordinate });
  const footPoint = toSvg(model.foot);
  const focusPoint = toSvg(model.focus);
  const curvePoint = toSvg(model.point);
  const otherFocus = toSvg(isHorizontal ? { x: -branch * model.focalDistance, y: 0 } : { x: 0, y: -branch * model.focalDistance });
  const otherDirectrix = toSvg(isHorizontal ? { x: -branch * model.directrixOffset, y: 0 } : { x: 0, y: -branch * model.directrixOffset });
  const otherBranch = (branch * -1) as HyperbolaFocusDirectrixBranch;
  const directrixEquation = `${directrixAxis}=${signed(model.directrixCoordinate)}`;
  const ariaDescription = `${axisLabel}双曲线${branchLabel}，方程 ${equation}；对应焦点 F=${pointText(model.focus)}，准线 ${directrixEquation}；P=${pointText(model.point)}，垂足 D=${pointText(model.foot)}；PF=${numberText(model.distanceToFocus)}，PD=${numberText(model.distanceToDirectrix)}，PF/PD=${numberText(model.ratio)}=e=${numberText(eccentricity)}。`;

  return (
    <div
      className="senior-animation-stage hyperbola-focus-directrix-stage"
      data-testid="hyperbola-focus-directrix-stage"
      data-progress={currentProgress.toFixed(2)}
      data-distance-ratio={model.ratio.toFixed(3)}
      role="region"
      aria-label="双曲线焦点—准线距离比动画，可横向滚动查看；聚焦后使用左右方向键"
      tabIndex={0}
    >
      <svg className="senior-svg" viewBox="0 0 760 460" role="img" aria-label={ariaDescription}>
        <defs>
          <pattern id="hyperbola-focus-directrix-grid" width={SCALE} height={SCALE} patternUnits="userSpaceOnUse" x={ORIGIN.x % SCALE} y={ORIGIN.y % SCALE}>
            <path d={`M ${SCALE} 0 L 0 0 0 ${SCALE}`} fill="none" stroke="rgba(145,166,183,.13)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect x="34" y="34" width="454" height="384" fill="url(#hyperbola-focus-directrix-grid)" />
        <line x1="38" y1={ORIGIN.y} x2="486" y2={ORIGIN.y} className="senior-axis" />
        <line x1={ORIGIN.x} y1="38" x2={ORIGIN.x} y2="420" className="senior-axis" />
        {isHorizontal ? (
          <>
            <line x1={otherDirectrix.x} y1="42" x2={otherDirectrix.x} y2="416" stroke="rgba(240,128,128,.34)" strokeDasharray="5 6" />
            <line x1={directrixPoint.x} y1="42" x2={directrixPoint.x} y2="416" stroke="#f08080" strokeWidth="2.4" strokeDasharray="7 5" />
          </>
        ) : (
          <>
            <line x1="42" y1={otherDirectrix.y} x2="480" y2={otherDirectrix.y} stroke="rgba(240,128,128,.34)" strokeDasharray="5 6" />
            <line x1="42" y1={directrixPoint.y} x2="480" y2={directrixPoint.y} stroke="#f08080" strokeWidth="2.4" strokeDasharray="7 5" />
          </>
        )}
        <path d={branchPath(transverseSemiAxis, model.conjugateSemiAxis, orientation, otherBranch)} fill="none" stroke="rgba(112,216,192,.28)" strokeWidth="2" />
        <path d={branchPath(transverseSemiAxis, model.conjugateSemiAxis, orientation, branch)} fill="none" stroke="#70d8c0" strokeWidth="2.8" />
        <line x1={focusPoint.x} y1={focusPoint.y} x2={curvePoint.x} y2={curvePoint.y} stroke="#f0c66f" strokeWidth="2.3" />
        <line x1={footPoint.x} y1={footPoint.y} x2={curvePoint.x} y2={curvePoint.y} stroke="#73c8ff" strokeWidth="3" />
        <circle cx={ORIGIN.x} cy={ORIGIN.y} r="3.5" fill="#e7edf4" />
        <text x={ORIGIN.x + 8} y={ORIGIN.y + 16} className="senior-svg-small">O</text>
        <circle cx={otherFocus.x} cy={otherFocus.y} r="4" fill="rgba(240,198,111,.48)" />
        <circle cx={focusPoint.x} cy={focusPoint.y} r="6" fill="#f0c66f" stroke="#111d2c" strokeWidth="2" />
        <circle cx={footPoint.x} cy={footPoint.y} r="5" fill="#73c8ff" stroke="#111d2c" strokeWidth="1.5" />
        <circle cx={curvePoint.x} cy={curvePoint.y} r="6.5" fill="#f08080" stroke="#111d2c" strokeWidth="2" />
        <text x={focusPoint.x + (isHorizontal ? (branch > 0 ? 8 : -25) : 9)} y={focusPoint.y - 10} className="senior-svg-label">F</text>
        <text x={curvePoint.x + 9} y={curvePoint.y - 9} className="senior-svg-label">P</text>
        <text x={footPoint.x + (isHorizontal ? -18 : 8)} y={footPoint.y + (isHorizontal ? 17 : 5)} className="senior-svg-label">D</text>
        <text x="472" y={ORIGIN.y - 9} className="senior-svg-small">x</text>
        <text x={ORIGIN.x + 9} y="54" className="senior-svg-small">y</text>
        <text x="48" y="57" className="senior-svg-kicker">{axisLabel} · {branchLabel} · O=(0,0)</text>
        <text x="48" y="79" className="senior-svg-small">红虚线：对应准线；蓝线段：PD；黄线段：PF</text>
        <g aria-hidden="true">
          <rect x="510" y="62" width="230" height="334" rx="8" fill="rgba(255,255,255,.025)" stroke="rgba(190,213,239,.18)" />
          <text x="528" y="96" className="senior-svg-kicker">焦点—准线定义</text>
          <text x="528" y="132" className="senior-svg-label">e = PF / PD</text>
          <text x="528" y="166" className="senior-svg-small">e = c / a &gt; 1</text>
          <text x="528" y="204" className="senior-svg-small">{directrixAxis}=±a/e=±a²/c</text>
          <text x="528" y="237" className="senior-svg-small">当前 {directrixEquation}</text>
          <text x="528" y="280" className="senior-svg-label">PF = {numberText(model.distanceToFocus)}</text>
          <text x="528" y="313" className="senior-svg-label">PD = {numberText(model.distanceToDirectrix)}</text>
          <rect x="528" y="337" width="188" height="10" rx="5" fill="rgba(145,166,183,.2)" />
          <rect x="528" y="337" width={188 * Math.min(1, model.ratio / 2.5)} height="10" rx="5" fill="#f0c66f" />
          <text x="528" y="372" className="senior-svg-small">PF/PD = {numberText(model.ratio)} = e</text>
        </g>
      </svg>
      <div className="senior-animation-readout hyperbola-focus-directrix-readout">
        <span>标准双曲线<strong>{equation}</strong></span>
        <span>对应元素<strong>{branchLabel} · F={pointText(model.focus)} · {directrixEquation}</strong></span>
        <span>点 P 与垂足 D<strong>P={pointText(model.point)} · D={pointText(model.foot)}</strong></span>
        <span>点到焦点距离<strong>PF={numberText(model.distanceToFocus)}</strong></span>
        <span>点到准线垂直距离<strong>PD={numberText(model.distanceToDirectrix)}</strong></span>
        <span>焦点—准线距离比<strong>PF/PD={numberText(model.ratio)}=e={numberText(eccentricity)}</strong></span>
      </div>
      <p className="senior-animation-note">D 是从 P 向所选分支对应准线作垂线的垂足；焦点、分支与准线必须按符号配对。播放只让几何点 P 沿双曲线参数 t 移动，不代表物理时间过程。</p>
    </div>
  );
}
