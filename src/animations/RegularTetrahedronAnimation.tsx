import { regularTetrahedron } from '../lib/regularTetrahedron';
import type { AnimationProps } from './types';

type Point = { x: number; y: number };
type Edge = readonly [number, number];

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));
const fmt = (value: number) => value.toFixed(2);
const points = (vertices: Point[]) => vertices.map(({ x, y }) => `${x},${y}`).join(' ');
const interpolate = (from: Point, to: Point, ratio: number): Point => ({
  x: from.x + ratio * (to.x - from.x),
  y: from.y + ratio * (to.y - from.y),
});

const tetrahedronEdges: Edge[] = [[0, 1], [0, 2], [0, 3], [1, 2], [2, 3], [3, 1]];
const hiddenEdge = '1-3';

export default function RegularTetrahedronAnimation({ params, progress }: AnimationProps) {
  const side = clamp(Number.isFinite(params.side) ? params.side : 4, 1, 8);
  const amount = clamp(Number.isFinite(progress) ? progress : 0, 0, 1);
  const model = regularTetrahedron(side, amount);

  // A fixed oblique projection of a physically valid tetrahedron: three base vertices
  // lie in z=0 and the apex is above the base centroid. This is a visual projection,
  // not a scale drawing or a 3-D measurement.
  const height3d = side * Math.sqrt(2 / 3);
  const scale = Math.min(28, 210 / side);
  const center = { x: 280, y: 270 };
  const project = (x: number, y: number, z: number): Point => ({
    x: center.x + scale * (x + 0.42 * y),
    y: center.y + scale * (0.22 * x + 0.5 * y - 0.92 * z),
  });
  const base3d = [
    { x: side / Math.sqrt(3), y: 0, z: 0 },
    { x: -side / (2 * Math.sqrt(3)), y: side / 2, z: 0 },
    { x: -side / (2 * Math.sqrt(3)), y: -side / 2, z: 0 },
  ];
  const apex = project(0, 0, height3d);
  const base = base3d.map((vertex) => project(vertex.x, vertex.y, vertex.z));
  const current = base.map((vertex) => interpolate(apex, vertex, amount));
  const baseCenter = project(0, 0, 0);
  const aria = `正四面体二维斜投影示意；棱长 a=${fmt(side)} 厘米，高 h=${fmt(height3d)} 厘米；一个面的面积 ${fmt(model.faceArea)} 平方厘米，总表面积 ${fmt(model.totalArea)} 平方厘米，体积 ${fmt(model.volume)} 立方厘米；讲解进度 ${Math.round(amount * 100)}%，从顶点沿三条棱按比例 p 截取相似小正四面体，当前体积 ${fmt(model.currentVolume)} 立方厘米。`;

  return <div className="senior-animation-stage regular-tetrahedron-stage" role="region" aria-label="正四面体体积与高的二维示意动画" tabIndex={0}>
    <svg className="senior-svg" viewBox="0 0 680 430" role="img" aria-label={aria}>
      <text x="38" y="30" className="senior-svg-kicker">正四面体 · S面=√3a²/4 · V=√2a³/12</text>
      <text x="38" y="55" className="senior-svg-small">二维一致斜投影示意（非三维测量）；a 为每条棱长，h 为顶点到底面中心的垂直高</text>
      <g data-testid="tetrahedron-faces" aria-hidden="true">
        <polygon data-testid="tetrahedron-base" points={points(base)} fill="#70d8c0" fillOpacity="0.10" stroke="none" />
        {amount > 0 && <g data-testid="tetrahedron-current-volume">
          {base.map((_, index) => <polygon key={index} points={points([apex, current[index], current[(index + 1) % 3]])} fill="#f0c66f" fillOpacity="0.18" stroke="none" />)}
          <polygon data-testid="tetrahedron-current-section" points={points(current)} fill="#f0c66f" fillOpacity="0.26" stroke="none" />
        </g>}
      </g>
      <g data-testid="tetrahedron-edges" aria-hidden="true">
        {tetrahedronEdges.map(([from, to]) => {
          const edge = `${Math.min(from, to)}-${Math.max(from, to)}`;
          const isHidden = edge === hiddenEdge;
          const vertices = [apex, ...base];
          return <line key={edge} data-testid={`tetrahedron-edge-${edge}`} data-edge={edge} data-hidden={isHidden ? 'true' : 'false'} x1={vertices[from].x} y1={vertices[from].y} x2={vertices[to].x} y2={vertices[to].y} stroke={isHidden ? '#a299ff' : '#70d8c0'} strokeWidth={isHidden ? 1.8 : 2.8} strokeDasharray={isHidden ? '6 5' : undefined} />;
        })}
      </g>
      <line data-testid="tetrahedron-height-line" x1={apex.x} y1={apex.y} x2={baseCenter.x} y2={baseCenter.y} stroke="#e5e7eb" strokeWidth="2" strokeDasharray="6 4" />
      <circle cx={baseCenter.x} cy={baseCenter.y} r="3" fill="#e5e7eb" />
      <text x={apex.x + 12} y={(apex.y + baseCenter.y) / 2} className="senior-svg-small">h={fmt(height3d)} cm（投影高线）</text>
      <text x={base[1].x - 12} y={base[1].y + 25} className="senior-svg-small">a={fmt(side)} cm（棱长）</text>
      <text x="38" y="360" className="senior-svg-small">黄色子形体：三条棱上的点均为顶点到对应底面顶点的线性插值，比例 p={Math.round(amount * 100)}%</text>
      <text x="38" y="386" className="senior-svg-small">当前相似小正四面体体积 {fmt(model.currentVolume)} cm³；颜色/透明度不表示体积</text>
    </svg>
    <div className="senior-animation-readout" data-testid="regular-tetrahedron-readout">
      <span data-testid="tetrahedron-face-area">一个面<strong>S面 = √3a²/4 = {fmt(model.faceArea)} cm²</strong></span>
      <span data-testid="tetrahedron-total-area">总表面积<strong>S总 = √3a² = {fmt(model.totalArea)} cm²</strong></span>
      <span data-testid="tetrahedron-height">高<strong>h = a√(2/3) = {fmt(model.height)} cm</strong></span>
      <span data-testid="tetrahedron-volume">体积<strong>V = √2a³/12 = {fmt(model.volume)} cm³</strong></span>
      <span data-testid="tetrahedron-current">讲解进度<strong>{Math.round(amount * 100)}% · 当前体积 {fmt(model.currentVolume)} cm³</strong></span>
    </div>
    <p className="senior-animation-note">正四面体有四个全等正三角形面；a 表示任意一条棱的长度，h 表示顶点到底面中心的垂直距离。进度 p 只表示从顶点沿三条棱的线性截取比例，因此相似小正四面体的棱长为 pa、体积为 p³V；p=0 不显示子形体，p=1 与完整正四面体重合。投影仅用于观察形状，高线是投影中的标注，不冒充三维测量。</p>
  </div>;
}
