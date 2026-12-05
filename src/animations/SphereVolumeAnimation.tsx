import { sphereVolume } from '../lib/sphereVolume';
import type { AnimationProps } from './types';

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));
const fmt = (value: number) => value.toFixed(2);

export default function SphereVolumeAnimation({ params, progress }: AnimationProps) {
  const radius = clamp(Number.isFinite(params.radius) ? params.radius : 3, 1, 6);
  const amount = clamp(Number.isFinite(progress) ? progress : 0, 0, 1);
  const model = sphereVolume(radius, amount);
  const cx = 280;
  const cy = 215;
  const maxRadiusPx = 142;
  const scale = maxRadiusPx / radius;
  const outerRadius = radius * scale;
  const currentRadius = model.currentRadius * scale;
  const aria = `实心球体积的二维 SVG 示意（不是真实三维测量或折叠）；半径 r=${fmt(radius)} 厘米，直径 d=${fmt(model.diameter)} 厘米；总体积 V=${fmt(model.volume)} 立方厘米；同心相似球半径比 p=${Math.round(amount * 100)}%，当前半径 ${fmt(model.currentRadius)} 厘米，当前体积 ${fmt(model.currentVolume)} 立方厘米，为总体积的 p³=${fmt(model.volumeRatio)}`;

  return <div className="senior-animation-stage sphere-volume-stage" role="region" aria-label="球体积：同心相似球体积按半径比的三次方变化" tabIndex={0}>
    <svg className="senior-svg sphere-volume-svg" viewBox="0 0 680 430" role="img" aria-label={aria}>
      <defs><radialGradient id="sphere-volume-fill" cx="35%" cy="30%"><stop offset="0" stopColor="#f4d58b" stopOpacity=".95" /><stop offset="1" stopColor="#c97855" stopOpacity=".72" /></radialGradient></defs>
      <text x="42" y="30" className="senior-svg-kicker">实心球体积 · V=4πr³/3=πd³/6</text>
      <text x="42" y="55" className="senior-svg-small">二维 SVG 示意 3D 球体；黄色同心球按半径比 p 缩放，不代表真实折叠或测量</text>
      <circle data-testid="sphere-outline" cx={cx} cy={cy} r={outerRadius} fill="rgba(112,216,192,.14)" stroke="#70d8c0" strokeWidth="3" />
      {amount > 0 && <circle data-testid="sphere-current-solid" cx={cx} cy={cy} r={currentRadius} fill="url(#sphere-volume-fill)" stroke="#f0c66f" strokeWidth="2" />}
      <ellipse cx={cx} cy={cy + outerRadius * 0.36} rx={outerRadius * 0.72} ry={outerRadius * 0.18} fill="none" stroke="rgba(223,246,239,.6)" strokeDasharray="7 6" />
      <line data-testid="sphere-diameter" x1={cx - outerRadius} y1={cy} x2={cx + outerRadius} y2={cy} stroke="#dff6ef" strokeWidth="2" />
      <text x={cx - outerRadius + 4} y={cy - 10} className="senior-svg-small">d={fmt(model.diameter)} cm</text>
      <line x1={cx} y1={cy} x2={cx + outerRadius} y2={cy} stroke="#f0c66f" strokeWidth="2" />
      <text x={cx + outerRadius / 2 - 8} y={cy - 10} className="senior-svg-small">r={fmt(radius)} cm</text>
      <text x="42" y="397" className="senior-svg-small">进度 p={Math.round(amount * 100)}% · 当前半径 {fmt(model.currentRadius)} cm · 体积比例 p³={fmt(model.volumeRatio)}</text>
    </svg>
    <div className="senior-animation-readout sphere-volume-readout" data-testid="sphere-volume-readout">
      <span>半径<strong>r = {fmt(radius)} cm</strong></span><span>直径<strong>d = 2r = {fmt(model.diameter)} cm</strong></span>
      <span data-testid="sphere-total-volume">总体积<strong>V = 4πr³/3 = πd³/6 = {fmt(model.volume)} cm³</strong></span>
      <span data-testid="sphere-current-volume">当前相似球体积<strong>V(p) = V·p³ = {fmt(model.currentVolume)} cm³（p={fmt(amount)}）</strong></span>
      <span>比例<strong>半径比 p = {Math.round(amount * 100)}% · 体积比 p³ = {fmt(model.volumeRatio)}（不是 p）</strong></span>
    </div>
    <p className="senior-animation-note">只讨论实心球（r&gt;0），不讨论半球、球冠、球壳、椭球或球面面积。动画进度 p 表示同心相似球的半径比，因此体积按 p³ 缩放；图形是二维示意，不声称真实三维折叠或测量。</p>
  </div>;
}
