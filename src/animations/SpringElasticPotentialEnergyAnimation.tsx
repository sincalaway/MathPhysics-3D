import { springElasticPotentialEnergyState } from '../lib/springElasticPotentialEnergy';
import type { AnimationProps } from './types';

const energyFormat = new Intl.NumberFormat('zh-CN', { minimumFractionDigits: 3, maximumFractionDigits: 3 });
const displacementFormat = new Intl.NumberFormat('zh-CN', { minimumFractionDigits: 3, maximumFractionDigits: 3 });

function springPath(startX: number, endX: number, y: number) {
  const turns = 8;
  const segments = turns * 2;
  const points = [`M ${startX} ${y}`];
  for (let index = 1; index < segments; index += 1) {
    const x = startX + ((endX - startX) * index) / segments;
    const offset = index % 2 === 0 ? -12 : 12;
    points.push(`L ${x} ${y + offset}`);
  }
  points.push(`L ${endX} ${y}`);
  return points.join(' ');
}

export default function SpringElasticPotentialEnergyAnimation({ params, progress }: AnimationProps) {
  const springConstantNPerM = params.springConstantNPerM ?? 40;
  const targetDisplacementM = params.displacementM ?? 0.05;
  const safeProgress = Number.isFinite(progress) ? Math.min(1, Math.max(0, progress)) : 0;
  const currentDisplacementM = targetDisplacementM * safeProgress;
  const state = springElasticPotentialEnergyState(springConstantNPerM, currentDisplacementM);
  const targetState = springElasticPotentialEnergyState(springConstantNPerM, targetDisplacementM);
  const currentXLabel = currentDisplacementM === 0
    ? '0.000'
    : `${currentDisplacementM > 0 ? '+' : '−'}${displacementFormat.format(Math.abs(currentDisplacementM))}`;
  const targetXLabel = targetDisplacementM === 0
    ? '0.000'
    : `${targetDisplacementM > 0 ? '+' : '−'}${displacementFormat.format(Math.abs(targetDisplacementM))}`;
  const energyLabel = energyFormat.format(state.elasticPotentialEnergyJ);
  const targetEnergyLabel = energyFormat.format(targetState.elasticPotentialEnergyJ);
  const cartX = 316 + currentDisplacementM * 620;
  const cartCenterX = cartX + 76 / 2;
  const equilibriumCenterX = 354;
  const springArrowDirection = currentDisplacementM > 0 ? -1 : 1;
  const graphAxisY = 335;
  const graphTopY = 266;
  const graphCenterX = 330;
  const graphScaleX = 1550;
  const graphMaximumEnergy = 0.5 * springConstantNPerM * 0.1 * 0.1;
  const graphPointX = graphCenterX + currentDisplacementM * graphScaleX;
  const graphPointY = graphAxisY - (state.elasticPotentialEnergyJ / graphMaximumEnergy) * (graphAxisY - graphTopY);
  const curvePoints = Array.from({ length: 41 }, (_, index) => {
    const displacement = -0.1 + (index / 40) * 0.2;
    const energy = 0.5 * springConstantNPerM * displacement * displacement;
    const x = graphCenterX + displacement * graphScaleX;
    const y = graphAxisY - (energy / graphMaximumEnergy) * (graphAxisY - graphTopY);
    return `${index === 0 ? 'M' : 'L'} ${x} ${y}`;
  }).join(' ');
  const ariaLabel = `弹簧弹性势能示意：劲度系数 ${springConstantNPerM} 牛每米，当前形变量 ${currentXLabel} 米，弹性势能 ${energyLabel} 焦，准静态外力功 ${energyLabel} 焦，弹簧力做功 ${state.springWorkJ === 0 ? '0.000' : `负${energyLabel}`} 焦；目标形变量 ${targetXLabel} 米，目标势能 ${targetEnergyLabel} 焦；势能零点在未形变位置，图形不按比例，进度不表示真实时间。`;

  return (
    <div className="physics-model-stage spring-elastic-energy-stage">
      <svg className="physics-visual spring-elastic-energy-visual" viewBox="0 0 620 390" role="img" aria-label={ariaLabel}>
        <defs>
          <marker id="spring-energy-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
            <path d="M 0 0 L 6 3 L 0 6 z" className="spring-energy-arrowhead" />
          </marker>
          <marker id="spring-energy-displacement-arrow" markerWidth="8" markerHeight="8" refX="6" refY="3" orient="auto">
            <path d="M 0 0 L 6 3 L 0 6 z" className="spring-energy-displacement-arrowhead" />
          </marker>
        </defs>
        <text x="310" y="22" textAnchor="middle" className="spring-energy-heading">弹簧弹性势能 · Uₛ=½kx²</text>
        <text x="310" y="42" textAnchor="middle" className="spring-energy-caption">未形变位置取 Uₛ=0；动画进度表示形变进度，不表示真实时间</text>

        <rect x="78" y="98" width="17" height="80" rx="2" className="spring-energy-wall" />
        <path d="M 68 101 L 78 111 M 68 117 L 78 127 M 68 133 L 78 143 M 68 149 L 78 159 M 68 165 L 78 175" className="spring-energy-hatch" />
        <path d={springPath(95, cartX, 140)} className="spring-energy-spring" data-testid="spring-energy-spring" />
        <rect x="316" y="111" width="76" height="45" rx="7" className="spring-energy-equilibrium-cart" data-testid="spring-energy-equilibrium" />
        <rect x={cartX} y="111" width="76" height="45" rx="7" className="spring-energy-cart" data-testid="spring-energy-cart" />
        <circle cx={cartX + 16} cy="160" r="5" className="spring-energy-wheel" />
        <circle cx={cartX + 60} cy="160" r="5" className="spring-energy-wheel" />
        <line x1="95" y1="177" x2="492" y2="177" className="spring-energy-track" />
        <line x1={equilibriumCenterX} y1="170" x2={equilibriumCenterX} y2="184" className="spring-energy-equilibrium-mark" />
        {currentDisplacementM !== 0 && (
          <line x1={equilibriumCenterX} y1="194" x2={cartCenterX} y2="194" className="spring-energy-displacement" markerEnd="url(#spring-energy-displacement-arrow)" data-testid="spring-energy-displacement" />
        )}
        {currentDisplacementM !== 0 && (
          <line
            x1={cartCenterX}
            y1="98"
            x2={cartCenterX + springArrowDirection * 48}
            y2="98"
            className="spring-energy-force"
            markerEnd="url(#spring-energy-arrow)"
            data-testid="spring-energy-force-arrow"
          />
        )}
        <text x="354" y="210" textAnchor="middle" className="spring-energy-caption">未形变平衡位置 x=0</text>
        <text x="310" y="230" textAnchor="middle" className="spring-energy-caption">当前 x={currentXLabel} m　·　目标 x={targetXLabel} m　·　当前 Uₛ={energyLabel} J</text>

        <text x="310" y="253" textAnchor="middle" className="spring-energy-graph-title">弹性势能与形变量关系（Uₛ 对 x 的抛物线）</text>
        <line x1="145" y1={graphTopY} x2="515" y2={graphTopY} className="spring-energy-grid" />
        <line x1="145" y1={graphAxisY} x2="515" y2={graphAxisY} className="spring-energy-axis" />
        <line x1={graphCenterX} y1="260" x2={graphCenterX} y2="340" className="spring-energy-axis" />
        <path d={curvePoints} className="spring-energy-curve" data-testid="spring-energy-curve" />
        <line x1={graphPointX} y1={graphAxisY} x2={graphPointX} y2={graphPointY} className="spring-energy-value-line" data-testid="spring-energy-value-line" />
        <circle cx={graphPointX} cy={graphPointY} r="5.5" className="spring-energy-point" data-testid="spring-energy-graph-point" />
        <text x="145" y="357" textAnchor="middle" className="spring-energy-axis-label">−0.10</text>
        <text x={graphCenterX} y="357" textAnchor="middle" className="spring-energy-axis-label">0</text>
        <text x="515" y="357" textAnchor="middle" className="spring-energy-axis-label">+0.10 x (m)</text>
        <text x="136" y={graphTopY + 4} textAnchor="end" className="spring-energy-axis-label">{energyFormat.format(graphMaximumEnergy)} J</text>
        <text x="136" y={graphAxisY + 4} textAnchor="end" className="spring-energy-axis-label">0 Uₛ</text>
      </svg>

      <div className="spring-energy-readouts" data-testid="spring-elastic-energy-readout" aria-live="polite">
        <div><span>当前弹性势能 Uₛ</span><strong>{energyLabel} J</strong></div>
        <div><span>外力准静态功（从 x=0）</span><strong>+{energyLabel} J</strong></div>
        <div><span>弹簧力做功 Wₛ（从 x=0）</span><strong>{state.springWorkJ === 0 ? '0.000' : `−${energyLabel}`} J</strong></div>
      </div>
      <p className="spring-energy-equation" data-testid="spring-elastic-energy-equation">Uₛ=½kx²=½×{springConstantNPerM} N/m×({currentXLabel} m)²={energyLabel} J</p>
      <p className="spring-energy-work-note">从未形变位置准静态移动到当前形变时，无耗散且动能不变才有 W_ext=ΔUₛ；弹簧力做功 Wₛ=−ΔUₛ。一般运动的外力功还可能改变动能。</p>
      <p className="spring-energy-note">压缩与伸长的 x 符号相反，但 Uₛ 取决于 x²。示意图和力箭头不按比例；不模拟真实振动、速度或时间。</p>
    </div>
  );
}
