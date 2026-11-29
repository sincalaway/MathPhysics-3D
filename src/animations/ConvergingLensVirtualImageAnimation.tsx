import { thinConvergingLensVirtualImage } from '../lib/thinConvergingLensVirtualImage';
import type { AnimationProps } from './types';

const format = (value: number) => value.toFixed(2);
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

type Point = { x: number; y: number };

function divergingRayEnd(startY: number, slope: number, lensX: number): Point {
  const maxY = 372;
  const dx = slope > 0
    ? Math.max(18, Math.min(225, (maxY - startY) / slope))
    : 225;
  return { x: lensX + dx, y: startY + slope * dx };
}

export default function ConvergingLensVirtualImageAnimation({ params, progress, quality: _quality }: AnimationProps) {
  const focalLength = params.focalLength ?? 1;
  const objectDistance = params.objectDistance ?? 0.2;
  const objectHeight = params.objectHeight ?? 1;
  const state = thinConvergingLensVirtualImage(focalLength, objectDistance, objectHeight);
  if (!state.valid) return <div className="physics-model-stage" role="status">无法计算：{state.reason}</div>;

  const lensX = 400;
  const axisY = 205;
  const horizontalScale = 120;
  const verticalScale = 20;
  const objectX = lensX - state.objectDistance * horizontalScale;
  const imageX = lensX + state.imageDistance * horizontalScale;
  const objectTopY = axisY - state.objectHeight * verticalScale;
  const imageTopY = axisY - state.imageHeight * verticalScale;
  const leftFocusX = lensX - state.focalLength * horizontalScale;
  const rightFocusX = lensX + state.focalLength * horizontalScale;
  const parallelSlope = state.objectHeight * verticalScale / (state.focalLength * horizontalScale);
  const centralSlope = state.objectHeight * verticalScale / (state.objectDistance * horizontalScale);
  const parallelEnd = divergingRayEnd(objectTopY, parallelSlope, lensX);
  const centralEnd = divergingRayEnd(axisY, centralSlope, lensX);
  const raysOpacity = clamp(progress, 0, 1) < 0.34 ? 0.3 : 1;
  const imageOpacity = clamp(progress, 0, 1) < 0.67 ? 0.4 : 1;
  const step = progress < 0.34
    ? '第 1 步 / 3 · 标出透镜光心与两侧焦点'
    : progress < 0.67
      ? '第 2 步 / 3 · 折射光线发散，反向延长线回溯'
      : '第 3 步 / 3 · 反向延长线交于正立放大的虚像';
  const aria = `理想薄凸透镜焦内成像：焦距 ${format(state.focalLength)} 米，物距 ${format(state.objectDistance)} 米，有符号像距 ${format(state.imageDistance)} 米；物高 ${format(state.objectHeight)} 米，像高 ${format(state.imageHeight)} 米，放大率 ${format(state.magnification)}，正立放大的虚像`;

  return (
    <div className="physics-model-stage converging-lens-stage converging-lens-virtual-stage">
      <svg className="physics-visual converging-lens-visual converging-lens-virtual-visual" viewBox="0 0 800 410" role="img" aria-label={aria}>
        <defs>
          <marker id="converging-lens-virtual-ray-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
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

        <line x1={objectX} y1={axisY} x2={objectX} y2={objectTopY} className="converging-lens-virtual-object" />
        <path d={`M ${objectX - 7} ${objectTopY + 13} L ${objectX} ${objectTopY} L ${objectX + 7} ${objectTopY + 13}`} className="converging-lens-virtual-object-arrow" />
        <text x={objectX} y={axisY + 43} textAnchor="middle" className="converging-lens-label">物</text>

        <line x1={imageX} y1={axisY} x2={imageX} y2={imageTopY} className="converging-lens-virtual-image" style={{ opacity: imageOpacity }} data-testid="converging-lens-virtual-image" />
        <path d={`M ${imageX - 7} ${imageTopY + 13} L ${imageX} ${imageTopY} L ${imageX + 7} ${imageTopY + 13}`} className="converging-lens-virtual-image-arrow" style={{ opacity: imageOpacity }} />
        <text x={imageX} y={imageTopY - 10} textAnchor="middle" className="converging-lens-label" style={{ opacity: imageOpacity }}>像（虚）</text>

        <line x1={imageX} y1={imageTopY} x2={lensX} y2={objectTopY} className="converging-lens-virtual-extension" style={{ opacity: raysOpacity }} data-testid="converging-lens-virtual-parallel-extension" />
        <line x1={imageX} y1={imageTopY} x2={lensX} y2={axisY} className="converging-lens-virtual-extension" style={{ opacity: raysOpacity }} data-testid="converging-lens-virtual-central-extension" />
        <line x1={imageX} y1={imageTopY} x2={lensX} y2={imageTopY} className="converging-lens-virtual-extension" style={{ opacity: raysOpacity }} data-testid="converging-lens-virtual-focal-extension" />

        <line x1={objectX} y1={objectTopY} x2={lensX} y2={objectTopY} className="converging-lens-virtual-ray" style={{ opacity: raysOpacity }} />
        <line x1={lensX} y1={objectTopY} x2={parallelEnd.x} y2={parallelEnd.y} className="converging-lens-virtual-ray" style={{ opacity: raysOpacity }} markerEnd="url(#converging-lens-virtual-ray-arrow)" data-testid="converging-lens-virtual-parallel-ray" />
        <line x1={objectX} y1={objectTopY} x2={lensX} y2={axisY} className="converging-lens-virtual-ray converging-lens-virtual-ray--central" style={{ opacity: raysOpacity }} />
        <line x1={lensX} y1={axisY} x2={centralEnd.x} y2={centralEnd.y} className="converging-lens-virtual-ray converging-lens-virtual-ray--central" style={{ opacity: raysOpacity }} markerEnd="url(#converging-lens-virtual-ray-arrow)" data-testid="converging-lens-virtual-central-ray" />
        <line x1={objectX} y1={objectTopY} x2={lensX} y2={imageTopY} className="converging-lens-virtual-ray" style={{ opacity: raysOpacity }} />
        <line x1={lensX} y1={imageTopY} x2="625" y2={imageTopY} className="converging-lens-virtual-ray" style={{ opacity: raysOpacity }} markerEnd="url(#converging-lens-virtual-ray-arrow)" data-testid="converging-lens-virtual-focal-ray" />
        <text x="55" y="52" className="converging-lens-ray-label">① 平行入射 → 经 F₂</text>
        <text x="225" y="84" className="converging-lens-ray-label">② 过光心近似不偏折</text>
        <text x="512" y="104" className="converging-lens-ray-label">③ 延长线经 F₁ → 平行射出</text>
      </svg>
      <div className="converging-lens-readouts" data-testid="converging-lens-virtual-readout" aria-live="polite">
        <div><span>焦距 f</span><strong>{format(state.focalLength)} m</strong></div>
        <div><span>物距 dₒ</span><strong>{format(state.objectDistance)} m</strong></div>
        <div><span>有符号像距 dᵢ</span><strong>{format(state.imageDistance)} m</strong></div>
        <div><span>物高 hₒ</span><strong>{format(state.objectHeight)} m</strong></div>
        <div><span>像高 hᵢ</span><strong>{format(state.imageHeight)} m</strong></div>
        <div><span>放大率 m</span><strong>{format(state.magnification)}</strong></div>
      </div>
      <p className="converging-lens-classification" data-testid="converging-lens-virtual-classification">折射光仍发散；反向延长线在物体同侧交于正立、放大的虚像，不能投射到屏幕。|dᵢ| 大于 dₒ。</p>
      <p className="converging-lens-step" data-testid="converging-lens-virtual-step">{step}</p>
      <p className="physics-caption">理想薄凸透镜焦内成像示意：透镜后的真实折射光线向外发散；虚像只由反向延长线回溯得到，位于物体同侧且不可直接投影。进度只表示作图讲解步骤；镜片轮廓、光线粗细和高度不是实际尺寸或光强比例。</p>
    </div>
  );
}
