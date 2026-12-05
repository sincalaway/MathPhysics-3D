import { squarePyramid } from '../lib/squarePyramid';
import type { AnimationProps } from './types';

type Point = { x: number; y: number };
const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));
const fmt = (value: number) => value.toFixed(2);
const pts = (vertices: Point[]) => vertices.map(({ x, y }) => `${x},${y}`).join(' ');
const interp = (a: Point, b: Point, p: number): Point => ({ x: a.x + p * (b.x - a.x), y: a.y + p * (b.y - a.y) });

export default function SquarePyramidVolumeSurfaceAreaAnimation({ params, progress }: AnimationProps) {
  const side = clamp(Number.isFinite(params.side) ? params.side : 6, 1, 10);
  const height = clamp(Number.isFinite(params.height) ? params.height : 4, 1, 10);
  const p = clamp(Number.isFinite(progress) ? progress : 0, 0, 1);
  const model = squarePyramid(side, height, p);
  const scale = Math.min(25, 180 / Math.max(side, height));
  const project = (x: number, y: number, z: number): Point => ({ x: 285 + scale * (x + 0.52 * y), y: 265 + scale * (0.22 * x + 0.52 * y - 0.95 * z) });
  const base3d = [{ x: -side / 2, y: -side / 2, z: 0 }, { x: side / 2, y: -side / 2, z: 0 }, { x: side / 2, y: side / 2, z: 0 }, { x: -side / 2, y: side / 2, z: 0 }];
  const base = base3d.map((v) => project(v.x, v.y, v.z));
  const apex = project(0, 0, height);
  const center = project(0, 0, 0);
  const current = base.map((vertex) => interp(apex, vertex, p));
  const vertices = [apex, ...base];
  const edges = [[0, 1], [0, 2], [0, 3], [0, 4], [1, 2], [2, 3], [3, 4], [4, 1]] as const;
  const hidden = new Set(['0-2', '1-2', '2-3']);
  const aria = `正四棱锥二维斜投影示意，投影为 X=x+0.52y、Y=0.22x+0.52y-0.95z，观察方向 n=(-0.52,1,0.427...)；底面边长 a=${fmt(side)} 厘米，垂直高 h=${fmt(height)} 厘米，斜高 ℓ=${fmt(model.slantHeight)} 厘米；体积 ${fmt(model.volume)} 立方厘米，侧面积 ${fmt(model.lateralArea)} 平方厘米，总表面积 ${fmt(model.totalArea)} 平方厘米；进度 ${Math.round(p * 100)}%，相似小锥当前体积 ${fmt(model.currentVolume)} 立方厘米。`;
  return <div className="senior-animation-stage square-pyramid-stage" role="region" aria-label="正四棱锥体积与表面积二维示意动画" tabIndex={0}>
    <svg className="senior-svg" viewBox="0 0 680 430" role="img" aria-label={aria}>
      <text x="34" y="30" className="senior-svg-kicker">正四棱锥 · ℓ=√(h²+(a/2)²) · V=a²h/3</text>
      <text x="34" y="54" className="senior-svg-small">统一二维斜投影：X=x+0.52y，Y=0.22x+0.52y-0.95z；观察方向 n=(-0.52,1,0.427...)；h 为垂直高，ℓ 为侧面斜高</text>
      <g data-testid="square-pyramid-faces" aria-hidden="true">
        <polygon data-testid="square-pyramid-base" points={pts(base)} fill="#70d8c0" fillOpacity=".12" stroke="none" />
        {p > 0 && <g data-testid="square-pyramid-current-volume">{base.map((_, i) => <polygon key={i} points={pts([apex, current[i], current[(i + 1) % 4]])} fill="#f0c66f" fillOpacity=".18" stroke="none" />)}<polygon data-testid="square-pyramid-current-section" points={pts(current)} fill="#f0c66f" fillOpacity=".28" stroke="none" /></g>}
      </g>
      <g data-testid="square-pyramid-edges" aria-hidden="true">{edges.map(([from, to]) => { const key = `${Math.min(from, to)}-${Math.max(from, to)}`; const isHidden = hidden.has(key); return <line key={key} data-testid={`square-pyramid-edge-${key}`} data-edge={key} data-hidden={isHidden ? 'true' : 'false'} x1={vertices[from].x} y1={vertices[from].y} x2={vertices[to].x} y2={vertices[to].y} stroke={isHidden ? '#a299ff' : '#70d8c0'} strokeWidth={isHidden ? 1.8 : 2.8} strokeDasharray={isHidden ? '6 5' : undefined} />; })}</g>
      <line data-testid="square-pyramid-height-line" x1={apex.x} y1={apex.y} x2={center.x} y2={center.y} stroke="#e5e7eb" strokeWidth="2" strokeDasharray="6 4" />
      <line data-testid="square-pyramid-slant-line" x1={apex.x} y1={apex.y} x2={project(0, -side / 2, 0).x} y2={project(0, -side / 2, 0).y} stroke="#f0c66f" strokeWidth="2" strokeDasharray="6 4" data-hidden="true" />
      <circle cx={center.x} cy={center.y} r="3" fill="#e5e7eb" />
      <text x={apex.x + 10} y={(apex.y + center.y) / 2} className="senior-svg-small">h={fmt(height)} cm</text>
      <text x={apex.x + 44} y={(apex.y + project(0, -side / 2, 0).y) / 2} className="senior-svg-small">ℓ={fmt(model.slantHeight)} cm</text>
      <text x={base[0].x - 6} y={base[0].y + 22} className="senior-svg-small">a={fmt(side)} cm</text>
      <text x="34" y="365" className="senior-svg-small">黄色子形体：从顶点沿四条侧棱按线性比例 p={Math.round(p * 100)}% 截取；颜色不表示真实测量</text>
      <text x="34" y="390" className="senior-svg-small">当前相似小锥体积 {fmt(model.currentVolume)} cm³ = p³V</text>
    </svg>
    <div className="senior-animation-readout" data-testid="square-pyramid-readout">
      <span data-testid="square-pyramid-slant-height">斜高<strong>ℓ = √(h²+(a/2)²) = {fmt(model.slantHeight)} cm</strong></span><span data-testid="square-pyramid-volume">体积<strong>V = a²h/3 = {fmt(model.volume)} cm³</strong></span><span data-testid="square-pyramid-lateral-area">侧面积<strong>S侧 = 2aℓ = {fmt(model.lateralArea)} cm²</strong></span><span data-testid="square-pyramid-total-area">总表面积<strong>S总 = a²+2aℓ = {fmt(model.totalArea)} cm²</strong></span><span data-testid="square-pyramid-current">讲解进度<strong>{Math.round(p * 100)}% · 当前体积 {fmt(model.currentVolume)} cm³</strong></span>
    </div>
    <p className="senior-animation-note">只讨论正四棱锥。h 是到底面的垂直高，ℓ 是侧面斜高；隐藏棱用虚线。进度 p 只表达相似小锥的线性比例和 p³ 体积关系，图形示意不代表真实运动或测量。</p>
  </div>;
}
