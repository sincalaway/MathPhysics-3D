import { mechanicalEfficiencyState } from '../lib/mechanicalEfficiency';
import type { AnimationProps } from './types';

function format(value: number, maximumFractionDigits = 2): string {
  return value.toLocaleString('en-US', { maximumFractionDigits });
}

const explanationSteps = [
  '斜面长度 s 大于竖直高度 h，几何关系给出 sinθ = h/s。',
  '匀速上坡时沿斜面合力为零，因此推力 F = G·h/s + R。',
  '输入功为 F·s；有用输出是负载重力势能增加 G·h。',
  'η = 有用输出功 / 输入功 × 100%；R=0 是理想无损边界。',
];

export default function MechanicalEfficiencyAnimation({ params, progress }: AnimationProps) {
  const weight = params.weight ?? 30;
  const height = params.height ?? 2;
  const slopeLength = params.slopeLength ?? 5;
  const resistance = params.resistance ?? 5;
  const fraction = Number.isFinite(progress) ? Math.max(0, Math.min(1, progress)) : 0;
  const stepIndex = Math.min(explanationSteps.length - 1, Math.floor(fraction * explanationSteps.length));
  const state = mechanicalEfficiencyState(weight, height, slopeLength, resistance);

  const diagramLength = 250;
  const verticalRatio = height / slopeLength;
  const rise = diagramLength * verticalRatio;
  const run = diagramLength * Math.sqrt(1 - verticalRatio ** 2);
  const startX = 84;
  const baseY = 284;
  const endX = startX + run;
  const endY = baseY - rise;
  const ux = run / diagramLength;
  const uy = -rise / diagramLength;
  const angleDegrees = Math.atan2(rise, run) * (180 / Math.PI);
  const blockT = 0.46;
  const blockX = startX + run * blockT;
  const blockY = baseY - rise * blockT;
  const forceStartX = blockX - ux * 7;
  const forceStartY = blockY - uy * 7;
  const forceEndX = blockX + ux * 75;
  const forceEndY = blockY + uy * 75;
  const resistanceStartX = blockX + ux * 24;
  const resistanceStartY = blockY + uy * 24;
  const resistanceEndX = blockX - ux * 43;
  const resistanceEndY = blockY - uy * 43;
  const heightDimensionX = endX + 28;
  const efficiencyCaption = resistance === 0
    ? 'η = 100%（理想无损边界）'
    : `η ≈ ${format(state.efficiencyPercent)}%`;
  const accessibleLabel = `斜面提升中的机械效率示意：负载重力 G=${format(weight, 0)} 牛，竖直高度 h=${format(height, 0)} 米，斜面长度 s=${format(slopeLength, 0)} 米，等效阻力 R=${format(resistance, 0)} 牛；恒速上坡所需推力 F=${format(state.effortForceN)} 牛；输入功 ${format(state.inputWorkJ)} 焦耳，有用输出功 ${format(state.usefulWorkJ)} 焦耳，等效损耗功 ${format(state.lossWorkJ)} 焦耳，效率 ${format(state.efficiencyPercent)}%；100% 为理想无损边界；图中力箭头只示方向，讲解进度不表示物理时间或真实运动。`;

  return (
    <div className="physics-model-stage mechanical-efficiency-stage">
      <svg className="physics-visual mechanical-efficiency-visual" viewBox="0 0 760 340" role="img" aria-label={accessibleLabel}>
        <defs>
          <marker id="efficiency-effort-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#73c8ff" />
          </marker>
          <marker id="efficiency-resistance-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#edc879" />
          </marker>
          <marker id="efficiency-weight-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#ff8d8d" />
          </marker>
          <marker id="efficiency-dimension-arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#edc879" />
          </marker>
        </defs>

        <text x="24" y="25" className="physics-svg-title">斜面恒速提升 · 几何关系与能量账目</text>
        <line x1={startX - 30} y1={baseY} x2={endX + 38} y2={baseY} className="lever-beam" />
        <line x1={startX} y1={baseY} x2={endX} y2={endY} stroke="#8fa8c4" strokeWidth="9" strokeLinecap="round" />
        <line x1={startX} y1={baseY} x2={endX} y2={endY} stroke="#1d3651" strokeWidth="3" />

        <line x1={heightDimensionX} y1={endY} x2={heightDimensionX} y2={baseY} stroke="#edc879" strokeWidth="2" markerStart="url(#efficiency-dimension-arrow)" markerEnd="url(#efficiency-dimension-arrow)" />
        <line x1={endX + 5} y1={endY} x2={heightDimensionX + 5} y2={endY} stroke="#edc879" strokeDasharray="4 4" />
        <text x={heightDimensionX + 9} y={(endY + baseY) / 2} className="physics-svg-label">h = {format(height, 0)} m</text>

        <line
          x1={startX + ux * 24 + rise / diagramLength * 20}
          y1={baseY + uy * 24 + run / diagramLength * 20}
          x2={endX - ux * 24 + rise / diagramLength * 20}
          y2={endY - uy * 24 + run / diagramLength * 20}
          stroke="#70d8c0"
          strokeWidth="2"
          markerStart="url(#efficiency-dimension-arrow)"
          markerEnd="url(#efficiency-dimension-arrow)"
        />
        <text x={startX + run * 0.47 + 22} y={baseY - rise * 0.47 + 41} textAnchor="middle" className="physics-svg-label">s = {format(slopeLength, 0)} m</text>

        <rect
          data-testid="mechanical-efficiency-load"
          transform={`translate(${blockX} ${blockY}) rotate(${-angleDegrees})`}
          x="-19"
          y="-13"
          width="38"
          height="26"
          rx="4"
          fill="#173c60"
          stroke="#73c8ff"
          strokeWidth="2"
        />
        <line x1={forceStartX} y1={forceStartY} x2={forceEndX} y2={forceEndY} stroke="#73c8ff" strokeWidth="3" markerEnd="url(#efficiency-effort-arrow)" />
        <text x={forceEndX - 8} y={forceEndY - 13} textAnchor="end" className="physics-svg-label">推力 F 向上</text>
        {resistance > 0 && <line x1={resistanceStartX} y1={resistanceStartY} x2={resistanceEndX} y2={resistanceEndY} stroke="#edc879" strokeWidth="3" markerEnd="url(#efficiency-resistance-arrow)" />}
        {resistance > 0 && <text x={resistanceEndX - 2} y={resistanceEndY + 18} className="physics-svg-label">阻力 R</text>}
        <line x1={blockX + 25} y1={blockY - 22} x2={blockX + 25} y2={blockY + 39} stroke="#ff8d8d" strokeWidth="3" markerEnd="url(#efficiency-weight-arrow)" />
        <text x={blockX + 34} y={blockY + 43} className="physics-svg-label">G 向下</text>
        <text x={startX - 4} y={baseY + 25} className="physics-svg-caption">固定支承示意；不按尺寸或力的量值缩放</text>

        <line x1="474" y1="47" x2="474" y2="300" className="lever-divider" />
        <text x="495" y="69" className="physics-svg-title">同一提升过程</text>
        <text x="495" y="105" className="lever-equation">sin θ = h / s</text>
        <text x="495" y="139" className="lever-equation">F = G·h/s + R</text>
        <text x="495" y="183" className="lever-torque-label">输入功 W_in = F·s</text>
        <text x="495" y="211" className="lever-torque-label">有用功 W_useful = G·h</text>
        <text x="495" y="239" className="lever-torque-label">等效损耗 W_loss = R·s</text>
        <text x="495" y="278" className="lever-net-label">{efficiencyCaption}</text>
        <text x="495" y="304" className="physics-svg-caption">R=0 时为理想无损极限</text>
      </svg>

      <div className="physics-readouts mechanical-efficiency-readouts" data-testid="mechanical-efficiency-readout" aria-live="polite">
        <div><span>沿斜面推力 F</span><strong>{format(state.effortForceN)} N</strong></div>
        <div><span>输入功 W_in</span><strong>{format(state.inputWorkJ)} J</strong></div>
        <div><span>有用输出功 W_useful</span><strong>{format(state.usefulWorkJ)} J</strong></div>
        <div><span>等效损耗功 W_loss</span><strong>{format(state.lossWorkJ)} J</strong></div>
        <div><span>机械效率 η</span><strong>{format(state.efficiencyPercent)}%</strong></div>
      </div>
      <p className="physics-caption" data-testid="mechanical-efficiency-step" role="status">讲解步骤 {stepIndex + 1}/4：{explanationSteps[stepIndex]}</p>
      <p className="physics-caption">只讨论负载沿直斜面向上匀速移动的阶段，G&gt;0、h&gt;0、s&gt;h；起动/停止瞬态不计。R 是恒定等效沿斜面阻力（N），可代表摩擦等阻力，不是摩擦系数；F=Gh/s+R，W_in=Fs，W_useful=Gh，W_loss=Rs。0&lt;η≤100%；R=0 的 100% 是理想无损边界，真实机器有耗散时低于 100%。损耗读数不分解为热、形变或其他能量形式。图中力箭头只示方向；讲解进度不是物理时间、速度或实际运动轨迹。</p>
    </div>
  );
}
