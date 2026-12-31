import { squarePyramidSlicingIntegral } from '../lib/squarePyramidSlicingIntegral';
import type { AnimationProps } from './types';

type Point = { x: number; y: number };
const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));
const fmt = (value: number) => value.toFixed(2);
const points = (vertices: Point[]) => vertices.map(({ x, y }) => `${x},${y}`).join(' ');

export default function SeniorSquarePyramidSlicingIntegralAnimation({ params, progress }: AnimationProps) {
  const side = clamp(Number.isFinite(params.side) ? params.side : 6, 1, 10);
  const height = clamp(Number.isFinite(params.height) ? params.height : 4, 1, 10);
  const p = clamp(Number.isFinite(progress) ? progress : 0, 0, 1);
  const model = squarePyramidSlicingIntegral(side, height, height * p);
  const scale = Math.min(23, 176 / Math.max(side, height));
  const project = (x: number, y: number, z: number): Point => ({
    x: 170 + scale * (x + 0.52 * y),
    y: 282 + scale * (0.22 * x + 0.52 * y - 0.95 * z),
  });
  const base3d = [
    { x: -side / 2, y: -side / 2 }, { x: side / 2, y: -side / 2 },
    { x: side / 2, y: side / 2 }, { x: -side / 2, y: side / 2 },
  ];
  const base = base3d.map(({ x, y }) => project(x, y, 0));
  const apex = project(0, 0, height);
  const center = project(0, 0, 0);
  const visibleSlices = Math.ceil(12 * clamp((p - 0.18) / 0.7, 0, 1));
  const slices = Array.from({ length: visibleSlices }, (_, index) => {
    const z0 = (model.z * index) / Math.max(visibleSlices, 1);
    const z1 = (model.z * (index + 1)) / Math.max(visibleSlices, 1);
    const scale0 = 1 - z0 / height;
    const scale1 = 1 - z1 / height;
    const lower = base3d.map(({ x, y }) => project(x * scale0, y * scale0, z0));
    const upper = base3d.map(({ x, y }) => project(x * scale1, y * scale1, z1));
    return { index, lower, upper };
  });
  const section = base3d.map(({ x, y }) => project(x * (1 - p), y * (1 - p), model.z));
  const showIntegral = p >= 0.68;
  const showAccumulation = p >= 0.18;
  const stepLabel = p < 0.18
    ? '第一步：把锥体看作许多与底面平行的薄片'
    : p < 0.68
      ? '第二步：从 z=0 累积到当前高度，薄片体积趋向积分'
      : '第三步：代入 A(z) 并计算定积分';
  const aria = `正四棱锥截面积积分动画；底边 a=${fmt(side)} 厘米，高 h=${fmt(height)} 厘米；z 从底面向顶点；当前 z=${fmt(model.z)} 厘米；A(z)=a²(1−z/h)²=${fmt(model.areaAtZ)} 平方厘米；已累积体积=${fmt(model.accumulatedVolume)} 立方厘米；最终 V=a²h/3=${fmt(model.volume)} 立方厘米；${stepLabel}。只显示与底面平行的截面积积分。`;
  return (
    <div className="senior-animation-stage square-pyramid-slicing-integral-stage" role="region" aria-label="正四棱锥截面积积分动画" tabIndex={0}>
      <svg className="senior-svg" viewBox="0 0 760 440" role="img" aria-label={aria} data-testid="square-pyramid-slicing-integral-svg">
        <text x="28" y="28" className="senior-svg-kicker">正四棱锥 · 用平行截面积积分求体积</text>
        <text x="28" y="51" className="senior-svg-small">z 自底面向顶点；只取与底面平行的正方形截面，不涉及表面积或斜截面</text>
        <polygon data-testid="integral-pyramid-base" points={points(base)} fill="#70d8c0" fillOpacity=".13" stroke="#70d8c0" strokeWidth="2.5" />
        {base.map((point, index) => <line key={index} x1={apex.x} y1={apex.y} x2={point.x} y2={point.y} stroke="#70d8c0" strokeWidth="2.2" />)}
        <g data-testid="integral-slices" aria-label="与底面平行的薄片">
          {slices.map(({ index, lower, upper }) => (
            <polygon key={index} data-testid="integral-slice" points={points([...lower, ...upper.slice().reverse()])} fill={index % 2 ? "#a299ff" : "#f0c66f"} fillOpacity=".16" stroke="#f0c66f" strokeOpacity=".52" strokeWidth="1" />
          ))}
        </g>
        {showAccumulation && <polygon data-testid="integral-current-section" points={points(section)} fill="#f0c66f" fillOpacity=".34" stroke="#f0c66f" strokeWidth="2.5" />}
        <line data-testid="integral-height-line" x1={apex.x + 42} y1={apex.y} x2={center.x + 42} y2={center.y} stroke="#e5e7eb" strokeWidth="2" strokeDasharray="6 4" />
        <text x={apex.x + 50} y={(apex.y + center.y) / 2} className="senior-svg-small">h={fmt(height)} cm</text>
        {showAccumulation && <>
          <line x1={center.x + 28} y1={center.y} x2={section[0].x + 28} y2={section[0].y} stroke="#f0c66f" strokeWidth="2" strokeDasharray="4 3" />
          <text x={center.x + 36} y={(center.y + section[0].y) / 2} className="senior-svg-small">z={fmt(model.z)} cm</text>
        </>}
        <text x="350" y="94" className="senior-svg-small">当前薄片：A(z)·dz</text>
        <text x="350" y="119" className="senior-svg-small">A(z) = a²(1−z/h)²</text>
        <g data-testid="integral-equation" visibility={showIntegral ? 'visible' : 'hidden'}>
          <rect x="334" y="143" width="392" height="139" rx="10" fill="#152438" stroke="#70d8c0" strokeOpacity=".5" />
          <text x="355" y="173" className="senior-svg-small">V = ∫₀ʰ A(z) dz</text>
          <text x="355" y="201" className="senior-svg-small">= ∫₀ʰ a²(1−z/h)² dz</text>
          <text x="355" y="229" className="senior-svg-small">= a² [z − z²/h + z³/(3h²)]₀ʰ</text>
          <text x="355" y="261" className="senior-svg-kicker">= a²h/3 = {fmt(model.volume)} cm³</text>
        </g>
        <text x="28" y="378" className="senior-svg-small">{stepLabel}</text>
        <text x="28" y="402" className="senior-svg-small">a={fmt(side)} cm · h={fmt(height)} cm · 当前 z={fmt(model.z)} cm · 进度 {Math.round(p * 100)}%</text>
      </svg>
      <div className="senior-animation-readout" data-testid="square-pyramid-slicing-integral-readout" aria-live="polite">
        <span data-testid="integral-parameters">参数<strong>a = {fmt(side)} cm，h = {fmt(height)} cm</strong></span>
        <span data-testid="integral-area">截面积<strong>A(z) = a²(1−z/h)² = {fmt(model.areaAtZ)} cm²</strong></span>
        <span data-testid="integral-accumulated">已累积体积<strong>∫₀ᶻ A(u)du = {fmt(model.accumulatedVolume)} cm³</strong></span>
        <span data-testid="integral-total">定积分结果<strong>V = ∫₀ʰ A(z)dz = a²h/3 = {fmt(model.volume)} cm³</strong></span>
        <span data-testid="integral-progress">讲解阶段<strong>{Math.round(p * 100)}% · z/h={fmt(model.progress)}</strong></span>
      </div>
      <p className="senior-animation-note">本专题严格限定为正四棱锥、底边 a&gt;0、高 h&gt;0，且 z 从底面垂直指向顶点。每个截面都平行于底面，A(z)=a²(1−z/h)²；把薄片累积后得到 V=∫₀ʰA(z)dz=a²h/3。图形是二维斜投影示意，不表示实际切割运动。</p>
    </div>
  );
}
