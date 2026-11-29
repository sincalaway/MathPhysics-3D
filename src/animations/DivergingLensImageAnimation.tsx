import { thinDivergingLensImage } from '../lib/thinDivergingLensImage';
import type { AnimationProps } from './types';

const format = (value: number) => value.toFixed(2);
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

export default function DivergingLensImageAnimation({ params, progress, quality: _quality }: AnimationProps) {
  const focalLength = params.focalLength ?? -1;
  const objectDistance = params.objectDistance ?? 2;
  const objectHeight = params.objectHeight ?? 1;
  const state = thinDivergingLensImage(focalLength, objectDistance, objectHeight);
  if (!state.valid) return <div className="physics-model-stage" role="status">无法计算：{state.reason}</div>;

  const lensX = 400;
  const axisY = 205;
  const horizontalScale = 70;
  const verticalScale = 40;
  const focalMagnitude = Math.abs(state.focalLength);
  const objectX = lensX - state.objectDistance * horizontalScale;
  const imageX = lensX + state.imageDistance * horizontalScale;
  const objectTopY = axisY - state.objectHeight * verticalScale;
  const imageTopY = axisY - state.imageHeight * verticalScale;
  const leftFocusX = lensX - focalMagnitude * horizontalScale;
  const rightFocusX = lensX + focalMagnitude * horizontalScale;
  const rayEndX = rightFocusX;
  const parallelSlope = (objectTopY - axisY) / (lensX - leftFocusX);
  const centralSlope = (axisY - objectTopY) / (lensX - objectX);
  const parallelEndY = objectTopY + parallelSlope * (rayEndX - lensX);
  const centralEndY = axisY + centralSlope * (rayEndX - lensX);
  const focalEntryFraction = (lensX - objectX) / (rightFocusX - objectX);
  const focalRayY = objectTopY + (axisY - objectTopY) * focalEntryFraction;
  const raysOpacity = clamp(progress, 0, 1) < 0.34 ? 0.32 : 1;
  const imageOpacity = clamp(progress, 0, 1) < 0.67 ? 0.4 : 1;
  const step = progress < 0.34
    ? '第 1 步 / 3 · 标出凹透镜与物侧焦点'
    : progress < 0.67
      ? '第 2 步 / 3 · 折射光向外发散，虚线向物侧回溯'
      : '第 3 步 / 3 · 反向延长线确定正立、缩小的虚像';
  const aria = `理想薄凹透镜成像：带符号焦距 ${format(state.focalLength)} 米，物距 ${format(state.objectDistance)} 米，有符号像距 ${format(state.imageDistance)} 米；物高 ${format(state.objectHeight)} 米，像高 ${format(state.imageHeight)} 米，放大率 ${format(state.magnification)}，虚像、正立、缩小`;

  return (
    <div className="physics-model-stage diverging-lens-stage">
      <svg className="physics-visual diverging-lens-visual" viewBox="0 0 800 410" role="img" aria-label={aria}>
        <defs>
          <marker id="diverging-lens-ray-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#70d8c0" />
          </marker>
        </defs>
        <rect x="0" y="0" width="400" height="410" className="diverging-lens-object-side" />
        <rect x="400" y="0" width="400" height="410" className="diverging-lens-image-side" />
        <line x1="45" y1={axisY} x2="755" y2={axisY} className="diverging-lens-axis" />
        <path d="M 380 30 C 398 110 398 300 380 380 L 420 380 C 402 300 402 110 420 30 Z" className="diverging-lens-element" />
        <line x1={leftFocusX} y1={axisY - 8} x2={leftFocusX} y2={axisY + 8} className="diverging-lens-focus" />
        <line x1={rightFocusX} y1={axisY - 8} x2={rightFocusX} y2={axisY + 8} className="diverging-lens-focus" />
        <circle cx={leftFocusX} cy={axisY} r="4" className="diverging-lens-focus-dot" />
        <circle cx={rightFocusX} cy={axisY} r="4" className="diverging-lens-focus-dot" />
        <text x={leftFocusX} y={axisY + 25} textAnchor="middle" className="diverging-lens-label">F₁</text>
        <text x={rightFocusX} y={axisY + 25} textAnchor="middle" className="diverging-lens-label">F₂</text>
        <text x="65" y="28" className="diverging-lens-heading">物体侧</text>
        <text x="682" y="28" className="diverging-lens-heading">透镜另一侧</text>
        <text x="430" y="52" className="diverging-lens-label">凹透镜 · f&lt;0</text>

        <line x1={objectX} y1={axisY} x2={objectX} y2={objectTopY} className="diverging-lens-object" />
        <path d={`M ${objectX - 7} ${objectTopY + 13} L ${objectX} ${objectTopY} L ${objectX + 7} ${objectTopY + 13}`} className="diverging-lens-object-arrow" />
        <text x={objectX} y={axisY + 43} textAnchor="middle" className="diverging-lens-label">物</text>

        <line x1={imageX} y1={axisY} x2={imageX} y2={imageTopY} className="diverging-lens-virtual-image" style={{ opacity: imageOpacity }} data-testid="diverging-lens-virtual-image" />
        <path d={`M ${imageX - 7} ${imageTopY + 13} L ${imageX} ${imageTopY} L ${imageX + 7} ${imageTopY + 13}`} className="diverging-lens-virtual-image-arrow" style={{ opacity: imageOpacity }} />
        <text x={imageX} y={imageTopY - 10} textAnchor="middle" className="diverging-lens-label" style={{ opacity: imageOpacity }}>像（虚）</text>

        <line x1={imageX} y1={imageTopY} x2={lensX} y2={objectTopY} className="diverging-lens-extension" style={{ opacity: raysOpacity }} data-testid="diverging-lens-parallel-extension" />
        <line x1={imageX} y1={imageTopY} x2={lensX} y2={imageTopY} className="diverging-lens-extension" style={{ opacity: raysOpacity }} data-testid="diverging-lens-focal-extension" />

        <line x1={objectX} y1={objectTopY} x2={lensX} y2={objectTopY} className="diverging-lens-ray" style={{ opacity: raysOpacity }} />
        <line x1={lensX} y1={objectTopY} x2={rayEndX} y2={parallelEndY} className="diverging-lens-ray" style={{ opacity: raysOpacity }} markerEnd="url(#diverging-lens-ray-arrow)" data-testid="diverging-lens-parallel-ray" />
        <line x1={objectX} y1={objectTopY} x2={lensX} y2={axisY} className="diverging-lens-ray diverging-lens-ray--central" style={{ opacity: raysOpacity }} />
        <line x1={lensX} y1={axisY} x2={rayEndX} y2={centralEndY} className="diverging-lens-ray diverging-lens-ray--central" style={{ opacity: raysOpacity }} markerEnd="url(#diverging-lens-ray-arrow)" data-testid="diverging-lens-central-ray" />
        <line x1={objectX} y1={objectTopY} x2={lensX} y2={focalRayY} className="diverging-lens-ray" style={{ opacity: raysOpacity }} />
        <line x1={lensX} y1={focalRayY} x2={rayEndX} y2={focalRayY} className="diverging-lens-ray" style={{ opacity: raysOpacity }} markerEnd="url(#diverging-lens-ray-arrow)" data-testid="diverging-lens-focal-ray" />
        <text x="48" y="52" className="diverging-lens-ray-label">① 平行入射 → 折射后如自 F₁ 来</text>
        <text x="215" y="84" className="diverging-lens-ray-label">② 过光心近似不偏折</text>
        <text x="508" y="104" className="diverging-lens-ray-label">③ 指向 F₂ → 平行射出</text>
      </svg>
      <div className="diverging-lens-readouts" data-testid="diverging-lens-readout" aria-live="polite">
        <div><span>有符号焦距 f</span><strong>{format(state.focalLength)} m</strong></div>
        <div><span>物距 dₒ</span><strong>{format(state.objectDistance)} m</strong></div>
        <div><span>有符号像距 dᵢ</span><strong>{format(state.imageDistance)} m</strong></div>
        <div><span>物高 hₒ</span><strong>{format(state.objectHeight)} m</strong></div>
        <div><span>像高 hᵢ</span><strong>{format(state.imageHeight)} m</strong></div>
        <div><span>放大率 m</span><strong>{format(state.magnification)}</strong></div>
      </div>
      <p className="diverging-lens-classification" data-testid="diverging-lens-classification">透镜后的实际折射光线向外发散；虚线反向延长线在物体同侧相交，形成正立、缩小的虚像，不能直接投射到屏幕。像位于物侧焦点与透镜之间，且比物体更靠近透镜。</p>
      <p className="diverging-lens-step" data-testid="diverging-lens-step" role="status">{step}</p>
      <p className="physics-caption">理想薄凹透镜成像示意：实线箭头表示透镜后的真实光路，虚线只表示沿光线反方向作延长；虚像不是光线实际汇聚点。播放进度是讲解步骤，不是物理时间；图形为二维近轴示意，镜片轮廓、光线比例及亮度不按真实尺寸或光强绘制。</p>
    </div>
  );
}
