import {
  computeJuniorLinearInequality,
  getJuniorLinearInequalityStep,
  JUNIOR_LINEAR_INEQUALITY_RELATIONS,
  type JuniorLinearInequalityRelation,
} from '../lib/juniorLinearInequality';
import type { AnimationProps } from './types';

const VIEW_WIDTH = 760;
const AXIS_LEFT = 48;
const AXIS_RIGHT = 712;
const AXIS_Y = 238;

function clampProgress(value: number): number {
  return Number.isFinite(value) ? Math.max(0, Math.min(1, value)) : 0;
}

function boundedInteger(value: number | undefined, fallback: number, minimum: number, maximum: number): number {
  if (!Number.isSafeInteger(value) || (value as number) < minimum || (value as number) > maximum) return fallback;
  return value as number;
}

function coefficientValue(value: number | undefined): number {
  const candidate = boundedInteger(value, -2, -3, 3);
  return candidate === 0 ? -2 : candidate;
}

function formatInteger(value: number): string {
  return value < 0 ? `−${Math.abs(value)}` : String(value);
}

function tickStep(minimum: number, maximum: number): number {
  const span = maximum - minimum;
  if (!Number.isFinite(span) || span <= 0) return 1;
  const roughStep = span / 12;
  const magnitude = 10 ** Math.floor(Math.log10(roughStep));
  const normalized = roughStep / magnitude;
  const niceFactor = normalized <= 1 ? 1 : normalized <= 2 ? 2 : normalized <= 5 ? 5 : 10;
  return niceFactor * magnitude;
}

function buildTickValues(minimum: number, maximum: number, step: number): number[] {
  const first = Math.ceil((minimum - step * 0.000001) / step) * step;
  const values: number[] = [];
  for (let index = 0, value = first; value <= maximum + step * 0.000001 && index < 40; index += 1, value = first + (index + 1) * step) {
    values.push(Number(value.toPrecision(12)));
  }
  return values;
}

function relationFromIndex(value: number | undefined): JuniorLinearInequalityRelation {
  const index = boundedInteger(value, 0, 0, JUNIOR_LINEAR_INEQUALITY_RELATIONS.length - 1);
  return JUNIOR_LINEAR_INEQUALITY_RELATIONS[index];
}

