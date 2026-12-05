import { ellipseFocusDirectrixModel, type EllipseFocusDirectrixOrientation, type EllipseFocusDirectrixSide, type EllipsePoint2D } from '../lib/ellipseFocusDirectrix';
import type { AnimationProps } from './types';

const ORIGIN = { x: 270, y: 240 };
const SCALE = 18;
const clamp = (value: number, minimum: number, maximum: number) => Math.max(minimum, Math.min(maximum, value));
const clampProgress = (value: number) => clamp(Number.isFinite(value) ? value : 0, 0, 1);
const numberText = (value: number, digits = 3) => Number(value.toFixed(digits)).toString();
const signed = (value: number) => value < 0 ? `−${numberText(Math.abs(value))}` : numberText(value);
const pointText = (point: EllipsePoint2D) => `(${signed(point.x)}, ${signed(point.y)})`;
const toSvg = (point: EllipsePoint2D) => ({ x: ORIGIN.x + point.x * SCALE, y: ORIGIN.y - point.y * SCALE });

export default function EllipseFocusDirectrixAnimation({ params, progress }: AnimationProps) {
  const majorSemiAxis = clamp(Number.isFinite(params.majorSemiAxis) ? params.majorSemiAxis : 5, 3, 5);
  const eccentricity = clamp(Number.isFinite(params.eccentricity) ? params.eccentricity : 0.6, 0.5, 0.8);
  const targetAngle = clamp(Number.isFinite(params.pointAngle) ? params.pointAngle : 1.6, 0.4, 2.8);
  const orientation: EllipseFocusDirectrixOrientation = params.orientation === 1 ? 'vertical' : 'horizontal';
  const focusSide: EllipseFocusDirectrixSide = params.focusSide === -1 ? -1 : 1;
  const currentProgress = clampProgress(progress);
  const angle = targetAngle * currentProgress;
  const model = ellipseFocusDirectrixModel(majorSemiAxis, eccentricity, orientation, focusSide, angle);
  const isHorizontal = orientation === 'horizontal';
  const axisLabel = isHorizontal ? '水平长轴' : '竖直长轴';
  const sideLabel = focusSide === 1 ? (isHorizontal ? '右焦点' : '上焦点') : (isHorizontal ? '左焦点' : '下焦点');
  const aSquared = majorSemiAxis ** 2;
  const bSquared = model.minorSemiAxis ** 2;
  const equation = isHorizontal
    ? `x²/${numberText(aSquared)} + y²/${numberText(bSquared)} = 1`
    : `y²/${numberText(aSquared)} + x²/${numberText(bSquared)} = 1`;
  const directrixAxis = isHorizontal ? 'x' : 'y';
  const directrixPoint = toSvg(isHorizontal ? { x: model.directrixCoordinate, y: 0 } : { x: 0, y: model.directrixCoordinate });
  const otherDirectrix = toSvg(isHorizontal ? { x: -model.directrixCoordinate, y: 0 } : { x: 0, y: -model.directrixCoordinate });
  const footPoint = toSvg(model.foot);
  const focusPoint = toSvg(model.focus);
  const curvePoint = toSvg(model.point);
  const otherFocus = toSvg(isHorizontal ? { x: -focusSide * model.focalDistance, y: 0 } : { x: 0, y: -focusSide * model.focalDistance });
  const directrixEquation = `${directrixAxis}=${signed(model.directrixCoordinate)}`;
  const ariaDescription = `${axisLabel}标准椭圆，方程 ${equation}；对应${sideLabel} F=${pointText(model.focus)}，准线 ${directrixEquation}；P=${pointText(model.point)}，垂足 D=${pointText(model.foot)}；PF=${numberText(model.distanceToFocus)}，PD=${numberText(model.distanceToDirectrix)}，PF/PD=${numberText(model.ratio)}=e=${numberText(eccentricity)}。`;

  return (
    <div
      className="senior-animation-stage ellipse-focus-directrix-stage"
      data-testid="ellipse-focus-directrix-stage"
      data-progress={currentProgress.toFixed(2)}
      data-distance-ratio={model.ratio.toFixed(3)}
      role="region"
      aria-label="椭圆焦点—准线距离比动画，可横向滚动查看；聚焦后使用左右方向键"
      tabIndex={0}
    >
      <svg className="senior-svg" viewBox="0 0 780 480" role="img" aria-label={ariaDescription}>
        <defs>
          <pattern id="ellipse-focus-directrix-grid" width={SCALE} height={SCALE} patternUnits="userSpaceOnUse" x={ORIGIN.x % SCALE} y={ORIGIN.y % SCALE}>
            <path d={`M ${SCALE} 0 L 0 0 0 ${SCALE}`} fill="none" stroke="rgba(145,166,183,.13)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect x="38" y="34" width="468" height="412" fill="url(#ellipse-focus-directrix-grid)" />
        <line x1="42" y1={ORIGIN.y} x2="502" y2={ORIGIN.y} className="senior-axis" />
        <line x1={ORIGIN.x} y1="38" x2={ORIGIN.x} y2="442" className="senior-axis" />
        {isHorizontal ? (
          <>
            <line x1={otherDirectrix.x} y1="42" x2={otherDirectrix.x} y2="438" stroke="rgba(240,128,128,.32)" strokeDasharray="5 6" />
            <line x1={directrixPoint.x} y1="42" x2={directrixPoint.x} y2="438" stroke="#f08080" strokeWidth="2.4" strokeDasharray="7 5" />
          </>
        ) : (
          <>
            <line x1="42" y1={otherDirectrix.y} x2="502" y2={otherDirectrix.y} stroke="rgba(240,128,128,.32)" strokeDasharray="5 6" />
            <line x1="42" y1={directrixPoint.y} x2="502" y2={directrixPoint.y} stroke="#f08080" strokeWidth="2.4" strokeDasharray="7 5" />
          </>
        )}
        <ellipse
          cx={ORIGIN.x}
          cy={ORIGIN.y}
          rx={(isHorizontal ? majorSemiAxis : model.minorSemiAxis) * SCALE}
          ry={(isHorizontal ? model.minorSemiAxis : majorSemiAxis) * SCALE}
          fill="rgba(112,216,192,.055)"
          stroke="#70d8c0"
          strokeWidth="2.6"
        />
        <line x1={focusPoint.x} y1={focusPoint.y} x2={curvePoint.x} y2={curvePoint.y} stroke="#f0c66f" strokeWidth="2.4" />
        <line x1={footPoint.x} y1={footPoint.y} x2={curvePoint.x} y2={curvePoint.y} stroke="#73c8ff" strokeWidth="3" />
        <circle cx={ORIGIN.x} cy={ORIGIN.y} r="3.5" fill="#e7edf4" />
        <text x={ORIGIN.x + 8} y={ORIGIN.y + 16} className="senior-svg-small">O</text>
        <circle cx={otherFocus.x} cy={otherFocus.y} r="4" fill="rgba(240,198,111,.45)" />
        <circle cx={focusPoint.x} cy={focusPoint.y} r="6" fill="#f0c66f" stroke="#111d2c" strokeWidth="2" />
        <circle cx={footPoint.x} cy={footPoint.y} r="5" fill="#73c8ff" stroke="#111d2c" strokeWidth="1.5" />
        <circle cx={curvePoint.x} cy={curvePoint.y} r="6.5" fill="#f08080" stroke="#111d2c" strokeWidth="2" />
        <text x={focusPoint.x + (isHorizontal && focusSide < 0 ? -27 : 9)} y={focusPoint.y - 10} className="senior-svg-label">F</text>
        <text x={curvePoint.x + 9} y={curvePoint.y - 9} className="senior-svg-label">P</text>
        <text x={footPoint.x + (isHorizontal ? -18 : 8)} y={footPoint.y + (isHorizontal ? 17 : 5)} className="senior-svg-label">D</text>
        <text x="488" y={ORIGIN.y - 9} className="senior-svg-small">x</text>
        <text x={ORIGIN.x + 9} y="54" className="senior-svg-small">y</text>
        <text x="48" y="57" className="senior-svg-kicker">{axisLabel} · O=(0,0)</text>
        <text x="48" y="79" className="senior-svg-small">红虚线：准线；蓝线段：PD；黄线段：PF</text>
        <g aria-hidden="true">
          <rect x="528" y="60" width="230" height="354" rx="8" fill="rgba(255,255,255,.025)" stroke="rgba(190,213,239,.18)" />
          <text x="546" y="94" className="senior-svg-kicker">椭圆焦点—准线定义</text>
          <text x="546" y="130" className="senior-svg-label">e = PF / PD</text>
          <text x="546" y="164" className="senior-svg-small">0 &lt; e = c/a &lt; 1</text>
          <text x="546" y="198" className="senior-svg-small">{directrixAxis}=±a/e=±a²/c</text>
          <text x="546" y="232" className="senior-svg-small">当前 {directrixEquation}</text>
          <text x="546" y="278" className="senior-svg-label">PF = {numberText(model.distanceToFocus)}</text>
          <text x="546" y="312" className="senior-svg-label">PD = {numberText(model.distanceToDirectrix)}</text>
          <rect x="546" y="340" width="190" height="10" rx="5" fill="rgba(145,166,183,.2)" />
          <rect x="546" y="340" width={190 * model.eccentricity} height="10" rx="5" fill="#f0c66f" />
          <text x="546" y="378" className="senior-svg-small">PF/PD = {numberText(model.ratio)} = e</text>
        </g>
      </svg>
      <div className="senior-animation-readout ellipse-focus-directrix-readout">
        <span>标准椭圆<strong>{equation}</strong></span>
        <span>半轴与焦距<strong>a={numberText(model.majorSemiAxis)}，b={numberText(model.minorSemiAxis)}，c={numberText(model.focalDistance)}</strong></span>
        <span>对应元素<strong>{sideLabel} · F={pointText(model.focus)} · {directrixEquation}</strong></span>
        <span>点 P 与垂足 D<strong>P={pointText(model.point)} · D={pointText(model.foot)}</strong></span>
        <span>点到焦点距离<strong>PF={numberText(model.distanceToFocus)}</strong></span>
        <span>点到准线垂直距离<strong>PD={numberText(model.distanceToDirectrix)}</strong></span>
        <span>焦点—准线距离比<strong>PF/PD={numberText(model.ratio)}=e={numberText(eccentricity)}</strong></span>
      </div>
      <p className="senior-animation-note">D 是从 P 向同侧对应准线作垂线的垂足；焦点与准线按同一侧配对。播放只让点 P 沿椭圆按参数角 θ 移动，不代表物理时间。动画控件范围是演示取值，不限制 0&lt;e&lt;1 的数学关系。</p>
    </div>
  );
}
