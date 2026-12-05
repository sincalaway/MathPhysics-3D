import { exponentialValue } from '../lib/seniorMath';
import type { AnimationProps } from './types';

const WIDTH = 720;
const HEIGHT = 420;
const PAD = 44;
const MIN_X = -2;
const MAX_X = 2;
const MIN_Y = 0;
const MAX_Y = 20;
const mapX = (value: number) => PAD + ((value - MIN_X) / (MAX_X - MIN_X)) * (WIDTH - PAD * 2);
const mapY = (value: number) => HEIGHT - PAD - ((value - MIN_Y) / (MAX_Y - MIN_Y)) * (HEIGHT - PAD * 2);
const clampProgress = (value: number) => Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));
const format = (value: number) => Number.isInteger(value) ? String(value) : value.toFixed(3).replace(/0+$/, '').replace(/\.$/, '');

export default function ExponentialFunctionAnimation({ params, progress }: AnimationProps) {
  const allowedBases = [0.25, 0.5, 0.75, 2, 3, 4];
  const requestedBase = params.base ?? 3;
  const base = allowedBases.includes(requestedBase) ? requestedBase : 3;
  const isGrowth = base > 1;
  const normalizedProgress = clampProgress(progress);
  const currentX = MIN_X + (MAX_X - MIN_X) * normalizedProgress;
  const currentY = exponentialValue(base, currentX);
  const shownY = format(currentY);
  const rounded = Number(shownY) !== currentY;
  const points = Array.from({ length: 121 }, (_, index) => MIN_X + (MAX_X - MIN_X) * index / 120)
    .map((x) => `${mapX(x)},${mapY(exponentialValue(base, x))}`)
    .join(' ');
  const directionText = isGrowth ? '递增' : '递减';
  const growthText = normalizedProgress === 0 ? '从 x = −2 开始' : normalizedProgress === 1 ? '到达本演示区间右端 x = 2' : `沿曲线向右移动，函数值${directionText}`;
  return (
    <div className="senior-animation-stage exponential-stage" role="region" aria-label="指数函数增长与衰减图，可横向滚动查看；聚焦后使用左右方向键" tabIndex={0}>
      <svg className="senior-svg" viewBox={`0 0 ${WIDTH} ${HEIGHT}`} role="img" aria-label={`指数函数 y 等于 ${base} 的 x 次方；当前 x ${format(currentX)}，函数值 ${shownY}${rounded ? '（约）' : ''}；底数 ${base} ${isGrowth ? '大于 1，图像严格递增' : '在 0 与 1 之间，图像严格递减'}`}>
        <defs>
          <pattern id="exponential-grid" width={(WIDTH - PAD * 2) / 8} height={(HEIGHT - PAD * 2) / 10} patternUnits="userSpaceOnUse" x={PAD} y={PAD}>
            <path d={`M ${(WIDTH - PAD * 2) / 8} 0 L 0 0 0 ${(HEIGHT - PAD * 2) / 10}`} fill="none" stroke="var(--grid-line)" strokeWidth="1" />
          </pattern>
          <clipPath id="exponential-plot-clip"><rect x={PAD} y={PAD} width={WIDTH - PAD * 2} height={HEIGHT - PAD * 2} /></clipPath>
          <linearGradient id="exponential-line" x1="0" x2="1"><stop offset="0%" stopColor="#62c6ff" /><stop offset="100%" stopColor="#b875ff" /></linearGradient>
        </defs>
        <rect x={PAD} y={PAD} width={WIDTH - PAD * 2} height={HEIGHT - PAD * 2} fill="url(#exponential-grid)" />
        <line x1={mapX(MIN_X)} y1={mapY(0)} x2={mapX(MAX_X)} y2={mapY(0)} className="graph-axis" />
        <line x1={mapX(0)} y1={mapY(MAX_Y)} x2={mapX(0)} y2={mapY(MIN_Y)} className="graph-axis" />
        <polyline points={points} fill="none" stroke="url(#exponential-line)" strokeWidth="4" strokeLinecap="round" clipPath="url(#exponential-plot-clip)" />
        <text x="28" y="28" className="senior-svg-kicker">指数函数 · y = aˣ · a ∈ {'{'}0.25, 0.5, 0.75, 2, 3, 4{'}'}</text>
        <text x={mapX(1.85)} y={mapY(-0.45)} className="graph-label">x</text>
        <text x={mapX(0.08)} y={mapY(19)} className="graph-label">y</text>
        {[0, 4, 8, 12, 16, 20].map((value) => <text key={value} x={mapX(-2) - 8} y={mapY(value) + 4} textAnchor="end" className="senior-svg-tick">{value}</text>)}
        {[-2, -1, 0, 1, 2].map((value) => <text key={value} x={mapX(value)} y={HEIGHT - 21} textAnchor="middle" className="senior-svg-tick">{value}</text>)}
        <line x1={mapX(currentX)} y1={mapY(currentY)} x2={mapX(currentX)} y2={mapY(0)} className="graph-guide" clipPath="url(#exponential-plot-clip)" />
        <circle cx={mapX(currentX)} cy={mapY(currentY)} r="8" className="graph-point" />
        <text x="28" y="407" className="senior-svg-caption">a&gt;1 严格递增；0&lt;a&lt;1 严格递减；y(0)=1 且 y&gt;0。图窗 x∈[−2,2] 不是定义域</text>
      </svg>
      <div className="senior-animation-readout exponential-readout" aria-live="polite">
        <span>当前点<strong>x = {format(currentX)}，y = {base}^{format(currentX)} {rounded ? '≈' : '='} {shownY}</strong></span>
        <span>底数<strong>a = {base}（{isGrowth ? 'a > 1，图像严格递增' : '0 < a < 1，图像严格递减'}）</strong></span>
        <span>演示进度<strong>{Math.round(normalizedProgress * 100)}% · {growthText}</strong></span>
      </div>
      <p className="senior-animation-note">一般定义要求 a &gt; 0 且 a ≠ 1；本动画提供六个离散合法底数，不提供 a=1。所有曲线都经过 (0,1) 且位于 y&gt;0；x∈[−2,2] 只是图窗，不是定义域。</p>
    </div>
  );
}
