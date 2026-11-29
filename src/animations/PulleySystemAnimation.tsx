import { pulleySystemState, pulleySystemStrandChoices, type PulleySystemStrandCount } from '../lib/pulleySystem';
import type { AnimationProps } from './types';

const steps = [
  '沿绳路数直接支撑运动负载的绳段 N，不按滑轮数量猜机械优势。',
  '理想同一根绳各处张力相同；匀速提升时 N T=G。',
  '自由端拉力 F=T=G/N，理想机械优势 MA=N。',
  '负载升高 h 时绳端移动 N h；省力会换来更长的拉绳距离。',
  '理想输入功与势能增加相等；100% 只属于无损模型。',
];

function format(value: number, maximumFractionDigits = 2): string {
  return value.toLocaleString('en-US', { maximumFractionDigits });
}

function isStrandChoice(value: number | undefined): value is PulleySystemStrandCount {
  return value !== undefined && pulleySystemStrandChoices.includes(value as PulleySystemStrandCount);
}

export default function PulleySystemAnimation({ params, progress }: AnimationProps) {
  const weight = Number.isFinite(params.weight) && params.weight > 0 ? params.weight : 120;
  const height = Number.isFinite(params.height) && params.height > 0 ? params.height : 0.5;
  const strandCount = isStrandChoice(params.supportingStrands) ? params.supportingStrands : 4;
  const fraction = Number.isFinite(progress) ? Math.max(0, Math.min(1, progress)) : 0;
  const state = pulleySystemState(weight, height, strandCount);
  const stepIndex = Math.min(steps.length - 1, Math.floor(fraction * steps.length));

  const xStart = 68;
  const strandSpacing = 40;
  const xs = Array.from(
    { length: strandCount + (strandCount % 2 === 0 ? 1 : 0) },
    (_, index) => xStart + index * strandSpacing,
  );
  const blockY = 262 - height * 30 * fraction;
  const movableSheaveY = blockY - 24;
  const fixedSheaveY = 78;
  const anchorY = 48;
  const loopCount = strandCount % 2 === 0 ? strandCount : strandCount - 1;
  const loopIsMovable = (index: number) => strandCount % 2 === 0 ? index % 2 === 0 : index % 2 === 1;
  const evenCount = strandCount % 2 === 0;
  const freeEndIndex = evenCount ? strandCount : strandCount - 1;
  const freeEndX = xs[freeEndIndex] ?? xStart + freeEndIndex * strandSpacing;
  const freeEndY = evenCount
    ? 154 + state.ropePullDistanceM * 30 * fraction
    : 210 - state.ropePullDistanceM * 30 * fraction;
  const pulleyLoops = Array.from({ length: loopCount }, (_, index) => {
    const isMovable = loopIsMovable(index);
    return {
      index,
      isMovable,
      x: ((xs[index] ?? xStart) + (xs[index + 1] ?? xStart + strandSpacing)) / 2,
      y: isMovable ? movableSheaveY : fixedSheaveY,
    };
  });
  let ropePath = `M ${xs[0]} ${evenCount ? anchorY : blockY}`;
  for (const loop of pulleyLoops) {
    const leftX = xs[loop.index] ?? xStart;
    const rightX = xs[loop.index + 1] ?? leftX + strandSpacing;
    const curveDepth = loop.isMovable ? 22 : -20;
    ropePath += ` L ${leftX} ${loop.y} C ${leftX} ${loop.y + curveDepth} ${rightX} ${loop.y + curveDepth} ${rightX} ${loop.y}`;
  }
  ropePath += ` L ${freeEndX} ${freeEndY}`;

  const loadWeightText = format(weight, 0);
  const forceText = format(state.effortForceN);
  const distanceText = format(state.ropePullDistanceM);
  const workText = format(state.inputWorkJ);
  const directionText = state.effortDirection;
  const blockLeft = xStart - 22;
  const blockRight = (xs[strandCount - 1] ?? xStart + (strandCount - 1) * strandSpacing) + 22;
  const loadCenterX = (blockLeft + blockRight) / 2;
  const freeEndArrowY1 = evenCount ? freeEndY - 38 : freeEndY + 38;
  const freeEndArrowY2 = evenCount ? freeEndY - 5 : freeEndY + 5;
  const accessibleLabel = `理想滑轮组示意：当前有 ${strandCount} 段直接支撑负载的承重绳段，不是按滑轮数量计算机械优势。负载重力 G=${loadWeightText} 牛，拉力 F=T=${forceText} 牛，理想机械优势 MA=${strandCount}，负载升高 ${format(height)} 米时自由端${directionText}移动 ${distanceText} 米；输入功和有用输出功均为 ${workText} 焦耳。该图是 ${strandCount} 段承重绳的穿绕示意，图形和力箭头不按比例，进度不表示时间。`;

  return (
    <div className="physics-model-stage pulley-system-stage">
      <div
        className="pulley-system-scroll"
        role="region"
        aria-label="滑轮组图形，可用左右方向键横向查看"
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
            event.preventDefault();
            event.currentTarget.scrollLeft += event.key === 'ArrowRight' ? 48 : -48;
          }
        }}
      >
        <svg className="physics-visual pulley-system-visual" viewBox="0 0 900 420" role="img" aria-label={accessibleLabel}>
          <defs>
            <marker id="pulley-system-force-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#73c8ff" />
            </marker>
            <marker id="pulley-system-load-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#ff8d8d" />
            </marker>
            <marker id="pulley-system-distance-arrow" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 0 L 10 5 L 0 10 z" fill="#edc879" />
            </marker>
          </defs>

          <text x="20" y="25" className="physics-svg-title">理想滑轮组 · 先数承重绳段</text>
          <line x1={xStart - 28} y1="48" x2={freeEndX + 29} y2="48" className="lever-beam" />
          <text x={xStart - 22} y="38" className="lever-small-label">固定支架</text>

          <path data-testid="pulley-system-rope" d={ropePath} fill="none" stroke="#73c8ff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
          {pulleyLoops.map((loop) => (
            <g key={loop.index} data-testid={`pulley-system-sheave-${loop.index + 1}`}>
              <circle cx={loop.x} cy={loop.y} r="17" fill="#172b40" stroke={loop.isMovable ? '#70d8c0' : '#a299ff'} strokeWidth="3" />
              <circle cx={loop.x} cy={loop.y} r="3.5" fill="#edc879" />
            </g>
          ))}

          {evenCount ? (
            <>
              <circle cx={xs[0]} cy={anchorY} r="5" fill="#edc879" />
              <text x={(xs[0] ?? xStart) + 6} y={anchorY - 8} className="lever-small-label">绳端固定在支架</text>
            </>
          ) : (
            <>
              <circle cx={xs[0]} cy={blockY} r="5" fill="#edc879" />
              <text x={(xs[0] ?? xStart) + 7} y={blockY + 3} className="lever-small-label">绳端固定在运动块</text>
            </>
          )}

          <line x1={blockLeft} y1={blockY} x2={blockRight} y2={blockY} stroke="#70d8c0" strokeWidth="6" strokeLinecap="round" />
          <rect data-testid="pulley-system-load" x={loadCenterX - 45} y={blockY + 7} width="90" height="35" rx="5" fill="#173c60" stroke="#73c8ff" strokeWidth="2" />
          <text x={loadCenterX} y={blockY + 29} textAnchor="middle" className="lever-small-label">运动块 / 负载</text>
          <line x1={loadCenterX} y1={blockY + 47} x2={loadCenterX} y2={blockY + 77} stroke="#ff8d8d" strokeWidth="3" markerEnd="url(#pulley-system-load-arrow)" />
          <text x={loadCenterX + 8} y={blockY + 78} className="lever-force-label">G={loadWeightText} N</text>

          {Array.from({ length: strandCount }, (_, index) => {
            let labelY: number;
            if (evenCount && index === 0) labelY = (anchorY + movableSheaveY) / 2;
            else if (!evenCount && index === 0) labelY = (blockY + fixedSheaveY) / 2;
            else if (!evenCount && index === strandCount - 1) labelY = (movableSheaveY + freeEndY) / 2;
            else labelY = (fixedSheaveY + movableSheaveY) / 2;
            const x = xs[index] ?? xStart + index * strandSpacing;
            return (
              <g key={index} data-testid={`pulley-system-strand-${index + 1}`}>
                <circle cx={x} cy={labelY} r="9" fill="#132b3e" stroke="#70d8c0" strokeWidth="1.5" />
                <text x={x} y={labelY + 3} textAnchor="middle" className="pulley-system-strand-number">{index + 1}</text>
                <text x={x + 10} y={labelY - 9} className="pulley-system-tension-label">T</text>
              </g>
            );
          })}

          <circle data-testid="pulley-system-rope-end" cx={freeEndX} cy={freeEndY} r="5" fill="#edc879" />
          <line
            x1={freeEndX + 22}
            y1={freeEndArrowY1}
            x2={freeEndX + 22}
            y2={freeEndArrowY2}
            stroke="#73c8ff"
            strokeWidth="3"
            markerEnd="url(#pulley-system-force-arrow)"
          />
          <text x={freeEndX + 29} y={(freeEndArrowY1 + freeEndArrowY2) / 2} className="lever-force-label">F={forceText} N</text>
          <text x={freeEndX + 29} y={(freeEndArrowY1 + freeEndArrowY2) / 2 + 14} className="lever-small-label">{directionText}拉</text>

          <line x1={xStart - 29} y1="145" x2={xStart - 29} y2={blockY - 1} stroke="#edc879" strokeWidth="2" markerStart="url(#pulley-system-distance-arrow)" markerEnd="url(#pulley-system-distance-arrow)" />
          <text x="14" y="130" className="lever-arm-label">负载升 h</text>
          <text x="20" y="348" className="lever-small-label">编号圆点 = 直接支撑运动负载的绳段；轮子数量不定义 MA</text>
          <text x="20" y="365" className="lever-small-label">示意穿绕：活动轮随负载移动，固定轮主要改向；图形与位移均不按比例</text>

          <line x1="390" y1="42" x2="390" y2="390" className="lever-divider" />
          <text x="412" y="66" className="physics-svg-title">力与距离的交换</text>
          <text x="414" y="103" className="lever-equation">N = {strandCount} 条承重绳段</text>
          <text x="414" y="139" className="lever-equation">N T = G  →  T = F = G/N</text>
          <text x="414" y="174" className="lever-torque-label">G = {loadWeightText} N；F = {forceText} N</text>
          <text x="414" y="211" className="lever-equation">MA = G/F = N = {strandCount}</text>
          <text x="414" y="247" className="lever-torque-label">负载上升 h = {format(height)} m</text>
          <text x="414" y="276" className="lever-torque-label">自由端{directionText}移动 Nh = {distanceText} m</text>
          <text x="414" y="316" className="lever-equation">W_in = F·Nh = {workText} J</text>
          <text x="414" y="345" className="lever-torque-label">W_useful = Gh = {workText} J</text>
          <text x="414" y="375" className="lever-net-label">η = 100%（仅理想模型）</text>
          <text x="680" y="375" className="pulley-system-count-note">按绳段数，不按滑轮数</text>
        </svg>
      </div>

      <div className="physics-readouts pulley-system-readouts" data-testid="pulley-system-readout" aria-live="polite">
        <div><span>承重绳段数 N</span><strong>{strandCount} 段</strong></div>
        <div><span>每段张力 / 自由端拉力 F=T</span><strong>{forceText} N</strong></div>
        <div><span>理想机械优势 MA</span><strong>{strandCount}</strong></div>
        <div><span>自由端移动距离 Nh</span><strong>{distanceText} m（{directionText}）</strong></div>
        <div><span>输入功 W_in</span><strong>{workText} J</strong></div>
        <div><span>理想效率 η</span><strong>{format(state.efficiencyPercent, 0)}%</strong></div>
      </div>
      <p className="physics-caption" data-testid="pulley-system-step" role="status">讲解步骤 {stepIndex + 1}/{steps.length}：{steps[stepIndex]}</p>
      <p className="physics-caption">理想轻绳不可伸长、滑轮和运动块无质量、无摩擦、不打滑；所有承重段平行竖直、张力相同，负载匀速或准静态提升。承重绳段不是滑轮数量；实际机械优势、摩擦损耗和效率不由此理想模型保证。</p>
    </div>
  );
}
