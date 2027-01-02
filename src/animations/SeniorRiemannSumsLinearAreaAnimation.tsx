import { seniorRiemannSumsLinearArea } from '../lib/seniorRiemannSumsLinearArea';
import type { AnimationProps } from './types';

const clamp01 = (value: number) => Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));
const displayNumber = (value: number) => (Number.isInteger(value) ? String(value) : Number(value.toFixed(4)).toString());

const plotBaseY = 532;
const plotScale = 120;
const plotXScale = 120;

function plotTicks(plotX: number, side: 'left' | 'right') {
  return (
    <g aria-hidden="true">
      {[0, 1, 2].map((tick) => {
        const x = plotX + tick * plotXScale;
        const y = plotBaseY - tick * plotScale;
        return (
          <g key={`${side}-${tick}`}>
            <line x1={x} y1={plotBaseY} x2={x} y2={plotBaseY - 2 * plotScale} stroke="#34485c" strokeWidth="1" strokeDasharray="4 5" />
            <line x1={plotX} y1={y} x2={plotX + 2 * plotXScale} y2={y} stroke="#34485c" strokeWidth="1" strokeDasharray="4 5" />
            <text x={x} y="555" textAnchor="middle" className="senior-svg-small">{tick}</text>
            <text x={plotX - 16} y={y + 5} textAnchor="end" className="senior-svg-small">{tick}</text>
          </g>
        );
      })}
      <line x1={plotX} y1={plotBaseY} x2={plotX + 2 * plotXScale + 14} y2={plotBaseY} stroke="#93a9be" strokeWidth="2" />
      <line x1={plotX} y1={plotBaseY + 4} x2={plotX} y2={plotBaseY - 2 * plotScale - 12} stroke="#93a9be" strokeWidth="2" />
      <text x={plotX + 2 * plotXScale + 17} y={plotBaseY + 5} className="senior-svg-small">x</text>
      <text x={plotX - 1} y={plotBaseY - 2 * plotScale - 17} className="senior-svg-small">y</text>
    </g>
  );
}

