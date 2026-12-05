import { rightConeSurfaceArea } from '../lib/rightConeSurfaceArea';
import type { AnimationProps } from './types';

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));
const fmt = (value: number) => value.toFixed(2);
const pointOnCircle = (cx: number, cy: number, radius: number, angle: number) => `${cx + radius * Math.cos(angle)} ${cy + radius * Math.sin(angle)}`;

export default function RightConeSurfaceAreaAnimation({ params, progress }: AnimationProps) {
  const radius = clamp(Number.isFinite(params.radius) ? params.radius : 3, 1, 6);
  const height = clamp(Number.isFinite(params.height) ? params.height : 4, 2, 10);
  const amount = clamp(Number.isFinite(progress) ? progress : 0, 0, 1);
  const model = rightConeSurfaceArea(radius, height, amount);
  const solidScale = Math.min(50 / radius, 150 / height);
  const rx = radius * solidScale;
  const ry = rx * 0.28;
  const apexX = 128;
  const apexY = 82;
  const baseY = apexY + height * solidScale;
  const sectorScale = Math.min(72 / radius, 125 / model.slantHeight);
  const sectorRadius = model.slantHeight * sectorScale;
  const sectorCx = 420;
  // Keep the base circle in a separate lower band: at the largest radius its
  // stroke must not collide with the caption or the progress footer.
  const sectorCy = 224;
  const startAngle = -Math.PI / 2 - model.sectorAngleRadians / 2;
  const endAngle = startAngle + model.sectorAngleRadians;
  const currentEnd = startAngle + model.currentSectorAngleRadians;
  const fullStart = pointOnCircle(sectorCx, sectorCy, sectorRadius, startAngle);
  const fullEnd = pointOnCircle(sectorCx, sectorCy, sectorRadius, endAngle);
  const currentEndPoint = pointOnCircle(sectorCx, sectorCy, sectorRadius, currentEnd);
  const largeArc = model.sectorAngleRadians > Math.PI ? 1 : 0;
  const currentLargeArc = model.currentSectorAngleRadians > Math.PI ? 1 : 0;
  const sectorPath = `M ${sectorCx} ${sectorCy} L ${fullStart} A ${sectorRadius} ${sectorRadius} 0 ${largeArc} 1 ${fullEnd} Z`;
  const currentSectorPath = amount > 0 ? `M ${sectorCx} ${sectorCy} L ${fullStart} A ${sectorRadius} ${sectorRadius} 0 ${currentLargeArc} 1 ${currentEndPoint} Z` : '';
  const aria = `直圆锥侧面积与表面积，半径 r=${radius} 厘米，高 h=${height} 厘米，母线 l=${fmt(model.slantHeight)} 厘米；侧面积 ${fmt(model.lateralArea)} 平方厘米，底面积 ${fmt(model.baseArea)} 平方厘米，总表面积 ${fmt(model.totalArea)} 平方厘米；扇形半径 l，完整圆心角 ${fmt(model.sectorAngleDegrees)} 度，当前展开 ${Math.round(amount * 100)}%`;
  return <div className="senior-animation-stage right-cone-surface-area-stage" role="region" aria-label="直圆锥表面积：扇形展开互动动画" tabIndex={0}>
      <svg className="senior-svg right-cone-surface-area-svg" viewBox="0 0 680 480" role="img" aria-label={aria}>
      <text x="34" y="30" className="senior-svg-kicker" textLength="610" lengthAdjust="spacingAndGlyphs">直圆锥表面积 · S侧=πrl，S全=πrl+πr²</text>
      <text data-testid="right-cone-surface-subtitle" x="34" y="54" className="senior-svg-small" textLength="610" lengthAdjust="spacingAndGlyphs">左：直圆锥与轴截面；右：侧面展开为半径 l 的扇形（静态等尺度表示）</text>
      <g data-testid="right-cone-solid">
        <path d={`M ${apexX} ${apexY} L ${apexX - rx} ${baseY} A ${rx} ${ry} 0 0 0 ${apexX + rx} ${baseY} Z`} fill="rgba(112,216,192,.16)" stroke="#70d8c0" strokeWidth="3" />
        <ellipse cx={apexX} cy={baseY} rx={rx} ry={ry} fill="rgba(112,216,192,.2)" stroke="#70d8c0" strokeWidth="3" />
        <line x1={apexX} y1={apexY} x2={apexX + rx} y2={baseY} stroke="#f0c66f" strokeWidth="2" />
        <line x1={apexX} y1={apexY} x2={apexX} y2={baseY} stroke="#dff6ef" strokeDasharray="5 5" strokeWidth="2" />
        <text x={apexX + rx / 2 + 4} y={(apexY + baseY) / 2 - 8} className="senior-svg-small">l={fmt(model.slantHeight)} cm</text>
        <text x={apexX - 16} y={(apexY + baseY) / 2} className="senior-svg-small">h</text>
        <text x={apexX - 26} y={baseY + 36} className="senior-svg-small">r={radius} cm</text>
        <text x={apexX - 34} y={baseY + 56} className="senior-svg-small">直圆锥</text>
      </g>
      <g data-testid="right-cone-net">
        <path data-testid="right-cone-sector-outline" d={sectorPath} fill="none" stroke="#f0c66f" strokeOpacity=".5" strokeDasharray="5 5" strokeWidth="2" />
        <path data-testid="right-cone-sector" d={currentSectorPath} fill="rgba(240,198,111,.72)" stroke="#f0c66f" strokeWidth="2" />
        <line x1={sectorCx} y1={sectorCy} x2={fullStart.split(' ')[0]} y2={fullStart.split(' ')[1]} stroke="#dff6ef" strokeWidth="2" />
        <line x1={sectorCx} y1={sectorCy} x2={fullEnd.split(' ')[0]} y2={fullEnd.split(' ')[1]} stroke="#dff6ef" strokeWidth="2" />
        <circle data-testid="right-cone-net-base" cx="548" cy="340" r={radius * sectorScale} fill="rgba(112,216,192,.32)" stroke="#70d8c0" strokeWidth="2" />
        <text data-testid="right-cone-sector-caption" x="300" y="425" className="senior-svg-small" textLength="300" lengthAdjust="spacingAndGlyphs">扇形半径 l；外弧长 2πr；底圆半径 r</text>
      </g>
      <text data-testid="right-cone-surface-footer" x="34" y="462" className="senior-svg-small" textLength="610" lengthAdjust="spacingAndGlyphs">进度 {Math.round(amount * 100)}% · 圆心角 {fmt(model.currentSectorAngleRadians * 180 / Math.PI)}° · 外弧 {fmt(model.currentArcLength)} cm · 当前侧面积 {fmt(model.currentLateralArea)} cm²</text>
    </svg>
    <div className="senior-animation-readout right-cone-surface-area-readout" data-testid="right-cone-surface-area-readout">
      <span>底面半径<strong>r = {fmt(radius)} cm</strong></span><span>圆锥高<strong>h = {fmt(height)} cm</strong></span><span>母线<strong>l = √(r²+h²) = {fmt(model.slantHeight)} cm</strong></span>
      <span data-testid="right-cone-lateral-area">侧面积<strong>S侧 = πrl = {fmt(model.lateralArea)} cm²</strong></span>
      <span data-testid="right-cone-base-area">底面积<strong>S底 = πr² = {fmt(model.baseArea)} cm²</strong></span>
      <span data-testid="right-cone-total-area">总表面积<strong>S全 = S侧 + S底 = {fmt(model.totalArea)} cm²</strong></span>
      <span data-testid="right-cone-current-area">展开进度<strong>{Math.round(amount * 100)}%（扇形角 {fmt(model.currentSectorAngleRadians * 180 / Math.PI)}°；当前侧面积 {fmt(model.currentLateralArea)} cm²）</strong></span>
    </div>
    <p className="senior-animation-note">仅讨论直圆锥（r&gt;0、h&gt;0）。进度表示扇形圆心角、外弧长和侧面积的真实完成比例；扇形与底圆保持同一长度尺度，不把透明度当作面积，也不表示真实折叠过程。</p>
  </div>;
}
