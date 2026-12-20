import { computeJuniorNumberLineSubtraction } from '../lib/juniorNumberLineSubtraction';
import type { AnimationProps } from './types';

const VIEW_WIDTH = 760;
const AXIS_Y = 190;
const AXIS_LEFT = 48;
const AXIS_RIGHT = 712;
const FIRST_ARROW_ID = 'junior-number-line-subtraction-first-arrow';
const SECOND_ARROW_ID = 'junior-number-line-subtraction-second-arrow';

function clampProgress(value: number): number {
  return Number.isFinite(value) ? Math.max(0, Math.min(1, value)) : 0;
}

function finiteParameter(value: number | undefined, fallback: number): number {
  return Number.isFinite(value) ? value as number : fallback;
}

function formatNumber(value: number): string {
  const stable = Math.abs(value) < 0.000001 ? 0 : value;
  if (Number.isInteger(stable)) return String(stable);
  return stable.toFixed(2).replace(/0+$/, '').replace(/\.$/, '');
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
  for (let index = 0, value = first; value <= maximum + step * 0.000001 && index < 100; index += 1, value = first + (index + 1) * step) {
    values.push(Number(value.toPrecision(12)));
  }
  return values;
}

function signed(value: number): string {
  return value > 0 ? `+${formatNumber(value)}` : formatNumber(value);
}