export default function SeniorRiemannSumsLinearAreaAnimation({ params, progress }: AnimationProps) {
  const partitionCount = Math.max(1, Math.min(16, Math.round(params.partitionCount ?? 4)));
  const model = seniorRiemannSumsLinearArea(partitionCount);
  const normalizedProgress = clamp01(progress);
  const completedStepCount = Math.floor(normalizedProgress * 5 + Number.EPSILON);
  const currentStepIndex = Math.min(4, Math.floor(normalizedProgress * 5));
  const showLeftRectangles = completedStepCount >= 1 || currentStepIndex >= 1;
  const showRightRectangles = completedStepCount >= 2 || currentStepIndex >= 2;
  const segmentWidth = 2 / partitionCount;
  const stepLabels = [
    `把 [0,2] 等分为 n=${partitionCount} 段：Δx=2/n=${displayNumber(model.deltaX)}，xᵢ=2i/n`,
    `左端点和 Lₙ=2−2/n=${displayNumber(model.leftSum)}：递增函数下方的矩形近似`,
    `右端点和 Rₙ=2+2/n=${displayNumber(model.rightSum)}：递增函数上方的矩形近似`,
    `两和之差 Rₙ−Lₙ=4/n=${displayNumber(model.gap)}；n 增大时夹逼区间变窄`,
    `n→∞ 时两和都趋于 2，所以 ∫₀²x dx=2（本例曲边面积）`,
  ];
  const accessibleLabel = `y=x 在 0 到 2 上的定积分入门。当前等分数 n=${partitionCount}，每段宽度 ${displayNumber(model.deltaX)}；左端点矩形和 L_n=${displayNumber(model.leftSum)}，右端点矩形和 R_n=${displayNumber(model.rightSum)}，两和之差 ${displayNumber(model.gap)}；n 趋于无穷时两和都趋于 2，曲边区域面积为 2。讲解进度 ${completedStepCount}/5。`;

  const renderRectangles = (side: 'left' | 'right', plotX: number, visible: boolean) => {
    if (!visible) return null;
    const fill = side === 'left' ? '#65cfb4' : '#e8b14a';
    const fillOpacity = side === 'left' ? 0.68 : 0.57;
    return (
      <g data-testid={`riemann-${side}-rectangles`} data-sum-side={side}>
        {Array.from({ length: partitionCount }, (_, index) => {
          const endpointIndex = side === 'left' ? index : index + 1;
          const xValue = endpointIndex * segmentWidth;
          const height = xValue * plotScale;
          const x = plotX + index * segmentWidth * plotXScale;
          const y = plotBaseY - height;
          return (
            <rect
              key={`${side}-${index}`}
              data-testid={`riemann-${side}-rectangle`}
              data-index={index}
              data-endpoint-x={displayNumber(xValue)}
              x={x}
              y={y}
              width={segmentWidth * plotXScale}
              height={height}
              fill={fill}
              fillOpacity={fillOpacity}
              stroke={fill}
              strokeWidth="1.1"
            />
          );
        })}
      </g>
    );
  };

  return (
    <div
      className="senior-animation-stage senior-riemann-sums-stage"
      role="region"
      aria-label="定积分入门交互动画：左右端点矩形和"
      tabIndex={0}
      data-testid="senior-riemann-sums-stage"
      data-progress={normalizedProgress.toFixed(3)}
      data-completed-step-count={completedStepCount}
      data-partition-count={partitionCount}
      data-delta-x={displayNumber(model.deltaX)}
      data-left-sum={displayNumber(model.leftSum)}
      data-right-sum={displayNumber(model.rightSum)}
      data-gap={displayNumber(model.gap)}
      data-exact-area={model.exactArea}
    >
      <svg className="senior-svg senior-riemann-sums-svg" viewBox="0 0 1000 600" role="img" aria-label={accessibleLabel}>
        <text x="34" y="28" className="senior-svg-kicker">定积分入门 · y=x 在 [0,2] 上的黎曼和</text>
        <text x="34" y="50" className="senior-svg-small">两种端点取高形成下、上矩形和；n 增大时用极限确定本例面积</text>
        {stepLabels.map((label, index) => {
          const y = 62 + index * 41;
          const completed = index < completedStepCount;
          const active = index === currentStepIndex && completedStepCount < stepLabels.length;
          return (
            <g key={label} data-step={index + 1} data-completed={completed} data-active={active}>
              <rect x="34" y={y} width="932" height="34" rx="8" fill={active ? '#2a4e5a' : completed ? '#173f3c' : '#172638'} stroke={active ? '#e7b34f' : completed ? '#67cfb7' : '#53677b'} strokeWidth={active ? 2.4 : 1.1} />
              <circle cx="57" cy={y + 17} r="11" fill={completed ? '#247461' : active ? '#aa7a25' : '#34475b'} />
              <text x="57" y={y + 21} textAnchor="middle" className="senior-svg-small">{index + 1}</text>
              <text x="79" y={y + 21} className={active ? 'senior-svg-label' : 'senior-svg-small'}>{label}</text>
            </g>
          );
        })}
        <text x="250" y="281" textAnchor="middle" className="senior-svg-label">左端点矩形和（下近似）</text>
        <text x="750" y="281" textAnchor="middle" className="senior-svg-label">右端点矩形和（上近似）</text>
        <rect x="55" y="291" width="390" height="285" rx="12" fill="#111e2b" stroke="#34485c" />
        <rect x="555" y="291" width="390" height="285" rx="12" fill="#111e2b" stroke="#34485c" />
        {plotTicks(130, 'left')}
        {plotTicks(630, 'right')}
        {renderRectangles('left', 130, showLeftRectangles)}
        {renderRectangles('right', 630, showRightRectangles)}
        <line x1="130" y1={plotBaseY} x2={130 + 2 * plotXScale} y2={plotBaseY - 2 * plotScale} stroke="#f2f6fa" strokeWidth="3" />
        <line x1="630" y1={plotBaseY} x2={630 + 2 * plotXScale} y2={plotBaseY - 2 * plotScale} stroke="#f2f6fa" strokeWidth="3" />
        <text x="365" y="314" textAnchor="end" className="senior-svg-small">y=x</text>
        <text x="865" y="314" textAnchor="end" className="senior-svg-small">y=x</text>
        {showLeftRectangles && <text x="250" y="596" textAnchor="middle" className="senior-svg-small">Lₙ={displayNumber(model.leftSum)}</text>}
        {showRightRectangles && <text x="750" y="596" textAnchor="middle" className="senior-svg-small">Rₙ={displayNumber(model.rightSum)}</text>}
      </svg>
    </div>
  );
}
