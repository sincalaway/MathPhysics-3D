import { squarePyramidInsphere } from '../lib/squarePyramidInsphere';
import type { AnimationProps } from './types';

type Point = { x: number; y: number };
const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));
const fmt = (value: number) => value.toFixed(2);

export default function SeniorSquarePyramidInsphereAnimation({ params, progress }: AnimationProps) {
  const side = clamp(Number.isFinite(params.side) ? params.side : 6, 2, 10);
  const height = clamp(Number.isFinite(params.height) ? params.height : 4, 1, 10);
  const p = clamp(Number.isFinite(progress) ? progress : 0, 0, 1);
  const model = squarePyramidInsphere(side, height, p);
  const showIntercept = p >= 0.15;
  const showPyramid = p >= 0.3;
  const showSlant = p >= 0.45;
  const showSphere = p >= 0.6;
  const showTangencies = p >= 0.8;
  const minZ = 0;
  const maxZ = height;
  const halfWidth = Math.max(side / 2, model.radius) * 1.25;
  const scale = Math.min(270 / halfWidth, 285 / Math.max(maxZ - minZ, 1));
  const project = (x: number, z: number): Point => ({ x: 340 + x * scale, y: 232 - (z - (minZ + maxZ) / 2) * scale });
  const leftBase = project(-side / 2, 0);
  const rightBase = project(side / 2, 0);
  const apex = project(0, height);
  const center = project(0, model.centerZ);
  const leftTouch = project(model.sideTangentLeft.x, model.sideTangentLeft.z);
  const rightTouch = project(model.sideTangentRight.x, model.sideTangentRight.z);
  const circleRadius = model.radius * scale;
  const aria = `正四棱锥内切球真实比例轴截面；截面平面通过锥顶和一对底边中点，底边截距为 ±a/2；a=${fmt(side)}厘米，垂直高h=${fmt(height)}厘米，斜高ℓ=${fmt(model.slantHeight)}厘米，内切球半径r=${fmt(model.radius)}厘米，球心高度${fmt(model.centerZ)}厘米；进度${Math.round(p * 100)}%分阶段展示构造。`;
  return <div className="senior-animation-stage square-pyramid-insphere-stage" role="region" aria-label="正四棱锥内切球真实比例轴截面动画" tabIndex={0}>
    <svg className="senior-svg" viewBox="0 0 680 430" role="img" aria-label={aria}>
      <text x="34" y="28" className="senior-svg-kicker">正四棱锥内切球 · ℓ=√(h²+(a/2)²) · r=ah/(a+2ℓ)</text>
      <text x="34" y="52" className="senior-svg-small">边中点轴截面：底边截距 ±a/2；不同于外接球的底面对角线截面 ±a/√2</text>
      <line x1={project(-halfWidth / 1.25, 0).x} y1={project(0, 0).y} x2={project(halfWidth / 1.25, 0).x} y2={project(0, 0).y} stroke="#9aa4b2" strokeDasharray="5 5" />
      <polygon data-testid="insphere-section-triangle" points={`${leftBase.x},${leftBase.y} ${apex.x},${apex.y} ${rightBase.x},${rightBase.y}`} fill="rgba(240,198,111,.17)" stroke="#f0c66f" strokeWidth="2" visibility={showPyramid ? 'visible' : 'hidden'} />
      <line data-testid="insphere-intercept" x1={leftBase.x} y1={leftBase.y} x2={rightBase.x} y2={rightBase.y} stroke="#70d8c0" strokeWidth="3" visibility={showIntercept ? 'visible' : 'hidden'} />
      <line data-testid="insphere-slant-line" x1={rightBase.x} y1={rightBase.y} x2={apex.x} y2={apex.y} stroke="#e5e7eb" strokeWidth="2" strokeDasharray="6 4" visibility={showSlant ? 'visible' : 'hidden'} />
      <line data-testid="insphere-height-line" x1={apex.x} y1={apex.y} x2={project(0, 0).x} y2={project(0, 0).y} stroke="#e5e7eb" strokeWidth="2" strokeDasharray="6 4" visibility={showPyramid ? 'visible' : 'hidden'} />
      <circle data-testid="insphere-circle" cx={center.x} cy={center.y} r={circleRadius} fill="rgba(112,216,192,.16)" stroke="#70d8c0" strokeWidth="3" visibility={showSphere ? 'visible' : 'hidden'} />
      <line data-testid="insphere-radius-line" x1={center.x} y1={center.y} x2={project(0, 0).x} y2={project(0, 0).y} stroke="#f0c66f" strokeWidth="2" visibility={showSphere ? 'visible' : 'hidden'} />
      <line data-testid="insphere-left-normal" x1={center.x} y1={center.y} x2={leftTouch.x} y2={leftTouch.y} stroke="#f0c66f" strokeDasharray="4 3" visibility={showTangencies ? 'visible' : 'hidden'} />
      <line data-testid="insphere-right-normal" x1={center.x} y1={center.y} x2={rightTouch.x} y2={rightTouch.y} stroke="#f0c66f" strokeDasharray="4 3" visibility={showTangencies ? 'visible' : 'hidden'} />
      <circle data-testid="insphere-left-tangent" cx={leftTouch.x} cy={leftTouch.y} r="4" fill="#f0c66f" visibility={showTangencies ? 'visible' : 'hidden'} /><circle data-testid="insphere-right-tangent" cx={rightTouch.x} cy={rightTouch.y} r="4" fill="#f0c66f" visibility={showTangencies ? 'visible' : 'hidden'} />
      <text x={leftBase.x - 42} y={leftBase.y + 22} className="senior-svg-small" visibility={showIntercept ? 'visible' : 'hidden'}>−a/2</text><text x={rightBase.x - 12} y={rightBase.y + 22} className="senior-svg-small" visibility={showIntercept ? 'visible' : 'hidden'}>+a/2</text>
      <text x={center.x + 10} y={center.y - 10} className="senior-svg-small" visibility={showSphere ? 'visible' : 'hidden'}>C z=r={fmt(model.radius)} cm</text><text x="34" y="370" className="senior-svg-small">进度 p={Math.round(p * 100)}%：依次显隐截距、三角形、斜高、内切球和切点法线</text><text x="34" y="394" className="senior-svg-small">切点在线段上；三角形内切圆与底边和两腰相切但不通过顶点，二维图按真实比例绘制</text>
    </svg>
    <div className="senior-animation-readout" data-testid="insphere-readout"><span>斜高<strong>ℓ = √(h²+(a/2)²) = {fmt(model.slantHeight)} cm</strong></span><span data-testid="insphere-radius">内切球半径<strong>r = ah/(a+2ℓ) = {fmt(model.radius)} cm</strong></span><span>球心<strong>z = r = {fmt(model.centerZ)} cm（底面上方）</strong></span><span>截面截距<strong>±a/2 = ±{fmt(side / 2)} cm（底边中点）</strong></span><span>讲解进度<strong>{Math.round(p * 100)}%</strong></span></div>
    <p className="senior-animation-note">只讨论 a&gt;0、h&gt;0 的正四棱锥内切球。通过顶点及一对底边中点作轴截面；这不是外接球所用的底面对角线截面 ±a/√2。由球心至侧面的距离 a(h−r)/(2ℓ)=r 推得公式；进度是分阶段讲解，不是实际运动或体积变化。</p>
  </div>;
}