export default function JuniorNumberLineSubtractionAnimation({ params, progress }: AnimationProps) {
  const a = finiteParameter(params.a, -2);
  const b = finiteParameter(params.b, 3);
  const normalizedProgress = clampProgress(progress);
  const state = computeJuniorNumberLineSubtraction(a, b, normalizedProgress);
  const minimum = Math.floor(Math.min(0, state.a, state.result) - 1);
  const maximum = Math.ceil(Math.max(0, state.a, state.result) + 1);
  const step = tickStep(minimum, maximum);
  const span = Math.max(2, maximum - minimum);
  const xFor = (value: number) => AXIS_LEFT + ((value - minimum) / span) * (AXIS_RIGHT - AXIS_LEFT);
  const firstStartX = xFor(0);
  const firstEndX = xFor(state.a);
  const resultX = xFor(state.result);
  const currentX = xFor(state.current);
  const directionLabel = state.direction === 'positive' ? '向右' : state.direction === 'negative' ? '向左' : '不移动';
  const phaseLabel = state.progress === 0
    ? '第一段完成：当前点到达 a；减法位移段尚未开始'
    : state.progress < 1 && Math.abs(state.b) < 0.000001
      ? '减数为零：第二段无需移动，当前点就是最终差'
      : state.progress < 1
        ? `第二段进行中：减去 b 等价于沿 ${directionLabel} 加上相反数 −b`
        : '两段完成：当前点到达最终差';
  const accessibleLabel = `有理数减法数轴：先从 0 走到被减数 a=${formatNumber(state.a)}，再把减数 b=${signed(state.b)} 变为相反数 ${formatNumber(-state.b)}，最终到 a−b=${formatNumber(state.result)}；当前点 ${formatNumber(state.current)}，最终差点 ${formatNumber(state.result)}；方向${directionLabel}；${phaseLabel}；进度 ${Math.round(state.progress * 100)}%，此进度只控制第二段路径，不表示真实时间。`;
  const tickValues = buildTickValues(minimum, maximum, step);
  const hasFirstStep = Math.abs(state.a) > 0.000001;
  const hasSecondStep = Math.abs(state.b) > 0.000001;

  return (
    <div className="primary-animation-stage junior-number-line-subtraction-stage" data-testid="junior-number-line-subtraction-stage">
      <svg className="primary-svg junior-number-line-subtraction-svg" viewBox={`0 0 ${VIEW_WIDTH} 330`} role="img" aria-label={accessibleLabel}>
        <title>{accessibleLabel}</title>
        <defs>
          <marker id={FIRST_ARROW_ID} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#a299ff" />
          </marker>
          <marker id={SECOND_ARROW_ID} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#70d8c0" />
          </marker>
        </defs>
        <text x="28" y="28" className="primary-svg-kicker">数轴上的有理数减法</text>
        <text x="28" y="53" className="primary-svg-small">减去 b 等于加上 −b；进度只控制第二段路径，不是真实时间</text>
        <line x1={AXIS_LEFT} y1={AXIS_Y} x2={AXIS_RIGHT} y2={AXIS_Y} className="senior-axis" />
        <path d={`M ${AXIS_LEFT - 8} ${AXIS_Y} L ${AXIS_LEFT} ${AXIS_Y - 5} L ${AXIS_LEFT} ${AXIS_Y + 5} Z`} fill="currentColor" />
        <path d={`M ${AXIS_RIGHT + 8} ${AXIS_Y} L ${AXIS_RIGHT} ${AXIS_Y - 5} L ${AXIS_RIGHT} ${AXIS_Y + 5} Z`} fill="currentColor" />
        {tickValues.map((value) => {
          const x = xFor(value);
          const isInteger = Number.isInteger(value);
          return (
            <g key={value} data-testid="number-line-tick">
              <line x1={x} y1={AXIS_Y - (isInteger ? 10 : 6)} x2={x} y2={AXIS_Y + (isInteger ? 10 : 6)} stroke={isInteger ? '#d8e9f3' : '#8299aa'} strokeWidth={isInteger ? 1.5 : 1} />
              <text x={x} y={AXIS_Y + 29} textAnchor="middle" className={isInteger ? 'primary-svg-small' : 'primary-svg-caption'}>{formatNumber(value)}</text>
            </g>
          );
        })}
        {hasFirstStep && <line data-testid="first-step-path" x1={firstStartX} y1={AXIS_Y - 31} x2={firstEndX} y2={AXIS_Y - 31} stroke="#a299ff" strokeWidth="5" strokeLinecap="round" markerEnd={`url(#${FIRST_ARROW_ID})`} opacity="0.9" />}
        <text x={(firstStartX + firstEndX) / 2} y={AXIS_Y - 47} textAnchor="middle" className="primary-svg-small">0 → a={formatNumber(state.a)}</text>
        {hasSecondStep && <line data-testid="second-step-path" x1={firstEndX} y1={AXIS_Y + 38} x2={resultX} y2={AXIS_Y + 38} stroke="#70d8c0" strokeWidth="5" strokeLinecap="round" markerEnd={`url(#${SECOND_ARROW_ID})`} opacity="0.9" />}
        <text x={(firstEndX + resultX) / 2} y={AXIS_Y + 68} textAnchor="middle" className="primary-svg-small">a − ({formatNumber(state.b)}) → a−b={formatNumber(state.result)}</text>
        <circle cx={firstStartX} cy={AXIS_Y} r="5" fill="#f0c66f" />
        <circle data-testid="final-point" cx={resultX} cy={AXIS_Y} r="8" fill="#edc879" stroke="#101b2a" strokeWidth="2" />
        <circle data-testid="current-point" cx={currentX} cy={AXIS_Y} r="7" fill="#70d8c0" stroke="#101b2a" strokeWidth="2" />
        <text x={currentX} y={AXIS_Y - 17} textAnchor="middle" className="primary-svg-label">当前 {formatNumber(state.current)}</text>
        <text x={resultX} y={AXIS_Y + 101} textAnchor="middle" className="primary-svg-label">最终差 {formatNumber(state.result)}</text>
        <text x="380" y="311" textAnchor="middle" className="primary-svg-caption">金色点：最终差　绿色点：当前点　紫色段：先到 a　绿色段：再加 −b</text>
      </svg>
      <div className="primary-animation-readout" data-testid="junior-number-line-subtraction-readout">
        <span>第一步<strong>0 → {formatNumber(state.a)}</strong></span>
        <span>第二步<strong>{formatNumber(state.a)} − ({formatNumber(state.b)}) → {formatNumber(state.result)}</strong></span>
        <span>当前点<strong>{formatNumber(state.current)} · {directionLabel}</strong></span>
        <span>最终结果<strong>{formatNumber(state.a)} − ({formatNumber(state.b)}) = {formatNumber(state.result)}</strong></span>
      </div>
      <p className="primary-animation-note" data-testid="junior-number-line-subtraction-status">{phaseLabel}。a={formatNumber(state.a)}，b={signed(state.b)}，相反数 −b={formatNumber(-state.b)}；方向为{directionLabel}。进度 {Math.round(state.progress * 100)}% 只控制第二段路径的位置，不表示真实时间。</p>
    </div>
  );
}
