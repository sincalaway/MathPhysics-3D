import { hookesLawState } from '../lib/hookesLaw';
import type { AnimationProps } from './types';

const forceFormat = new Intl.NumberFormat('zh-CN', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const displacementFormat = new Intl.NumberFormat('zh-CN', { minimumFractionDigits: 3, maximumFractionDigits: 3 });

function signed(value: number, formatter: Intl.NumberFormat) {
  if (value === 0) return formatter.format(0);
  return `${value > 0 ? '+' : '−'}${formatter.format(Math.abs(value))}`;
}

function springPath(startX: number, endX: number, y: number) {
  const turns = 9;
  const segments = turns * 2;
  const points = [`M ${startX} ${y}`];
  for (let index = 1; index < segments; index += 1) {
    const x = startX + ((endX - startX) * index) / segments;
    const offset = index % 2 === 0 ? -13 : 13;
    points.push(`L ${x} ${y + offset}`);
  }
  points.push(`L ${endX} ${y}`);
  return points.join(' ');
}

export default function HookesLawAnimation({ params, progress }: AnimationProps) {
  const springConstantNPerM = params.springConstantNPerM ?? 40;
  const displacementM = params.displacementM ?? 0.05;
  const safeProgress = Number.isFinite(progress) ? Math.min(1, Math.max(0, progress)) : 0;
  const currentDisplacementM = displacementM * safeProgress;
  const state = hookesLawState(springConstantNPerM, currentDisplacementM);
  const springStartX = 103;
  const equilibriumCartX = 320;
  const cartWidth = 72;
  const cartOffsetX = currentDisplacementM * 600;
  const currentCartX = equilibriumCartX + cartOffsetX;
  const currentCartCenterX = currentCartX + cartWidth / 2;
  const forceArrowLength = Math.min(70, state.forceMagnitudeN * 8);
  const forceArrowEndX = currentCartCenterX + Math.sign(state.restoringForceN) * forceArrowLength;
  const graphAxisY = 305;
  const graphAxisX = 330;
  const graphScaleX = 1700;
  const graphScaleY = 5;
  const graphStartForceN = springConstantNPerM * 0.1;
  const graphEndForceN = -springConstantNPerM * 0.1;
  const graphStartY = graphAxisY - graphStartForceN * graphScaleY;
  const graphEndY = graphAxisY - graphEndForceN * graphScaleY;
  const graphPointX = graphAxisX + currentDisplacementM * graphScaleX;
  const graphPointY = graphAxisY - state.restoringForceN * graphScaleY;
  const directionLabel = state.restoringForceN > 0 ? '向右' : state.restoringForceN < 0 ? '向左' : '为零';
  const displacementLabel = signed(currentDisplacementM, displacementFormat);
  const forceLabel = signed(state.restoringForceN, forceFormat);
  const targetForceLabel = signed(-springConstantNPerM * displacementM, forceFormat);
  const ariaLabel = `胡克定律弹簧示意：劲度系数 ${springConstantNPerM} 牛每米，当前位移 ${displacementLabel} 米，弹簧恢复力 ${forceLabel} 牛，方向${directionLabel}。只适用于小形变线性弹性范围；图形不按比例，动画进度不表示真实时间。`;

  return (
    <div className="physics-model-stage hookes-law-stage">
      <svg className="physics-visual hookes-law-visual" viewBox="0 0 620 380" role="img" aria-label={ariaLabel}>
        <defs>
          <marker id="hookes-law-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
            <path d="M 0 0 L 6 3 L 0 6 z" className="hookes-law-arrowhead" />
          </marker>
        </defs>
        <text x="310" y="22" textAnchor="middle" className="hookes-law-heading">胡克定律 · 弹簧恢复力</text>
        <text x="310" y="42" textAnchor="middle" className="hookes-law-caption">示意图不按比例；进度表示位移，不表示实际运动时间</text>

        <rect x="86" y="96" width="17" height="78" rx="2" className="hookes-law-wall" />
        <path d="M 75 99 L 86 109 M 75 115 L 86 125 M 75 131 L 86 141 M 75 147 L 86 157 M 75 163 L 86 173" className="hookes-law-hatch" />
        <path d={springPath(springStartX, currentCartX, 136)} className="hookes-law-spring" data-testid="hookes-law-spring" />
        <rect x={equilibriumCartX} y="112" width={cartWidth} height="46" rx="7" className="hookes-law-equilibrium-cart" data-testid="hookes-law-equilibrium" />
        <rect x={currentCartX} y="112" width={cartWidth} height="46" rx="7" className="hookes-law-cart" data-testid="hookes-law-cart" />
        <circle cx={currentCartX + 16} cy="162" r="5" className="hookes-law-wheel" />
        <circle cx={currentCartX + cartWidth - 16} cy="162" r="5" className="hookes-law-wheel" />
        {forceArrowLength > 0 && (
          <line
            x1={currentCartCenterX}
            y1="101"
            x2={forceArrowEndX}
            y2="101"
            className="hookes-law-force-arrow"
            markerEnd="url(#hookes-law-arrow)"
            data-testid="hookes-law-force-arrow"
          />
        )}
        <text x={currentCartCenterX} y="91" textAnchor="middle" className="hookes-law-force-label">Fₛ {forceLabel} N</text>
        <line x1="100" y1="178" x2="484" y2="178" className="hookes-law-track" />
        <line x1="356" y1="171" x2="356" y2="185" className="hookes-law-equilibrium-mark" />
        {currentDisplacementM !== 0 && (
          <line
            x1="356"
            y1="190"
            x2={currentCartCenterX}
            y2="190"
            className="hookes-law-displacement-arrow"
            markerEnd="url(#hookes-law-arrow)"
            data-testid="hookes-law-displacement-arrow"
          />
        )}
        <text x="356" y="207" textAnchor="middle" className="hookes-law-caption">平衡位置 x=0</text>
        <text x="310" y="225" textAnchor="middle" className="hookes-law-caption">x={displacementLabel} m　·　当前 Fₛ={forceLabel} N　·　目标 Fₛ={targetForceLabel} N</text>

        <text x="310" y="246" textAnchor="middle" className="hookes-law-graph-title">恢复力与位移关系（斜率为 −k）</text>
        <line x1="145" y1="255" x2="515" y2="255" className="hookes-law-grid" />
        <line x1="145" y1="355" x2="515" y2="355" className="hookes-law-grid" />
        <line x1="145" y1={graphAxisY} x2="515" y2={graphAxisY} className="hookes-law-axis" />
        <line x1={graphAxisX} y1="251" x2={graphAxisX} y2="359" className="hookes-law-axis" />
        <line x1="160" y1={graphStartY} x2="500" y2={graphEndY} className="hookes-law-graph-line" data-testid="hookes-law-graph-line" />
        <circle cx={graphPointX} cy={graphPointY} r="6" className="hookes-law-graph-point" data-testid="hookes-law-graph-point" />
        <text x="160" y="372" textAnchor="middle" className="hookes-law-axis-label">−0.10</text>
        <text x="330" y="372" textAnchor="middle" className="hookes-law-axis-label">0</text>
        <text x="500" y="372" textAnchor="middle" className="hookes-law-axis-label">+0.10 x (m)</text>
        <text x="133" y="259" textAnchor="end" className="hookes-law-axis-label">+{Math.round(springConstantNPerM * 0.1)}</text>
        <text x="133" y="309" textAnchor="end" className="hookes-law-axis-label">0</text>
        <text x="133" y="359" textAnchor="end" className="hookes-law-axis-label">−{Math.round(springConstantNPerM * 0.1)} Fₛ (N)</text>
      </svg>

      <div className="hookes-law-readouts" data-testid="hookes-law-readout" aria-live="polite">
        <div><span>劲度系数 k</span><strong>{springConstantNPerM} N/m</strong></div>
        <div><span>当前位移 x</span><strong>{displacementLabel} m</strong></div>
        <div><span>恢复力 Fₛ（向右为正）</span><strong>{forceLabel} N · {directionLabel}</strong></div>
        <div><span>恢复力大小 |Fₛ|</span><strong>{forceFormat.format(state.forceMagnitudeN)} N</strong></div>
      </div>
      <p className="hookes-law-equation" data-testid="hookes-law-equation">Fₛ = −kx = −{springConstantNPerM} N/m × {displacementLabel} m = {forceLabel} N</p>
      <p className="hookes-law-note">仅在小形变线性弹性范围内使用。图中只画弹簧恢复力，不画可能用于保持滑块静止的外力；播放进度不模拟真实振动。</p>
    </div>
  );
}
