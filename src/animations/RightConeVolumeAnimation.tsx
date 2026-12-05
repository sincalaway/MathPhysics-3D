import { rightConeVolume } from '../lib/rightConeVolume';
import type { AnimationProps } from './types';

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));
const fmt = (value: number) => value.toFixed(2);

export default function RightConeVolumeAnimation({ params, progress }: AnimationProps) {
  const radius = clamp(Number.isFinite(params.radius) ? params.radius : 3, 1, 6);
  const height = clamp(Number.isFinite(params.height) ? params.height : 6, 2, 10);
  const amount = clamp(Number.isFinite(progress) ? progress : 0, 0, 1);
  const model = rightConeVolume(radius, height, amount);
  const cx = 260; const apexY = 58; const maxRadiusPx = 126; const maxHeightPx = 300;
  const geometryScale = Math.min(maxRadiusPx / radius, maxHeightPx / height);
  const rx = radius * geometryScale; const ry = rx * 0.28;
  const baseY = apexY + height * geometryScale;
  const currentY = apexY + model.currentHeight * geometryScale;
  const currentRx = model.currentRadius * geometryScale;
  const conePath = `M ${cx} ${apexY} L ${cx - rx} ${baseY} A ${rx} ${ry} 0 0 0 ${cx + rx} ${baseY} Z`;
  const currentPath = amount > 0 ? `M ${cx} ${apexY} L ${cx - currentRx} ${currentY} A ${currentRx} ${currentRx * 0.28} 0 0 0 ${cx + currentRx} ${currentY} Z` : '';
  const aria = `直圆锥，半径 r=${radius} 厘米，高 h=${height} 厘米；底面积 B=${fmt(model.baseArea)} 平方厘米；总体积 V=${fmt(model.volume)} 立方厘米；从顶点起高度比例 p=${Math.round(amount * 100)}%，相似小圆锥半径 ${fmt(model.currentRadius)} 厘米，高 ${fmt(model.currentHeight)} 厘米，体积 ${fmt(model.currentVolume)} 立方厘米，为总体积的 p³=${fmt(amount ** 3)}`;
  return <div className="senior-animation-stage right-cone-volume-stage" role="region" aria-label="直圆锥体积：三分之一与相似比互动动画" tabIndex={0}>
    <svg className="senior-svg right-cone-volume-svg" viewBox="0 0 680 430" role="img" aria-label={aria}>
      <defs><linearGradient id="right-cone-fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#f0c66f" stopOpacity=".82" /><stop offset="1" stopColor="#d9825b" stopOpacity=".64" /></linearGradient></defs>
      <path d={conePath} fill="rgba(112,216,192,.16)" stroke="#70d8c0" strokeWidth="3" />
      {amount > 0 && <path data-testid="right-cone-current-solid" d={currentPath} fill="url(#right-cone-fill)" stroke="#f0c66f" strokeWidth="2" />}
      <ellipse data-testid="right-cone-base" cx={cx} cy={baseY} rx={rx} ry={ry} fill="rgba(112,216,192,.2)" stroke="#70d8c0" strokeWidth="3" />
      {amount > 0 && <ellipse data-testid="right-cone-current-base" cx={cx} cy={currentY} rx={currentRx} ry={currentRx * 0.28} fill="none" stroke="#f0c66f" strokeWidth="2" strokeDasharray="6 5" />}
      <line data-testid="right-cone-height" x1={cx + rx + 30} y1={apexY} x2={cx + rx + 30} y2={baseY} stroke="#dff6ef" strokeWidth="2" />
      <line x1={cx + rx + 23} y1={apexY} x2={cx + rx + 37} y2={apexY} stroke="#dff6ef" /><line x1={cx + rx + 23} y1={baseY} x2={cx + rx + 37} y2={baseY} stroke="#dff6ef" />
      <text x={cx + rx + 44} y={(apexY + baseY) / 2} className="senior-svg-label">h={height} cm</text>
      <line x1={cx} y1={baseY} x2={cx + rx} y2={baseY} stroke="#dff6ef" strokeWidth="2" /><text x={cx + rx / 2 - 5} y={baseY + 28} className="senior-svg-small">r={radius} cm</text>
      <text x="42" y="30" className="senior-svg-kicker">直圆锥体积 · V=πr²h/3</text>
      <text x="42" y="55" className="senior-svg-small">黄色层：从顶点起的相似小圆锥；高度比例 p 时体积比例为 p³</text>
      <text x="42" y="397" className="senior-svg-small">顶点起进度 {Math.round(amount * 100)}% · 当前高度 {fmt(model.currentHeight)} cm · 当前半径 {fmt(model.currentRadius)} cm</text>
    </svg>
    <div className="senior-animation-readout right-cone-volume-readout" data-testid="right-cone-volume-readout">
      <span>底面半径<strong>r = {fmt(radius)} cm</strong></span><span>圆锥高<strong>h = {fmt(height)} cm</strong></span>
      <span data-testid="right-cone-base-area">底面积<strong>B = πr² = {fmt(model.baseArea)} cm²</strong></span>
      <span data-testid="right-cone-total-volume">总体积<strong>V = Bh/3 = πr²h/3 = {fmt(model.volume)} cm³</strong></span>
      <span data-testid="right-cone-current-volume">顶点起相似小圆锥<strong>V(p) = V·p³ = {fmt(model.currentVolume)} cm³（p={fmt(amount)}）</strong></span>
      <span>比例<strong>高度 p = {Math.round(amount * 100)}% · 体积 p³ = {fmt(amount ** 3)}（不是 p）</strong></span>
    </div>
    <p className="senior-animation-note">仅讨论直圆锥（r&gt;0、h&gt;0）。从顶点起截取的相似小圆锥，其半径和高按 p 缩放，因此体积按 p³ 缩放；同底同高直圆柱体积的三分之一关系用于总体积公式。</p>
  </div>;
}
