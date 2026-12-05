import { sphereSurfaceArea } from '../lib/sphereSurfaceArea';
import type { AnimationProps } from './types';

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));
const fmt = (value: number) => value.toFixed(2);

export default function SphereSurfaceAreaAnimation({ params, progress }: AnimationProps) {
  const radius = clamp(Number.isFinite(params.radius) ? params.radius : 3, 1, 6);
  const amount = clamp(Number.isFinite(progress) ? progress : 0, 0, 1);
  const model = sphereSurfaceArea(radius, amount);
  const cx = 240;
  const cy = 205;
  const scale = 142 / 6;
  const sphereRadius = radius * scale;
  const bandHeight = 2 * sphereRadius * amount;
  const bandY = cy + sphereRadius - bandHeight;
  const aria = `球面表面积二维 SVG 示意（不是真实三维测量或展开，右侧圆仅作公式等价示意，不是球面展开图）；半径 r=${fmt(radius)} 厘米，直径 d=${fmt(model.diameter)} 厘米；球面总表面积 S=${fmt(model.surfaceArea)} 平方厘米；当前覆盖进度 ${Math.round(amount * 100)}%，球冠曲面面积 ${fmt(model.currentSurfaceArea)} 平方厘米（包含背面）`;

  return <div className="senior-animation-stage sphere-surface-area-stage" role="region" aria-label="球的表面积：球面覆盖进度与等价公式" tabIndex={0}>
    <svg className="senior-svg sphere-surface-area-svg" viewBox="0 0 680 430" role="img" aria-label={aria}>
      <defs>
        <radialGradient id="sphere-surface-area-fill" cx="35%" cy="28%"><stop offset="0" stopColor="#f4d58b" stopOpacity=".95" /><stop offset="1" stopColor="#c97855" stopOpacity=".72" /></radialGradient>
        <clipPath id="sphere-surface-area-clip"><circle cx={cx} cy={cy} r={sphereRadius} /></clipPath>
      </defs>
      <text x="34" y="30" className="senior-svg-kicker">球面表面积 · S=4πr²=πd²</text>
      <text x="34" y="54" className="senior-svg-small">二维投影示意：从南极向北极覆盖；球冠曲面面积计入前后两面</text>
      <circle data-testid="sphere-surface-outline" cx={cx} cy={cy} r={sphereRadius} fill="rgba(112,216,192,.10)" stroke="#70d8c0" strokeWidth="3" />
      <g clipPath="url(#sphere-surface-area-clip)">
        {amount > 0 && <rect data-testid="sphere-surface-covered" x={cx - sphereRadius} y={bandY} width={sphereRadius * 2} height={bandHeight} fill="url(#sphere-surface-area-fill)" opacity=".82" />}
      </g>
      <ellipse cx={cx} cy={cy + sphereRadius * .36} rx={sphereRadius * .72} ry={sphereRadius * .18} fill="none" stroke="rgba(223,246,239,.6)" strokeDasharray="7 6" />
      <line data-testid="sphere-surface-diameter" x1={cx - sphereRadius} y1={cy} x2={cx + sphereRadius} y2={cy} stroke="#dff6ef" strokeWidth="2" />
      <text x={cx - sphereRadius + 4} y={cy - 10} className="senior-svg-small">d={fmt(model.diameter)} cm</text>
      <line x1={cx} y1={cy} x2={cx + sphereRadius} y2={cy} stroke="#f0c66f" strokeWidth="2" />
      <text x={cx + sphereRadius / 2 - 8} y={cy + 20} className="senior-svg-small">r={fmt(radius)} cm</text>
      <g data-testid="sphere-equivalent-circle">
        <circle cx="505" cy="195" r="62" fill="rgba(112,216,192,.12)" stroke="#70d8c0" strokeWidth="2" />
        <text x="443" y="285" className="senior-svg-small">等价形式：S=πd²</text>
        <text x="443" y="307" className="senior-svg-small">球面面积 = 4 × πr²</text>
      </g>
      <text x="34" y="397" className="senior-svg-small">进度 {Math.round(amount * 100)}% · 球冠曲面面积 {fmt(model.currentSurfaceArea)} cm²（含背面；总面积 S 固定）</text>
    </svg>
    <div className="senior-animation-readout sphere-surface-area-readout" data-testid="sphere-surface-area-readout">
      <span>半径<strong>r = {fmt(radius)} cm</strong></span><span>直径<strong>d = 2r = {fmt(model.diameter)} cm</strong></span>
      <span data-testid="sphere-total-surface-area">球面总表面积<strong>S = 4πr² = πd² = {fmt(model.surfaceArea)} cm²</strong></span>
      <span data-testid="sphere-current-surface-area">球冠曲面示意<strong>{Math.round(amount * 100)}% · 不是体积；曲面面积 {fmt(model.currentSurfaceArea)} cm²</strong></span>
    </div>
    <p className="senior-animation-note">只讨论半径 r&gt;0 的球面表面积，单位是平方长度；不讨论实心球体积、半球总面积、球壳或材料厚度；球冠仅用于下述进度示意。进度 p 表示南极向北极的球冠高度占直径的比例；球冠曲面面积（含背面、不含截面）为 pS。二维投影着色仅示意位置，像素面积与颜色深浅不代表实际曲面面积；不表示真实展开或体积。</p>
  </div>;
}
