import { ellipseEccentricityModel } from '../lib/ellipseEccentricity';
import type { AnimationProps } from './types';

const ORIGIN = { x: 280, y: 230 };
const SCALE = 34;
const clamp = (value: number, minimum: number, maximum: number) => Math.max(minimum, Math.min(maximum, value));
const clampProgress = (value: number) => clamp(Number.isFinite(value) ? value : 0, 0, 1);
const numberText = (value: number, digits = 2) => Number(value.toFixed(digits)).toString();

export default function EllipseEccentricityAnimation({ params, progress }: AnimationProps) {
  const majorAxis = clamp(Math.round(Number.isFinite(params.majorAxis) ? params.majorAxis : 5), 3, 5);
  const targetRatio = clamp(Number.isFinite(params.axisRatio) ? params.axisRatio : 0.6, 0.2, 1);
  const currentProgress = clampProgress(progress);
  const axisRatio = 1 - (1 - targetRatio) * currentProgress;
  const model = ellipseEccentricityModel(majorAxis, axisRatio);
  const focalOffset = model.focalDistance * SCALE;
  const majorRadius = majorAxis * SCALE;
  const minorRadius = model.minorAxis * SCALE;
  const ellipseEquation = `x²/${numberText(majorAxis * majorAxis, 0)} + y²/${numberText(model.minorAxis * model.minorAxis, 2)} = 1`;
  const axisRatioText = axisRatio.toFixed(3);
  const eccentricityText = model.eccentricity.toFixed(3);
  const focusLabel = model.eccentricity === 0
    ? 'F₁=F₂=O=(0,0)'
    : `F₁≈(${numberText(-model.focalDistance)},0)，F₂≈(${numberText(model.focalDistance)},0)`;
  const compactFocusLabels = focalOffset < 22;
  const ariaLabel = `椭圆离心率动画：水平长轴，a=${numberText(majorAxis, 0)}，b=${numberText(model.minorAxis)}，c=${numberText(model.focalDistance)}，b/a=${axisRatioText}，e=c/a=${eccentricityText}；标准方程 ${ellipseEquation}${model.eccentricity === 0 ? '；这是圆，两个焦点重合' : ''}`;

  return (
    <div
      className="senior-animation-stage ellipse-eccentricity-stage"
      data-testid="ellipse-eccentricity-stage"
      data-progress={currentProgress.toFixed(2)}
      data-axis-ratio={axisRatioText}
      data-eccentricity={eccentricityText}
      role="region"
      aria-label="椭圆离心率动画，可横向滚动查看；聚焦后使用左右方向键"
      tabIndex={0}
    >
      <svg className="senior-svg" viewBox="0 0 760 460" role="img" aria-label={ariaLabel}>
        <defs>
          <pattern id="ellipse-eccentricity-grid" width={SCALE} height={SCALE} patternUnits="userSpaceOnUse" x={ORIGIN.x % SCALE} y={ORIGIN.y % SCALE}>
            <path d={`M ${SCALE} 0 L 0 0 0 ${SCALE}`} fill="none" stroke="rgba(145,166,183,.13)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect x="38" y="34" width="450" height="364" fill="url(#ellipse-eccentricity-grid)" />
        <line x1="52" y1={ORIGIN.y} x2="488" y2={ORIGIN.y} className="senior-axis" />
        <line x1={ORIGIN.x} y1="42" x2={ORIGIN.x} y2="404" className="senior-axis" />
        <ellipse
          cx={ORIGIN.x}
          cy={ORIGIN.y}
          rx={majorRadius}
          ry={minorRadius}
          fill="rgba(112,216,192,.08)"
          stroke="#70d8c0"
          strokeWidth="2.5"
        />
        <line x1={ORIGIN.x - majorRadius} y1={ORIGIN.y} x2={ORIGIN.x + majorRadius} y2={ORIGIN.y} stroke="rgba(112,216,192,.45)" strokeDasharray="5 5" />
        <line x1={ORIGIN.x} y1={ORIGIN.y - minorRadius} x2={ORIGIN.x} y2={ORIGIN.y + minorRadius} stroke="rgba(115,200,255,.55)" strokeDasharray="4 5" />
        <circle cx={ORIGIN.x} cy={ORIGIN.y} r="3.5" fill="#e7edf4" />
        <text x={ORIGIN.x + 8} y={ORIGIN.y + 16} className="senior-svg-small">O</text>
        {model.eccentricity === 0 ? (
          <g>
            <circle className="ellipse-eccentricity-focus" cx={ORIGIN.x} cy={ORIGIN.y} r="7" fill="#f0c66f" stroke="#111d2c" strokeWidth="2" />
            <text x={ORIGIN.x + 12} y={ORIGIN.y - 10} className="senior-svg-label">F₁=F₂</text>
          </g>
        ) : (
          <g>
            <circle className="ellipse-eccentricity-focus" cx={ORIGIN.x - focalOffset} cy={ORIGIN.y} r="5.5" fill="#f0c66f" stroke="#111d2c" strokeWidth="2" />
            <circle className="ellipse-eccentricity-focus" cx={ORIGIN.x + focalOffset} cy={ORIGIN.y} r="5.5" fill="#f0c66f" stroke="#111d2c" strokeWidth="2" />
            {compactFocusLabels ? (
              <text x={ORIGIN.x + 10} y={ORIGIN.y - 14} className="senior-svg-small">F₁、F₂（相近）</text>
            ) : (
              <>
                <text x={ORIGIN.x - focalOffset - 18} y={ORIGIN.y - 13} className="senior-svg-label">F₁</text>
                <text x={ORIGIN.x + focalOffset + 9} y={ORIGIN.y - 13} className="senior-svg-label">F₂</text>
              </>
            )}
          </g>
        )}
        <circle cx={ORIGIN.x + majorRadius} cy={ORIGIN.y} r="4.5" fill="#70d8c0" />
        <circle cx={ORIGIN.x} cy={ORIGIN.y - minorRadius} r="4.5" fill="#73c8ff" />
        <text x={ORIGIN.x + majorRadius + 7} y={ORIGIN.y + 4} className="senior-svg-small">长轴端点 a</text>
        <text x={ORIGIN.x + 8} y={ORIGIN.y - minorRadius - 8} className="senior-svg-small">短轴端点 b</text>
        <text x="468" y={ORIGIN.y - 8} className="senior-svg-small">x</text>
        <text x={ORIGIN.x + 8} y="54" className="senior-svg-small">y</text>
        <text x="52" y="58" className="senior-svg-kicker">从圆逐步变为目标轴比椭圆</text>

        <g aria-hidden="true">
          <rect x="520" y="92" width="208" height="264" rx="8" fill="rgba(255,255,255,.025)" stroke="rgba(190,213,239,.18)" />
          <text x="540" y="126" className="senior-svg-kicker">离心率是焦距比例</text>
          <text x="540" y="162" className="senior-svg-label">e = c / a</text>
          <rect x="540" y="180" width="164" height="14" rx="7" fill="rgba(145,166,183,.2)" />
          <rect x="540" y="180" width={164 * model.eccentricity} height="14" rx="7" fill="#f0c66f" />
          <text x="540" y="224" className="senior-svg-label">当前 e = {eccentricityText}</text>
          <text x="540" y="258" className="senior-svg-small">b/a = {axisRatioText}</text>
          <text x="540" y="288" className="senior-svg-small">目标 b/a = {numberText(targetRatio, 1)}</text>
          <text x="540" y="326" className="senior-svg-small">{model.eccentricity === 0 ? '圆：两个焦点重合' : 'b/a 越小，e 越接近 1'}</text>
        </g>
      </svg>
      <div className="senior-animation-readout ellipse-eccentricity-readout">
        <span>标准方程<strong>{ellipseEquation}</strong></span>
        <span>半轴与焦距<strong>a={numberText(model.majorAxis)}，b={numberText(model.minorAxis)}，c={numberText(model.focalDistance)}</strong></span>
        <span>当前轴比<strong>b/a={axisRatioText}</strong></span>
        <span>离心率<strong>e=c/a={eccentricityText}</strong></span>
      </div>
      <p className="senior-animation-note">进度从圆 (e=0) 变到设定的 b/a；短半轴保持大于 0，因此椭圆的 e 始终小于 1。离心率只取决于轴比，不取决于整体缩放。</p>
      <span className="sr-only">焦点读数：{focusLabel}</span>
    </div>
  );
}