export default function JuniorLinearInequalityAnimation({ params, progress }: AnimationProps) {
  const a = coefficientValue(params.a);
  const b = boundedInteger(params.b, 2, -6, 6);
  const c = boundedInteger(params.c, 6, -6, 6);
  const relation = relationFromIndex(params.relation);
  const normalizedProgress = clampProgress(progress);
  const state = computeJuniorLinearInequality(a, b, c, relation);
  const step = getJuniorLinearInequalityStep(normalizedProgress);
  const solutionVisible = step.index === 3;
  const minimum = Math.min(-6, Math.floor(state.boundary) - 2);
  const maximum = Math.max(6, Math.ceil(state.boundary) + 2);
  const tickSpacing = tickStep(minimum, maximum);
  const domainSpan = maximum - minimum;
  const xFor = (value: number) => AXIS_LEFT + ((value - minimum) / domainSpan) * (AXIS_RIGHT - AXIS_LEFT);
  const endpointX = xFor(state.boundary);
  const tickValues = buildTickValues(minimum, maximum, tickSpacing);
  const equation = step.index === 0
    ? state.originalExpression
    : step.index === 1
      ? state.afterSubtractExpression
      : state.solutionExpression;
  const explanation = step.index === 0
    ? '先识别 x 的系数 a 与两侧关系；a 必须非零。'
    : step.index === 1
      ? `两边同减 b=${formatInteger(b)}，关系符保持不变，得到 ${state.afterSubtractExpression}。`
      : step.index === 2
        ? state.reversed
          ? `两边同除以 ${formatInteger(a)}；除数为负，不等号反向：${relation} → ${state.finalRelation}。`
          : `两边同除以 ${formatInteger(a)}；除数为正，不等号保持：${relation} → ${state.finalRelation}。`
        : `解集为 ${state.solutionExpression}；数轴用${state.endpoint === 'open' ? '空心' : '实心'}端点表示边界，射线向${state.direction === 'left' ? '左' : '右'}。`;
  const directionText = state.direction === 'left' ? '向左' : '向右';
  const endpointText = state.endpoint === 'open' ? '空心端点，不包含边界值' : '实心端点，包含边界值';
  const accessibleLabel = `数字系数一元一次不等式讲解：第 ${step.index + 1} 步，共 4 步，${step.title}。原式 ${state.originalExpression}；当前展示 ${equation}。${explanation}${solutionVisible ? ` 最终解集 ${state.solutionExpression}，数轴射线${directionText}，${endpointText}，端点 ${state.boundaryLabel}。` : ' 数轴解集射线将在最后一步显示。'} 负数乘除时不等号反向；严格关系用空心端点，含等号用实心端点。讲解进度 ${Math.round(normalizedProgress * 100)}%，只切换步骤，不表示真实时间。`;

  return (
    <div
      className="junior-animation-stage junior-linear-inequality-stage"
      data-testid="junior-linear-inequality-stage"
      role="region"
      aria-label="一元一次不等式数轴解集演示区，可横向滚动查看"
      tabIndex={0}
    >
      <svg className="junior-svg junior-linear-inequality-svg" viewBox={`0 0 ${VIEW_WIDTH} 330`} role="img" aria-label={accessibleLabel}>
        <title>{accessibleLabel}</title>
        <text x="28" y="28" className="junior-svg-kicker">一元一次不等式与数轴解集</text>
        <text x="28" y="51" className="junior-svg-small">负数乘除时关系符反向；严格不等式用空心端点，含等号用实心端点</text>
        <rect x="28" y="68" width="704" height="105" rx="10" fill="rgba(255,255,255,.025)" stroke="rgba(190,213,239,.12)" />
        <text x="48" y="93" className="junior-svg-step">第 {step.index + 1} 步 · {step.title}</text>
        <text x="48" y="124" className="junior-svg-equation" data-testid="junior-linear-inequality-equation">{equation}</text>
        <text x="48" y="151" className="junior-svg-small">{explanation}</text>
        <line x1={AXIS_LEFT} y1={AXIS_Y} x2={AXIS_RIGHT} y2={AXIS_Y} className="senior-axis" />
        <path d={`M ${AXIS_LEFT - 8} ${AXIS_Y} L ${AXIS_LEFT} ${AXIS_Y - 5} L ${AXIS_LEFT} ${AXIS_Y + 5} Z`} fill="#98acbd" />
        <path d={`M ${AXIS_RIGHT + 8} ${AXIS_Y} L ${AXIS_RIGHT} ${AXIS_Y - 5} L ${AXIS_RIGHT} ${AXIS_Y + 5} Z`} fill="#98acbd" />
        {tickValues.map((value) => {
          const x = xFor(value);
          return (
            <g key={value} data-testid="junior-linear-inequality-tick">
              <line x1={x} y1={AXIS_Y - 8} x2={x} y2={AXIS_Y + 8} stroke="#d8e9f3" strokeWidth="1.3" />
              <text x={x} y={AXIS_Y + 28} textAnchor="middle" className="junior-svg-caption">{formatInteger(value)}</text>
            </g>
          );
        })}
        {solutionVisible && (
          <>
            <line
              data-testid="junior-linear-inequality-ray"
              data-direction={state.direction}
              x1={state.direction === 'left' ? AXIS_LEFT + 7 : endpointX}
              y1={AXIS_Y}
              x2={state.direction === 'left' ? endpointX : AXIS_RIGHT - 7}
              y2={AXIS_Y}
              stroke="#70d8c0"
              strokeWidth="6"
              strokeLinecap="round"
            />
            <path
              data-testid="junior-linear-inequality-ray-arrow"
              d={state.direction === 'left'
                ? `M ${AXIS_LEFT - 2} ${AXIS_Y} L ${AXIS_LEFT + 11} ${AXIS_Y - 8} L ${AXIS_LEFT + 11} ${AXIS_Y + 8} Z`
                : `M ${AXIS_RIGHT + 2} ${AXIS_Y} L ${AXIS_RIGHT - 11} ${AXIS_Y - 8} L ${AXIS_RIGHT - 11} ${AXIS_Y + 8} Z`}
              fill="#70d8c0"
            />
            <circle
              data-testid="junior-linear-inequality-endpoint"
              data-endpoint-type={state.endpoint}
              cx={endpointX}
              cy={AXIS_Y}
              r="9"
              fill={state.endpoint === 'open' ? '#111d2c' : '#70d8c0'}
              stroke="#70d8c0"
              strokeWidth="3"
            />
            <text x={endpointX} y={AXIS_Y - 16} textAnchor="middle" className="junior-svg-step">{state.boundaryLabel}</text>
            <text x="380" y="313" textAnchor="middle" className="junior-svg-caption">{state.solutionExpression} · {endpointText} · 解集射线{directionText}</text>
          </>
        )}
        {!solutionVisible && <text x="380" y="303" textAnchor="middle" className="junior-svg-caption">当前显示代数变形；完成前不会绘制解集射线</text>}
      </svg>
      <div className="junior-animation-readout" data-testid="junior-linear-inequality-readout">
        <span>原不等式<strong>{state.originalExpression}</strong></span>
        <span>两边同减 b<strong>{state.afterSubtractExpression}</strong></span>
        <span>解集<strong>{solutionVisible ? state.solutionExpression : '最后一步显示'}</strong></span>
      </div>
      <p className="junior-animation-note" data-testid="junior-linear-inequality-status">{explanation} {solutionVisible && `端点 ${endpointText}；解集方向 ${directionText}。`}讲解进度 {Math.round(normalizedProgress * 100)}% 只切换四个步骤，不代表真实时间。</p>
    </div>
  );
}
