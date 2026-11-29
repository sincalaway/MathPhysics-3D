import { thinConvergingLensImage } from '../lib/thinConvergingLens';
import type { AnimationProps } from './types';

const format = (value: number) => value.toFixed(2);
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

export default function ConvergingLensRealImageAnimation({ params, progress, quality: _quality }: AnimationProps) {
  const focalLength = params.focalLength ?? 1;
  const objectDistance = params.objectDistance ?? 2;
  const objectHeight = params.objectHeight ?? 1;
  const state = thinConvergingLensImage(focalLength, objectDistance, objectHeight);
  if (!state.valid) return <div className="physics-model-stage" role="status">无法计算：{state.reason}</div>;

  const lensX = 400;
  const axisY = 205;
  const scale = 42;
  const objectX = lensX - state.objectDistance * scale;
  const imageX = lensX + state.imageDistance * scale;
  const objectTopY = axisY - state.objectHeight * scale;
  const imageTopY = axisY - state.imageHeight * scale;
  const leftFocusX = lensX - state.focalLength * scale;
  const rightFocusX = lensX + state.focalLength * scale;
  const progressClamped = clamp(progress, 0, 1);
  const raysOpacity = progressClamped < 0.34 ? 0.22 : 1;
  const imageOpacity = progressClamped < 0.67 ? 0.35 : 1;
  const sizeDescription = Math.abs(Math.abs(state.magnification) - 1) < 1e-9
    ? '等大'
    : Math.abs(state.magnification) > 1 ? '放大' : '缩小';
  const positionDescription = state.objectDistance < 2 * state.focalLength
    ? '物在 f 与 2f 之间，像在 2f 以外'
    : Math.abs(state.objectDistance - 2 * state.focalLength) < 1e-9
      ? '物、像都在 2f 处'
      : '物在 2f 以外，像在 f 与 2f 之间';
  const step = progressClamped < 0.34
    ? '第 1 步 / 3 · 标出透镜光心与两侧焦点'
    : progressClamped < 0.67
      ? '第 2 步 / 3 · 三条主光线经折射后汇聚'
      : '第 3 步 / 3 · 实际交点形成倒立实像';
  const aria = `理想薄凸透镜成像：焦距 ${format(state.focalLength)} 米，物距 ${format(state.objectDistance)} 米，像距 ${format(state.imageDistance)} 米；物高 ${format(state.objectHeight)} 米，带符号像高 ${format(state.imageHeight)} 米，放大率 ${format(state.magnification)}，倒立实像`;

  return (
    <div className="physics-model-stage converging-lens-stage">
      <svg className="physics-visual converging-lens-visual" viewBox="0 0 800 410" role="img" aria-label={aria}>
        <defs>
          <marker id="converging-lens-ray-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#70d8c0" />
          </marker>
        </defs>
        <rect x="0" y="0" width="400" height="410" className="converging-lens-object-side" />
        <rect x="400" y="0" width="400" height="410" className="converging-lens-image-side" />
        <line x1="45" y1={axisY} x2="755" y2={axisY} className="converging-lens-axis" />
        <path d="M 400 30 C 389 110 389 300 400 380 C 411 300 411 110 400 30 Z" className="converging-lens-lens" />
        <line x1={leftFocusX} y1={axisY - 8} x2={leftFocusX} y2={axisY + 8} className="converging-lens-focus" />
        <line x1={rightFocusX} y1={axisY - 8} x2={rightFocusX} y2={axisY + 8} className="converging-lens-focus" />
        <circle cx={leftFocusX} cy={axisY} r="4" className="converging-lens-focus-dot" />
        <circle cx={rightFocusX} cy={axisY} r="4" className="converging-lens-focus-dot" />
        <text x={leftFocusX} y={axisY + 25} textAnchor="middle" className="converging-lens-label">F₁</text>
        <text x={rightFocusX} y={axisY + 25} textAnchor="middle" className="converging-lens-label">F₂</text>
        <text x="65" y="28" className="converging-lens-heading">物体侧</text>
        <text x="682" y="28" className="converging-lens-heading">像侧</text>
        <text x="412" y="52" className="converging-lens-label">薄凸透镜</text>

        <line x1={objectX} y1={axisY} x2={objectX} y2={objectTopY} className="converging-lens-object" />
        <path d={`M ${objectX - 7} ${objectTopY + 13} L ${objectX} ${objectTopY} L ${objectX + 7} ${objectTopY + 13}`} className="converging-lens-object-arrow" />
        <text x={objectX} y={axisY + 43} textAnchor="middle" className="converging-lens-label">物</text>

        <line x1={imageX} y1={axisY} x2={imageX} y2={imageTopY} className="converging-lens-image" style={{ opacity: imageOpacity }} />
        <path d={`M ${imageX - 7} ${imageTopY - 13} L ${imageX} ${imageTopY} L ${imageX + 7} ${imageTopY - 13}`} className="converging-lens-image-arrow" style={{ opacity: imageOpacity }} />
        <text x={imageX} y={imageTopY + 18} textAnchor="middle" className="converging-lens-label">像（实）</text>

        <line x1={objectX} y1={objectTopY} x2={lensX} y2={objectTopY} className="converging-lens-ray" style={{ opacity: raysOpacity }} markerEnd="url(#converging-lens-ray-arrow)" />
        <line x1={lensX} y1={objectTopY} x2={imageX} y2={imageTopY} className="converging-lens-ray converging-lens-ray--refracted" style={{ opacity: raysOpacity }} markerEnd="url(#converging-lens-ray-arrow)" data-testid="converging-lens-parallel-ray" />
        <line x1={objectX} y1={objectTopY} x2={imageX} y2={imageTopY} className="converging-lens-ray converging-lens-ray--central" style={{ opacity: raysOpacity }} markerEnd="url(#converging-lens-ray-arrow)" data-testid="converging-lens-central-ray" />
        <line x1={objectX} y1={objectTopY} x2={lensX} y2={imageTopY} className="converging-lens-ray" style={{ opacity: raysOpacity }} markerEnd="url(#converging-lens-ray-arrow)" />
        <line x1={lensX} y1={imageTopY} x2={imageX} y2={imageTopY} className="converging-lens-ray converging-lens-ray--refracted" style={{ opacity: raysOpacity }} markerEnd="url(#converging-lens-ray-arrow)" data-testid="converging-lens-focal-ray" />
        <text x="57" y="53" className="converging-lens-ray-label">① 平行入射 → 经 F₂</text>
        <text x="248" y="82" className="converging-lens-ray-label">② 过光心</text>
        <text x="535" y="98" className="converging-lens-ray-label">③ 过 F₁ → 平行射出</text>
      </svg>
      <div className="converging-lens-readouts" data-testid="converging-lens-readout" aria-live="polite">
        <div><span>焦距 f</span><strong>{format(state.focalLength)} m</strong></div>
        <div><span>物距 dₒ</span><strong>{format(state.objectDistance)} m</strong></div>
        <div><span>像距 dᵢ</span><strong>{format(state.imageDistance)} m</strong></div>
        <div><span>物高 hₒ</span><strong>{format(state.objectHeight)} m</strong></div>
        <div><span>带符号像高 hᵢ</span><strong>{format(state.imageHeight)} m</strong></div>
        <div><span>带符号放大率 m</span><strong>{format(state.magnification)}</strong></div>
      </div>
      <p className="converging-lens-classification" data-testid="converging-lens-classification">{positionDescription}；像{sizeDescription}、倒立，可投射到屏幕。</p>
      <p className="converging-lens-step" data-testid="converging-lens-step">{step}</p>
      <p className="physics-caption">理想薄凸透镜示意：物体位于焦距外时，折射后的真实光线在透镜另一侧相交成倒立实像；播放进度只表示作图讲解步骤，不表示真实传播时间。镜片轮廓、光线粗细和高度不是实际尺寸或光强比例。</p>
    </div>
  );
}
