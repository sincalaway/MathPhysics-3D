import type { AnimationProps } from './types';
import { unitCircleCoordinates } from '../lib/seniorMath';

const WIDTH = 720;
const HEIGHT = 340;
const CX = 170;
const CY = 165;
const RADIUS = 105;
const GRAPH_LEFT = 365;
const GRAPH_WIDTH = 305;
const GRAPH_BASELINE = 165;
const GRAPH_AMPLITUDE = 82;

function formatValue(value: number): string {
  const stable = Math.abs(value) < 0.0005 ? 0 : value;
  return stable.toFixed(3);
}

function graphPoint(angleDegrees: number): string {
  const { y } = unitCircleCoordinates(angleDegrees);
  const x = GRAPH_LEFT + GRAPH_WIDTH * angleDegrees / 360;
  const graphY = GRAPH_BASELINE - GRAPH_AMPLITUDE * y;
  return `${x},${graphY}`;
}

function tracePoints(endAngle: number): string {
  if (endAngle <= 0) return graphPoint(0);
  const sampleCount = Math.max(1, Math.ceil(endAngle / 5));
  return Array.from({ length: sampleCount + 1 }, (_, index) => graphPoint(endAngle * index / sampleCount)).join(' ');
}

export default function UnitCircleTrigAnimation({ params, progress }: AnimationProps) {
  const targetAngle = Math.max(0, Math.min(360, params.angle ?? 60));
  const currentAngle = targetAngle * Math.max(0, Math.min(1, progress));
  const { x, y } = unitCircleCoordinates(currentAngle);
  const radians = currentAngle * Math.PI / 180;
  const pointX = CX + RADIUS * x;
  const pointY = CY - RADIUS * y;
  const fullSine = Array.from({ length: 73 }, (_, index) => graphPoint(index * 5)).join(' ');
  const arcEndX = CX + 25 * Math.cos(radians);
  const arcEndY = CY - 25 * Math.sin(radians);
  const arcPath = currentAngle > 0
    ? `M ${CX + 25} ${CY} A 25 25 0 ${currentAngle > 180 ? 1 : 0} 0 ${arcEndX} ${arcEndY}`
    : undefined;

  return (
    <div className="senior-animation-stage" role="region" aria-label="单位圆与正弦曲线图，可横向滚动查看；聚焦后使用左右方向键" tabIndex={0}>
      <svg className="senior-svg" viewBox={`0 0 ${WIDTH} ${HEIGHT}`} role="img" aria-label={`单位圆角度 ${currentAngle.toFixed(1)} 度，余弦 ${formatValue(x)}，正弦 ${formatValue(y)}`}>
        <text x="30" y="28" className="senior-svg-kicker">单位圆 · P=(cos θ, sin θ)</text>
        <circle cx={CX} cy={CY} r={RADIUS} className="unit-circle-outline" />
        <line x1={CX - RADIUS - 22} y1={CY} x2={CX + RADIUS + 22} y2={CY} className="senior-axis" />
        <line x1={CX} y1={CY - RADIUS - 22} x2={CX} y2={CY + RADIUS + 22} className="senior-axis" />
        <text x={CX + RADIUS + 20} y={CY + 17} className="senior-svg-small">x</text>
        <text x={CX + 7} y={CY - RADIUS - 15} className="senior-svg-small">y</text>
        {arcPath && <path d={arcPath} className="unit-circle-angle" />}
        <line x1={CX} y1={CY} x2={pointX} y2={pointY} className="unit-circle-radius" />
        <line x1={pointX} y1={pointY} x2={pointX} y2={CY} className="unit-circle-projection" />
        <line x1={pointX} y1={pointY} x2={CX} y2={pointY} className="unit-circle-projection unit-circle-projection--horizontal" />
        <circle cx={pointX} cy={pointY} r="6" className="unit-circle-point" />
        <circle cx={pointX} cy={CY} r="3.5" className="unit-circle-projection-point" />
        <circle cx={CX} cy={pointY} r="3.5" className="unit-circle-projection-point" />
        <text x={pointX + 9} y={pointY - 9} className="senior-svg-label">P</text>
        <text x="30" y="315" className="senior-svg-caption">横坐标 = cos θ · 纵坐标 = sin θ</text>

        <text x={GRAPH_LEFT} y="28" className="senior-svg-kicker">纵坐标随角度变化 · y = sin θ</text>
        <line x1={GRAPH_LEFT} y1={GRAPH_BASELINE} x2={GRAPH_LEFT + GRAPH_WIDTH} y2={GRAPH_BASELINE} className="senior-axis" />
        <line x1={GRAPH_LEFT} y1={GRAPH_BASELINE - GRAPH_AMPLITUDE} x2={GRAPH_LEFT + GRAPH_WIDTH} y2={GRAPH_BASELINE - GRAPH_AMPLITUDE} className="senior-guide" />
        <line x1={GRAPH_LEFT} y1={GRAPH_BASELINE + GRAPH_AMPLITUDE} x2={GRAPH_LEFT + GRAPH_WIDTH} y2={GRAPH_BASELINE + GRAPH_AMPLITUDE} className="senior-guide" />
        <polyline points={fullSine} fill="none" className="sine-curve-faint" />
        <polyline points={tracePoints(currentAngle)} fill="none" className="sine-curve-active" />
        <circle cx={GRAPH_LEFT + GRAPH_WIDTH * currentAngle / 360} cy={GRAPH_BASELINE - GRAPH_AMPLITUDE * y} r="5" className="sine-curve-point" />
        {[0, 90, 180, 270, 360].map((degree) => {
          const tickX = GRAPH_LEFT + GRAPH_WIDTH * degree / 360;
          return <g key={degree}><line x1={tickX} y1={GRAPH_BASELINE - 4} x2={tickX} y2={GRAPH_BASELINE + 4} className="senior-axis" /><text x={tickX} y={GRAPH_BASELINE + GRAPH_AMPLITUDE + 20} textAnchor="middle" className="senior-svg-tick">{degree}°</text></g>;
        })}
        <text x={GRAPH_LEFT - 8} y={GRAPH_BASELINE - GRAPH_AMPLITUDE + 4} textAnchor="end" className="senior-svg-tick">1</text>
        <text x={GRAPH_LEFT - 8} y={GRAPH_BASELINE + GRAPH_AMPLITUDE + 4} textAnchor="end" className="senior-svg-tick">−1</text>
      </svg>
      <div className="senior-animation-readout" aria-live="polite">
        <span>当前角度<strong>θ = {currentAngle.toFixed(1)}°</strong></span>
        <span>横坐标<strong>cos θ = {formatValue(x)}</strong></span>
        <span>纵坐标<strong>sin θ = {formatValue(y)}</strong></span>
      </div>
      <p className="senior-animation-note">拖动进度可让圆周点沿角度移动；右侧曲线同步描出该点的纵坐标。曲线按正弦函数计算，点与投影不代表带单位的物理量。</p>
    </div>
  );
}
