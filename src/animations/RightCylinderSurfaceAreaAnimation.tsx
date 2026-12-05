import { rightCylinderSurfaceArea } from '../lib/rightCylinderSurfaceArea';
import type { AnimationProps } from './types';

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));
const fmt = (value: number) => value.toFixed(2);

export default function RightCylinderSurfaceAreaAnimation({ params, progress }: AnimationProps) {
  const radius = clamp(Number.isFinite(params.radius) ? params.radius : 2, 1, 5);
  const height = clamp(Number.isFinite(params.height) ? params.height : 6, 2, 10);
  const amount = clamp(Number.isFinite(progress) ? progress : 0, 0, 1);
  const model = rightCylinderSurfaceArea(radius, height, amount);

  // Each drawing keeps one scale factor for its own geometry. In the net,
  // circle radius is exactly r * netScale and rectangle width is 2πr * netScale.
  const leftCx = 135;
  const topY = 112;
  const geometryScale = Math.min(58 / radius, 148 / height);
  const rx = radius * geometryScale;
  const ry = rx * 0.28;
  const bodyHeight = height * geometryScale;
  const baseY = topY + bodyHeight;

  const rightX = 350;
  const netTop = 145;
  const netMaxWidth = 220;
  const netMaxHeight = 148;
  const netScale = Math.min(netMaxWidth / model.circumference, netMaxHeight / height);
  const netFullWidth = model.circumference * netScale;
  const netWidth = netFullWidth * amount;
  const netH = height * netScale;
  const netCenterX = rightX + netFullWidth / 2;
  const circleR = radius * netScale;
  // Keep the largest net circles below the subtitle (their top is 61 at r=5).
  const baseGap = 12;
  const topBaseCy = netTop - baseGap - circleR;
  const bottomBaseCy = netTop + netH + baseGap + circleR;
  const aria = `直圆柱表面积，半径 r=${radius} 厘米，高 h=${height} 厘米；侧面积 S侧=${fmt(model.lateralArea)} 平方厘米；总表面积 S全=${fmt(model.totalArea)} 平方厘米；当前展开侧面积=${fmt(model.currentLateralArea)} 平方厘米；侧面展开宽度 ${Math.round(amount * 100)}%，两个底面显示强度 ${Math.round(amount * 100)}%`;

  return <div className="senior-animation-stage right-cylinder-surface-area-stage" role="region" aria-label="直圆柱表面积：侧面展开与两个圆底面互动动画" tabIndex={0}>
    <svg className="senior-svg right-cylinder-surface-area-svg" viewBox="0 0 680 450" role="img" aria-label={aria}>
      <text x="34" y="30" className="senior-svg-kicker" textLength="610" lengthAdjust="spacingAndGlyphs">直圆柱表面积 · S侧=2πrh，S全=2πrh+2πr²</text>
      <text data-testid="right-cylinder-subtitle" x="34" y="54" className="senior-svg-small" textLength="600" lengthAdjust="spacingAndGlyphs">侧面展开为长方形；两个圆底面与其分离显示，三块图形共同表示表面分解</text>
      <g data-testid="right-cylinder-solid">
        <path d={`M ${leftCx - rx} ${topY} L ${leftCx - rx} ${baseY} A ${rx} ${ry} 0 0 0 ${leftCx + rx} ${baseY} L ${leftCx + rx} ${topY}`} fill="rgba(112,216,192,.16)" stroke="#70d8c0" strokeWidth="3" />
        <ellipse data-testid="right-cylinder-surface-top" cx={leftCx} cy={topY} rx={rx} ry={ry} fill="rgba(112,216,192,.2)" stroke="#70d8c0" strokeWidth="3" />
        <ellipse data-testid="right-cylinder-surface-bottom" cx={leftCx} cy={baseY} rx={rx} ry={ry} fill="rgba(112,216,192,.2)" stroke="#70d8c0" strokeWidth="3" />
        <line x1={leftCx} y1={topY} x2={leftCx + rx} y2={topY} stroke="#dff6ef" strokeWidth="2" />
        <text x={leftCx + rx / 2 - 5} y={topY - 10} className="senior-svg-small">r={radius} cm</text>
        <text x={leftCx - 28} y={baseY + 36} className="senior-svg-small">原直圆柱</text>
      </g>
      <g data-testid="right-cylinder-net">
        <rect data-testid="right-cylinder-lateral-rectangle" x={rightX} y={netTop} width={netWidth} height={netH} fill="rgba(240,198,111,.68)" stroke="#f0c66f" strokeWidth="2" />
        <rect data-testid="right-cylinder-lateral-outline" x={rightX} y={netTop} width={netFullWidth} height={netH} fill="none" stroke="#f0c66f" strokeOpacity=".35" strokeDasharray="5 5" />
        <circle data-testid="right-cylinder-net-top-base" cx={netCenterX} cy={topBaseCy} r={circleR} fill="#70d8c0" fillOpacity={amount} stroke="#70d8c0" strokeWidth="2" />
        <circle data-testid="right-cylinder-net-bottom-base" cx={netCenterX} cy={bottomBaseCy} r={circleR} fill="#70d8c0" fillOpacity={amount} stroke="#70d8c0" strokeWidth="2" />
        <text data-testid="right-cylinder-net-caption" x={rightX} y={bottomBaseCy + circleR + 24} className="senior-svg-small" textLength="300" lengthAdjust="spacingAndGlyphs">分离分解图：圆底面半径 = r；填充强度表示显示强度</text>
        {amount > 0 && <line data-testid="right-cylinder-net-progress" x1={rightX} y1={netTop - 10} x2={rightX + netWidth} y2={netTop - 10} stroke="#f0c66f" strokeWidth="3" />}
      </g>
      <text data-testid="right-cylinder-footer" x="34" y="414" className="senior-svg-small" textLength="610" lengthAdjust="spacingAndGlyphs">进度 {Math.round(amount * 100)}% · 侧面展开宽度 {Math.round(amount * 100)}% · 已展开侧面积 {fmt(model.currentLateralArea)} cm² · 底面显示强度 {Math.round(amount * 100)}%</text>
    </svg>
    <div className="senior-animation-readout right-cylinder-surface-area-readout" data-testid="right-cylinder-surface-area-readout">
      <span>底面半径<strong>r = {fmt(radius)} cm</strong></span><span>圆柱高<strong>h = {fmt(height)} cm</strong></span>
      <span data-testid="right-cylinder-lateral-area">侧面积<strong>S侧 = 2πrh = {fmt(model.lateralArea)} cm²</strong></span>
      <span data-testid="right-cylinder-base-area-surface">单个圆底面<strong>πr² = {fmt(model.baseArea)} cm²</strong></span>
      <span data-testid="right-cylinder-total-surface-area">总表面积<strong>S全 = S侧 + 2πr² = {fmt(model.totalArea)} cm²</strong></span>
      <span data-testid="right-cylinder-current-surface-area">展开进度<strong>{Math.round(amount * 100)}%（已展开侧面积 {fmt(model.currentLateralArea)} cm²；底面显示强度 {Math.round(amount * 100)}%）</strong></span>
    </div>
    <p className="senior-animation-note">仅讨论直圆柱（r&gt;0、h&gt;0）的数学表面，不讨论材料厚度。进度只表示侧面长方形已展开宽度占完整宽度的比例；两个圆底面使用同一进度作为显示强度，不把透明度或进度解释为已显示总表面积。</p>
  </div>;
}
