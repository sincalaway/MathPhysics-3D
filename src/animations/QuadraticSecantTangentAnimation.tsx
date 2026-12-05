import {
  quadraticSecantSlope,
  quadraticTangentSlope,
  quadraticTangentY,
  quadraticValue,
} from '../lib/quadraticDerivative';
import type { AnimationProps } from './types';

const VIEWBOX = { width: 760, height: 480 };
const PLOT = { left: 58, right: 708, top: 52, bottom: 390 };
const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));
const finiteOr = (value: number, fallback: number) => Number.isFinite(value) ? value : fallback;
const progressValue = (value: number) => clamp(finiteOr(value, 0), 0, 1);
const numberText = (value: number, digits = 3) => {
  const safe = finiteOr(value, 0);
  return safe.toFixed(digits).replace(/\.?(0+)$/, '');
};
const signed = (value: number) => value < 0 ? `−${numberText(Math.abs(value))}` : numberText(value);
const coordinate = (x: number, y: number) => `(${signed(x)}, ${signed(y)})`;

function linePath(points: Array<{ x: number; y: number }>): string {
  return points.map((point, index) => `${index === 0 ? 'M' : 'L'} ${point.x.toFixed(2)} ${point.y.toFixed(2)}`).join(' ');
}

export default function QuadraticSecantTangentAnimation({ params, progress }: AnimationProps) {
  const a = clamp(finiteOr(params.a, 1), -4, 4);
  const inputH = clamp(finiteOr(params.h, 1), -2.4, 2.4);
  const progressAmount = progressValue(progress);
  const tangentSlope = finiteOr(quadraticTangentSlope(a), 2 * a);
  const pY = finiteOr(quadraticValue(a), a * a);
  const isExplicitLimit = inputH === 0;
  const currentH = isExplicitLimit ? 0 : inputH * (1 - progressAmount);
  const isLimit = isExplicitLimit || currentH === 0;
  const qX = a + currentH;
  const qY = finiteOr(quadraticValue(qX), qX * qX);
  const secantSlope = !isLimit ? finiteOr(quadraticSecantSlope(a, currentH), tangentSlope + currentH) : 0;
  const tangentIntercept = finiteOr(quadraticTangentY(a, 0), pY - tangentSlope * a);

  const xMin = clamp(Math.min(-4, a - 2.8, qX - 1.2), -6, 0);
  const xMax = clamp(Math.max(4, a + 2.8, qX + 1.2), 0, 6);
  const yAtMin = finiteOr(quadraticValue(xMin), xMin * xMin);
  const yAtMax = finiteOr(quadraticValue(xMax), xMax * xMax);
  const yAtProbe = finiteOr(quadraticValue(a + 1.6), (a + 1.6) * (a + 1.6));
  const yMax = clamp(Math.max(8, yAtMin, yAtMax, pY, qY, yAtProbe), 8, 38);
  const xToSvg = (x: number) => PLOT.left + ((x - xMin) / (xMax - xMin)) * (PLOT.right - PLOT.left);
  const yToSvg = (y: number) => PLOT.bottom - (y / yMax) * (PLOT.bottom - PLOT.top);
  const pointP = { x: xToSvg(a), y: yToSvg(pY) };
  const pointQ = { x: xToSvg(qX), y: yToSvg(qY) };
  const curve = linePath(Array.from({ length: 81 }, (_, index) => {
    const x = xMin + ((xMax - xMin) * index) / 80;
    return { x: xToSvg(x), y: yToSvg(finiteOr(quadraticValue(x), x * x)) };
  }));
  const tangentX1 = xMin;
  const tangentX2 = xMax;
  const tangent = linePath([
    { x: xToSvg(tangentX1), y: yToSvg(finiteOr(quadraticTangentY(a, tangentX1), tangentSlope * (tangentX1 - a) + pY)) },
    { x: xToSvg(tangentX2), y: yToSvg(finiteOr(quadraticTangentY(a, tangentX2), tangentSlope * (tangentX2 - a) + pY)) },
  ]);
  const secant = !isLimit ? linePath([
    { x: xToSvg(xMin), y: yToSvg(secantSlope * (xMin - a) + pY) },
    { x: xToSvg(xMax), y: yToSvg(secantSlope * (xMax - a) + pY) },
  ]) : '';
  const ariaLabel = isLimit
    ? `固定二次函数 y=x²，在 P=${coordinate(a, pY)} 处的切线；当前 h→0，显示极限目标，差商定义要求 h≠0；切线斜率 2a=${numberText(tangentSlope)}`
    : `固定二次函数 y=x²；P=${coordinate(a, pY)}，Q=${coordinate(qX, qY)}；当前割线斜率 2a+h=${numberText(secantSlope)}；P处切线斜率 2a=${numberText(tangentSlope)}`;

  return (
    <div className="senior-animation-stage quadratic-sec-tan-stage" role="region" aria-label="二次函数割线趋近切线动画，可横向滚动查看；聚焦后使用左右方向键" tabIndex={0}>
      <svg className="senior-svg quadratic-sec-tan-svg" viewBox={`0 0 ${VIEWBOX.width} ${VIEWBOX.height}`} role="img" aria-label={ariaLabel}>
        <defs>
          <pattern id="quadratic-sec-tan-grid" width="32" height="32" patternUnits="userSpaceOnUse"><path d="M 32 0 L 0 0 0 32" fill="none" stroke="rgba(145,166,183,.13)" strokeWidth="1" /></pattern>
        </defs>
        <rect x={PLOT.left} y={PLOT.top} width={PLOT.right - PLOT.left} height={PLOT.bottom - PLOT.top} fill="url(#quadratic-sec-tan-grid)" />
        <line x1={PLOT.left} y1={yToSvg(0)} x2={PLOT.right} y2={yToSvg(0)} className="senior-axis" />
        <line x1={xToSvg(0)} y1={PLOT.top} x2={xToSvg(0)} y2={PLOT.bottom} className="senior-axis" />
        <path d={curve} fill="none" stroke="#70d8c0" strokeWidth="3" data-testid="quadratic-curve" />
        <path d={tangent} fill="none" stroke="#f0c66f" strokeWidth="2.5" strokeDasharray="8 5" data-testid="tangent-line" />
        {!isLimit && <path d={secant} fill="none" stroke="#72c8ff" strokeWidth="2.5" data-testid="secant-line" />}
        {!isLimit && <line x1={pointP.x} y1={pointP.y} x2={pointQ.x} y2={pointQ.y} stroke="#72c8ff" strokeDasharray="3 4" opacity=".7" />}
        <circle cx={pointP.x} cy={pointP.y} r="6" fill="#f0c66f" stroke="#111d2c" strokeWidth="2" />
        <text x={pointP.x + 10} y={pointP.y - 10} className="senior-svg-label">P</text>
        {!isLimit && <><circle cx={pointQ.x} cy={pointQ.y} r="6" fill="#72c8ff" stroke="#111d2c" strokeWidth="2" /><text x={pointQ.x + 10} y={pointQ.y - 10} className="senior-svg-label">Q</text></>}
        <text x="72" y="32" className="senior-svg-kicker">y=x² · 割线 → 切线 · 导数</text>
        <text x={PLOT.right - 12} y={yToSvg(0) - 8} className="senior-svg-small">x</text><text x={xToSvg(0) + 8} y={PLOT.top + 12} className="senior-svg-small">y</text>
        <text x="72" y="420" className="senior-svg-small">蓝：割线（当前 h）　黄：P 处切线　绿：函数曲线</text>
      </svg>
      <div className="senior-animation-readout quadratic-sec-tan-readout">
        <span>定点 P<strong>P={coordinate(a, pY)}</strong></span>
        {isLimit ? <span>极限状态<strong>h→0（极限目标；差商定义要求 h≠0）</strong></span> : <span>动点 Q<strong>Q={coordinate(qX, qY)}；当前 h={numberText(currentH)}</strong></span>}
        {!isLimit && <span>割线斜率<strong>m_sec=2a+h={numberText(secantSlope)}</strong></span>}
        <span>切线<strong>y=2a(x−a)+a²；截距 b={numberText(tangentIntercept)}</strong></span>
        <span>导数<strong>f′(a)=2a={numberText(tangentSlope)}</strong></span>
      </div>
      <p className="senior-animation-note">{isLimit ? '已到达极限目标：只保留切线，不绘制 h=0 的差商或独立 Q 点。' : `进度 ${numberText(progressAmount * 100, 1)}%；有效 h 从 ${numberText(inputH)} 趋近 0，差商始终使用 h≠0。`}</p>
    </div>
  );
}
