import { linearValue } from '../lib/physics';
import type { AnimationProps } from './types';

const WIDTH = 720;
const HEIGHT = 420;
const PAD = 42;
const MIN = -5;
const MAX = 5;
const mapX = (value: number) => PAD + ((value - MIN) / (MAX - MIN)) * (WIDTH - PAD * 2);
const mapY = (value: number) => HEIGHT - PAD - ((value - MIN) / (MAX - MIN)) * (HEIGHT - PAD * 2);

export default function LinearFunctionAnimation({ params, progress }: AnimationProps) {
  const slope = params.slope ?? 0.8;
  const intercept = params.intercept ?? 0.5;
  const points = Array.from({ length: 81 }, (_, index) => MIN + (MAX - MIN) * index / 80)
    .map((x) => `${mapX(x)},${mapY(linearValue(slope, intercept, x))}`)
    .join(' ');
  const x = MIN + (MAX - MIN) * progress;
  const y = linearValue(slope, intercept, x);
  const visible = y >= MIN && y <= MAX;
  const isConstantCase = Math.abs(slope) < Number.EPSILON;

  return (
    <div className="graph-stage">
      <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} role="img" aria-label={`一次函数 y 等于 ${slope}x 加 ${intercept}`}>
        <defs>
          <pattern id="graph-grid" width={(WIDTH - PAD * 2) / 10} height={(HEIGHT - PAD * 2) / 10} patternUnits="userSpaceOnUse" x={PAD} y={PAD}>
            <path d={`M ${(WIDTH - PAD * 2) / 10} 0 L 0 0 0 ${(HEIGHT - PAD * 2) / 10}`} fill="none" stroke="var(--grid-line)" strokeWidth="1" />
          </pattern>
          <clipPath id="graph-plot-clip"><rect x={PAD} y={PAD} width={WIDTH - PAD * 2} height={HEIGHT - PAD * 2} /></clipPath>
          <linearGradient id="graph-line" x1="0" x2="1">
            <stop offset="0%" stopColor="#62c6ff" />
            <stop offset="100%" stopColor="#7d83ff" />
          </linearGradient>
        </defs>
        <rect x={PAD} y={PAD} width={WIDTH - PAD * 2} height={HEIGHT - PAD * 2} fill="url(#graph-grid)" />
        <line x1={mapX(MIN)} y1={mapY(0)} x2={mapX(MAX)} y2={mapY(0)} className="graph-axis" />
        <line x1={mapX(0)} y1={mapY(MAX)} x2={mapX(0)} y2={mapY(MIN)} className="graph-axis" />
        <polyline points={points} fill="none" stroke="url(#graph-line)" strokeWidth="4" strokeLinecap="round" clipPath="url(#graph-plot-clip)" />
        <text x={mapX(4.7)} y={mapY(-0.35)} className="graph-label">x</text>
        <text x={mapX(0.2)} y={mapY(4.65)} className="graph-label">y</text>
        {visible && <>
          <line x1={mapX(x)} y1={mapY(y)} x2={mapX(x)} y2={mapY(0)} className="graph-guide" clipPath="url(#graph-plot-clip)" />
          <line x1={mapX(x)} y1={mapY(y)} x2={mapX(0)} y2={mapY(y)} className="graph-guide graph-guide--horizontal" clipPath="url(#graph-plot-clip)" />
          <circle cx={mapX(x)} cy={mapY(y)} r="8" className="graph-point" />
        </>}
      </svg>
      <div className="graph-readout" aria-live="polite">
        <span>当前点</span>
        <strong>x = {x.toFixed(1)}, y = {y.toFixed(2)}</strong>
            <small>{isConstantCase ? 'k = 0 时图像退化为常值函数；此情形不属于本条采用的非零斜率一次函数定义' : visible ? '沿直线移动的点与参数同步更新' : '当前函数值超出图窗范围，直线仍按范围裁切展示'}</small>
      </div>
    </div>
  );
}
