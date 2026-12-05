import { squarePyramidParallelSection } from '../lib/squarePyramidParallelSection';
import type { AnimationProps } from './types';

type Point = { x: number; y: number };
const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));
const fmt = (value: number) => value.toFixed(2);
const pts = (vertices: Point[]) => vertices.map(({ x, y }) => `${x},${y}`).join(' ');

export default function SquarePyramidParallelSectionAnimation({ params, progress }: AnimationProps) {
  const side = clamp(Number.isFinite(params.side) ? params.side : 6, 1, 10);
  const height = clamp(Number.isFinite(params.height) ? params.height : 4, 1, 10);
  const p = clamp(Number.isFinite(progress) ? progress : 0, 0, 1);
  const z = height * p;
  const model = squarePyramidParallelSection(side, height, z);
  const scale = Math.min(25, 170 / Math.max(side, height));
  const project = (x: number, y: number, zz: number): Point => ({ x: 300 + scale * (x + 0.5 * y), y: 280 + scale * (0.2 * x + 0.5 * y - 0.95 * zz) });
  const base3d = [{ x: -side / 2, y: -side / 2, z: 0 }, { x: side / 2, y: -side / 2, z: 0 }, { x: side / 2, y: side / 2, z: 0 }, { x: -side / 2, y: side / 2, z: 0 }];
  const base = base3d.map((v) => project(v.x, v.y, 0));
  const apex = project(0, 0, height);
  const section = base3d.map((v) => project((v.x / side) * model.sideAtHeight, (v.y / side) * model.sideAtHeight, z));
  const edges = base.map((point, index) => <line key={index} x1={apex.x} y1={apex.y} x2={point.x} y2={point.y} stroke="#70d8c0" strokeWidth="2.5" />);
  const aria = `正四棱锥平行底面正方形截面；z 是距底面垂直高度，z=${fmt(model.z)} 厘米，0 到 h=${fmt(height)} 厘米；底面边长 a=${fmt(side)} 厘米；截面边长 s=${fmt(model.sideAtHeight)} 厘米，截面面积 A=${fmt(model.area)} 平方厘米；s=a(1−z/h)，A=a²(1−z/h)²。`;
  return <div className="senior-animation-stage square-pyramid-section-stage" role="region" aria-label="正四棱锥平行底面正方形截面动画" tabIndex={0}>
    <svg className="senior-svg" viewBox="0 0 680 430" role="img" aria-label={aria}>
      <text x="34" y="30" className="senior-svg-kicker">正四棱锥 · 平行底面正方形截面</text>
      <text x="34" y="54" className="senior-svg-small">z 从底面垂直向上测量；截面始终平行于底面，不表示斜截面</text>
      <polygon data-testid="section-pyramid-base" points={pts(base)} fill="#70d8c0" fillOpacity=".12" stroke="#70d8c0" strokeWidth="2.5" />
      {edges}
      {p < 1 ? <polygon data-testid="parallel-square-section" points={pts(section)} fill="#f0c66f" fillOpacity=".35" stroke="#f0c66f" strokeWidth="3" /> : <circle data-testid="section-apex-point" cx={apex.x} cy={apex.y} r="4" fill="#f0c66f" />}
      <line data-testid="section-height-line" x1={apex.x + 45} y1={apex.y} x2={apex.x + 45} y2={project(0, 0, 0).y} stroke="#e5e7eb" strokeWidth="2" strokeDasharray="6 4" />
      <text x={apex.x + 55} y={(apex.y + project(0, 0, 0).y) / 2} className="senior-svg-small">h={fmt(height)} cm</text>
      <text x="34" y="370" className="senior-svg-small">截面高度 z={fmt(model.z)} cm（距底面垂直高度） · 比例 1−z/h={fmt(1 - p)}</text>
      <text x="34" y="394" className="senior-svg-small">黄色正方形：s={fmt(model.sideAtHeight)} cm，A={fmt(model.area)} cm²</text>
    </svg>
    <div className="senior-animation-readout" data-testid="square-pyramid-section-readout">
      <span data-testid="section-z">垂直高度<strong>z = {fmt(model.z)} cm（0≤z≤h）</strong></span>
      <span data-testid="section-side">截面边长<strong>s = a(1−z/h) = {fmt(model.sideAtHeight)} cm</strong></span>
      <span data-testid="section-area">截面面积<strong>A = a²(1−z/h)² = {fmt(model.area)} cm²</strong></span>
      <span data-testid="section-progress">位置<strong>{Math.round(p * 100)}% · z/h={fmt(p)}</strong></span>
    </div>
    <p className="senior-animation-note">只讨论与底面平行的截面；z=h 时截面退化为顶点。z 是距底面的垂直高度，不是斜高或斜截面；本专题不讨论积分、棱台或截面以外的体积。</p>
  </div>;
}
