import { rightCylinderVolume } from '../lib/rightCylinderVolume';
import type { AnimationProps } from './types';

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));
const fmt = (value: number) => value.toFixed(2);

export default function RightCylinderVolumeAnimation({ params, progress }: AnimationProps) {
  const radius = clamp(Number.isFinite(params.radius) ? params.radius : 2, 1, 5);
  const height = clamp(Number.isFinite(params.height) ? params.height : 6, 2, 10);
  const amount = clamp(Number.isFinite(progress) ? progress : 0, 0, 1);
  const model = rightCylinderVolume(radius, height, amount);
  const cx = 260; const topY = 78; const maxRadiusPx = 120; const maxHeightPx = 280;
  // r and h share one scale factor, so the visual width/height ratio follows the parameters.
  const geometryScale = Math.min(maxRadiusPx / radius, maxHeightPx / height);
  const rx = radius * geometryScale; const ry = rx * 0.28;
  const baseY = topY + height * geometryScale;
  const currentY = baseY - (baseY - topY) * amount;
  const bodyPath = `M ${cx - rx} ${topY} L ${cx - rx} ${baseY} A ${rx} ${ry} 0 0 0 ${cx + rx} ${baseY} L ${cx + rx} ${topY}`;
  const fillPath = amount > 0 ? `M ${cx - rx} ${currentY} L ${cx - rx} ${baseY} A ${rx} ${ry} 0 0 0 ${cx + rx} ${baseY} L ${cx + rx} ${currentY} A ${rx} ${ry} 0 0 1 ${cx - rx} ${currentY} Z` : '';
  const aria = `直圆柱，半径 r=${radius} 厘米，高 h=${height} 厘米；底面积 B=${fmt(model.baseArea)} 平方厘米；总体积 V=${fmt(model.volume)} 立方厘米；当前填充体积 ${fmt(model.currentVolume)} 立方厘米`;
  return <div className="senior-animation-stage right-cylinder-volume-stage" role="region" aria-label="直圆柱体积：底面积与高互动动画" tabIndex={0}>
    <svg className="senior-svg right-cylinder-volume-svg" viewBox="0 0 680 430" role="img" aria-label={aria}>
      <defs><linearGradient id="right-cylinder-fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#f0c66f" stopOpacity=".78" /><stop offset="1" stopColor="#d9825b" stopOpacity=".62" /></linearGradient></defs>
      <path d={bodyPath} fill="rgba(112,216,192,.16)" stroke="#70d8c0" strokeWidth="3" />
      {amount > 0 && <path d={fillPath} fill="url(#right-cylinder-fill)" stroke="#f0c66f" strokeWidth="2" />}
      <ellipse data-testid="right-cylinder-top" cx={cx} cy={topY} rx={rx} ry={ry} fill="rgba(112,216,192,.2)" stroke="#70d8c0" strokeWidth="3" />
      <ellipse cx={cx} cy={currentY} rx={rx} ry={ry} fill="none" stroke="#f0c66f" strokeWidth="2" strokeDasharray="6 5" />
      <line data-testid="right-cylinder-body-height" x1={cx + rx + 30} y1={topY} x2={cx + rx + 30} y2={baseY} stroke="#dff6ef" strokeWidth="2" />
      <line x1={cx + rx + 23} y1={topY} x2={cx + rx + 37} y2={topY} stroke="#dff6ef" /><line x1={cx + rx + 23} y1={baseY} x2={cx + rx + 37} y2={baseY} stroke="#dff6ef" />
      <text x={cx + rx + 44} y={(topY + baseY) / 2} className="senior-svg-label">h={height} cm</text>
      <line x1={cx} y1={topY} x2={cx + rx} y2={topY} stroke="#dff6ef" strokeWidth="2" /><text x={cx + rx / 2 - 5} y={topY - 10} className="senior-svg-small">r={radius} cm</text>
      <text x="42" y="42" className="senior-svg-kicker">直圆柱体积 · V=Bh=πr²h</text><text x="42" y="65" className="senior-svg-small">黄色层：当前填充；虚线椭圆：当前水平面</text>
      <text x="42" y="397" className="senior-svg-small">进度 {Math.round(amount * 100)}% · 当前高度 {fmt(model.currentHeight)} cm</text>
    </svg>
    <div className="senior-animation-readout right-cylinder-volume-readout" data-testid="right-cylinder-volume-readout">
      <span>底面半径<strong>r = {fmt(radius)} cm</strong></span><span>圆柱高<strong>h = {fmt(height)} cm</strong></span>
      <span data-testid="right-cylinder-base-area">底面积<strong>B = πr² = {fmt(model.baseArea)} cm²</strong></span>
      <span data-testid="right-cylinder-current-volume">当前填充体积<strong>V(p) = B·h·p = {fmt(model.currentVolume)} cm³</strong></span>
      <span data-testid="right-cylinder-total-volume">总体积<strong>V = Bh = πr²h = {fmt(model.volume)} cm³</strong></span>
      <span>进度<strong>{Math.round(amount * 100)}%（当前高度 {fmt(model.currentHeight)} cm）</strong></span>
    </div>
    <p className="senior-animation-note">仅讨论直圆柱（r&gt;0、h&gt;0）。演示滑块为有限范围，不是数学定义域；总体积固定由 r、h 决定，进度只改变当前填充体积。</p>
  </div>;
}
