import { squarePyramidCircumsphere } from '../lib/squarePyramidCircumsphere';
import type { AnimationProps } from './types';

type Point = { x: number; y: number };
const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));
const fmt = (value: number) => value.toFixed(2);

export default function SeniorSquarePyramidCircumsphereAnimation({ params, progress }: AnimationProps) {
  const side = clamp(Number.isFinite(params.side) ? params.side : 6, 2, 10);
  const height = clamp(Number.isFinite(params.height) ? params.height : 4, 1, 10);
  const p = clamp(Number.isFinite(progress) ? progress : 0, 0, 1);
  const model = squarePyramidCircumsphere(side, height, p);
  const showDiagonal = p >= 0.2;
  const showPyramid = p >= 0.4;
  const showCircumcircle = p >= 0.6;
  const showRadius = p >= 0.8;
  const centerLocation = model.centerBelowBase ? '在底面下方' : model.centerOnBase ? '在底面上' : '在底面上方';
  const minZ = Math.min(-model.radius, model.sphereBottom, 0);
  const maxZ = Math.max(model.sphereTop, height, 0);
  const halfWidth = Math.max(model.radius, model.diagonalHalf) * 1.12;
  const scale = Math.min(260 / halfWidth, 300 / (maxZ - minZ));
  const project = (x: number, z: number): Point => ({ x: 340 + x * scale, y: 236 - (z - (minZ + maxZ) / 2) * scale });
  const leftBase = project(-model.diagonalHalf, 0);
  const rightBase = project(model.diagonalHalf, 0);
  const apex = project(0, height);
  const center = project(0, model.centerZ);
  const circleRadius = model.radius * scale;
  const aria = `正四棱锥外接球的真实比例轴截面；截面平面通过锥顶和底面一条对角线，底面两个角截距为 ±a/√2；a=${fmt(side)}厘米，垂直高h=${fmt(height)}厘米，球心z=${fmt(model.centerZ)}厘米，外接球半径R=${fmt(model.radius)}厘米；球心${centerLocation}；进度${Math.round(p * 100)}%逐步展示构造，不表示真实运动或体积。`;
  return <div className="senior-animation-stage square-pyramid-circumsphere-stage" role="region" aria-label="正四棱锥外接球真实比例轴截面动画" tabIndex={0}>
    <svg className="senior-svg" viewBox="0 0 680 430" role="img" aria-label={aria}>
      <text x="34" y="28" className="senior-svg-kicker">正四棱锥外接球 · z=(h²−a²/2)/(2h) · R=(a²+2h²)/(4h)</text>
      <text x="34" y="52" className="senior-svg-small">真实比例轴截面：平面通过锥顶与底面对角线；底面两角截距 ±a/√2（不是边中点）</text>
      <line x1={project(-halfWidth / 1.12, 0).x} y1={project(-halfWidth / 1.12, 0).y} x2={project(halfWidth / 1.12, 0).x} y2={project(halfWidth / 1.12, 0).y} stroke="#9aa4b2" strokeDasharray="5 5" />
      <text x="44" y={project(0, 0).y - 8} className="senior-svg-small">底面 z=0</text>
      <line data-testid="circumsphere-diagonal" x1={leftBase.x} y1={leftBase.y} x2={rightBase.x} y2={rightBase.y} stroke="#70d8c0" strokeWidth="3" visibility={showDiagonal ? 'visible' : 'hidden'} />
      <circle data-testid="circumsphere-circle" cx={center.x} cy={center.y} r={circleRadius} fill="rgba(112,216,192,.12)" stroke="#70d8c0" strokeWidth="3" visibility={showCircumcircle ? 'visible' : 'hidden'} />
      <polygon data-testid="circumsphere-section-triangle" points={`${leftBase.x},${leftBase.y} ${apex.x},${apex.y} ${rightBase.x},${rightBase.y}`} fill="rgba(240,198,111,.17)" stroke="#f0c66f" strokeWidth="2" visibility={showPyramid ? 'visible' : 'hidden'} />
      <line data-testid="circumsphere-left-diagonal-half" x1={leftBase.x} y1={leftBase.y} x2={center.x} y2={center.y} stroke="#f0c66f" strokeWidth="2" strokeDasharray="6 4" visibility={showRadius ? 'visible' : 'hidden'} />
      <line data-testid="circumsphere-right-diagonal-half" x1={center.x} y1={center.y} x2={rightBase.x} y2={rightBase.y} stroke="#f0c66f" strokeWidth="2" strokeDasharray="6 4" visibility={showRadius ? 'visible' : 'hidden'} />
      <line data-testid="circumsphere-height-line" x1={apex.x} y1={apex.y} x2={project(0, 0).x} y2={project(0, 0).y} stroke="#e5e7eb" strokeWidth="2" strokeDasharray="6 4" visibility={showPyramid ? 'visible' : 'hidden'} />
      <line data-testid="circumsphere-radius-line" x1={center.x} y1={center.y} x2={project(model.radius, model.centerZ).x} y2={project(model.radius, model.centerZ).y} stroke="#f0c66f" strokeWidth="2" visibility={showRadius ? 'visible' : 'hidden'} />
      <circle data-testid="circumsphere-center-point" cx={center.x} cy={center.y} r="4" fill="#f0c66f" visibility={showCircumcircle ? 'visible' : 'hidden'} />
      <circle cx={apex.x} cy={apex.y} r="4" fill="#e5e7eb" visibility={showPyramid ? 'visible' : 'hidden'} />
      <circle cx={leftBase.x} cy={leftBase.y} r="4" fill="#70d8c0" visibility={showDiagonal ? 'visible' : 'hidden'} /><circle cx={rightBase.x} cy={rightBase.y} r="4" fill="#70d8c0" visibility={showDiagonal ? 'visible' : 'hidden'} />
      <text x={center.x + 10} y={center.y - 10} className="senior-svg-small" visibility={showCircumcircle ? 'visible' : 'hidden'}>C z={fmt(model.centerZ)} cm</text>
      <text x={apex.x + 10} y={apex.y + 12} className="senior-svg-small" visibility={showPyramid ? 'visible' : 'hidden'}>顶点 h={fmt(height)} cm</text>
      <text x={rightBase.x - 18} y={rightBase.y + 22} className="senior-svg-small" visibility={showDiagonal ? 'visible' : 'hidden'}>+a/√2</text>
      <text x={leftBase.x - 46} y={leftBase.y + 22} className="senior-svg-small" visibility={showDiagonal ? 'visible' : 'hidden'}>−a/√2</text>
      <text x={center.x + circleRadius * .35} y={center.y - 10} className="senior-svg-small" visibility={showRadius ? 'visible' : 'hidden'}>R={fmt(model.radius)} cm</text>
      <text x="34" y="370" className="senior-svg-small">进度 p={Math.round(p * 100)}%：逐步展示底面对角线、锥体轴截面、外接圆与等距半径，不表示真实运动或体积</text>
      <text x="34" y="394" className="senior-svg-small">二维截面按真实比例绘制，但不是透视图；请勿从透视图测量三维距离</text>
    </svg>
    <div className="senior-animation-readout" data-testid="circumsphere-readout">
      <span data-testid="circumsphere-center">球心<strong>z = (h²−a²/2)/(2h) = {fmt(model.centerZ)} cm（{centerLocation}）</strong></span>
      <span data-testid="circumsphere-radius">半径<strong>R = (a²+2h²)/(4h) = {fmt(model.radius)} cm</strong></span>
      <span>对角线截距<strong>±a/√2 = ±{fmt(model.diagonalHalf)} cm</strong></span>
      <span>讲解进度<strong>{Math.round(p * 100)}%</strong></span>
    </div>
    <p className="senior-animation-note">只讨论 a&gt;0、h&gt;0 的正四棱锥外接球，不加入内切球。球通过锥顶和底面四角；轴截面用底面对角线而非边中点。二维截面不以透视图测量真实距离，进度仅是逐步讲解，不是实际运动或体积变化。</p>
  </div>;
}
