import { planeMirrorImage } from '../lib/planeMirrorImage';
import type { AnimationProps } from './types';

const fmt = (value: number) => value.toFixed(2);
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

export default function PlaneMirrorImageAnimation({ params, progress, quality: _quality }: AnimationProps) {
  const objectDistance = params.objectDistance ?? 2;
  const objectHeight = params.objectHeight ?? 1;
  const state = planeMirrorImage(objectDistance, objectHeight);
  if (!state.valid) return <div className="physics-model-stage" role="status">无法计算：{state.reason}</div>;

  const mirrorX = 310;
  const baselineY = 208;
  const distanceScale = 70;
  const heightScale = 70;
  const objectX = mirrorX - state.objectDistance * distanceScale;
  const imageX = mirrorX + state.imageDistance * distanceScale;
  const objectTopY = baselineY - state.objectHeight * heightScale;
  const imageTopY = baselineY - state.imageHeight * heightScale;
  const progressClamped = clamp(progress, 0, 1);
  const rayOpacity = progressClamped < 0.34 ? 0.45 : 1;
  const extensionOpacity = progressClamped < 0.67 ? 0.35 : 1;
  const reflectedRayEndX = 70;
  const reflectedRayEndYs = [72, 196] as const;
  const mirrorHitY = (endY: number) => imageTopY + ((endY - imageTopY) * (mirrorX - imageX)) / (reflectedRayEndX - imageX);
  const upperHitY = mirrorHitY(reflectedRayEndYs[0]);
  const lowerHitY = mirrorHitY(reflectedRayEndYs[1]);
  const aria = `平面镜成像示意：物距 ${fmt(state.objectDistance)} 米，像距 ${fmt(state.imageDistance)} 米；物高 ${fmt(state.objectHeight)} 米，像高 ${fmt(state.imageHeight)} 米；像为镜后虚像，正立，与物等大`;
  const step = progressClamped < 0.34 ? '第 1 步 / 3 · 物体位于镜前' : progressClamped < 0.67 ? '第 2 步 / 3 · 反射光线在镜前向外发散' : '第 3 步 / 3 · 反向延长线在镜后相交于虚像';

  return (
    <div className="physics-model-stage plane-mirror-image-stage">
      <svg className="physics-visual plane-mirror-image-visual" viewBox="0 0 620 270" role="img" aria-label={aria}>
        <defs>
          <marker id="plane-mirror-image-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" fill="#70d8c0" /></marker>
        </defs>
        <rect x="0" y="0" width="310" height="270" className="plane-mirror-image-front" />
        <rect x="310" y="0" width="310" height="270" className="plane-mirror-image-back" />
        <line x1={mirrorX} y1="28" x2={mirrorX} y2="232" className="plane-mirror-image-mirror" />
        <line x1="310" y1="28" x2="310" y2="232" className="plane-mirror-image-mirror-edge" />
        <line x1="55" y1={baselineY} x2="565" y2={baselineY} className="plane-mirror-image-baseline" />
        <text x="88" y="30" className="physics-svg-title">镜前（实物）</text>
        <text x="425" y="30" className="physics-svg-title">镜后（虚像）</text>
        <text x="318" y="52" className="physics-svg-label">平面镜</text>

        <line x1={objectX} y1={baselineY} x2={objectX} y2={objectTopY} className="plane-mirror-image-object" />
        <path d={`M ${objectX - 7} ${objectTopY + 13} L ${objectX} ${objectTopY} L ${objectX + 7} ${objectTopY + 13}`} className="plane-mirror-image-object-arrow" />
        <line x1={imageX} y1={baselineY} x2={imageX} y2={imageTopY} className="plane-mirror-image-image" />
        <path d={`M ${imageX - 7} ${imageTopY + 13} L ${imageX} ${imageTopY} L ${imageX + 7} ${imageTopY + 13}`} className="plane-mirror-image-image-arrow" />
        <text x={objectX - 10} y={baselineY + 22} textAnchor="middle" className="physics-svg-label">物</text>
        <text x={imageX} y={baselineY + 22} textAnchor="middle" className="physics-svg-label">像（虚）</text>

        <line x1={objectX} y1={objectTopY} x2={mirrorX} y2={upperHitY} className="plane-mirror-image-ray plane-mirror-image-ray--incoming" style={{ opacity: rayOpacity }} markerEnd="url(#plane-mirror-image-arrow)" />
        <line x1={objectX} y1={objectTopY} x2={mirrorX} y2={lowerHitY} className="plane-mirror-image-ray plane-mirror-image-ray--incoming" style={{ opacity: rayOpacity }} markerEnd="url(#plane-mirror-image-arrow)" />
        <line x1={mirrorX} y1={upperHitY} x2={reflectedRayEndX} y2={reflectedRayEndYs[0]} className="plane-mirror-image-ray plane-mirror-image-ray--reflected" style={{ opacity: rayOpacity }} markerEnd="url(#plane-mirror-image-arrow)" />
        <line x1={mirrorX} y1={lowerHitY} x2={reflectedRayEndX} y2={reflectedRayEndYs[1]} className="plane-mirror-image-ray plane-mirror-image-ray--reflected" style={{ opacity: rayOpacity }} markerEnd="url(#plane-mirror-image-arrow)" />
        <line x1={mirrorX} y1={upperHitY} x2={imageX} y2={imageTopY} className="plane-mirror-image-extension" style={{ opacity: extensionOpacity }} />
        <line x1={mirrorX} y1={lowerHitY} x2={imageX} y2={imageTopY} className="plane-mirror-image-extension" style={{ opacity: extensionOpacity }} />
        <text x="62" y="61" className="plane-mirror-image-ray-label">反射光线（镜前发散）</text>
        <text x="374" y="150" className="plane-mirror-image-extension-label">虚线：反向延长线</text>
        <text x="120" y="252" className="plane-mirror-image-distance-label">dₒ = {fmt(state.objectDistance)} m</text>
        <text x="390" y="252" className="plane-mirror-image-distance-label">dᵢ = {fmt(state.imageDistance)} m</text>
      </svg>
      <div className="plane-mirror-image-readouts" data-testid="plane-mirror-image-readout" aria-live="polite">
        <div><span>物距 dₒ</span><strong>{fmt(state.objectDistance)} m</strong></div>
        <div><span>像距 dᵢ</span><strong>{fmt(state.imageDistance)} m</strong></div>
        <div><span>物高 / 像高</span><strong>{fmt(state.objectHeight)} m / {fmt(state.imageHeight)} m</strong></div>
        <div><span>像的性质</span><strong>虚像 · 正立 · 等大</strong></div>
      </div>
      <p className="plane-mirror-image-step" data-testid="plane-mirror-image-step">{step}</p>
      <p className="physics-caption">理想平面镜示意：物距与物高按同一比例绘制；像在镜后与物等距、等高、同大且正立。反射光线留在镜前；虚像由反射光线的反向延长线定位，光线仅看似从镜后发出，不能投到屏幕。播放进度表示讲解步骤，不表示真实传播时间。</p>
    </div>
  );
}
