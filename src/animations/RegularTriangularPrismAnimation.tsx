import { regularTriangularPrism } from '../lib/regularTriangularPrism';
import type { AnimationProps } from './types';

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));
const fmt = (value: number) => value.toFixed(2);
type Point = { x: number; y: number };
const points = (vertices: Point[]) => vertices.map(({ x, y }) => `${x},${y}`).join(' ');

export default function RegularTriangularPrismAnimation({ params, progress }: AnimationProps) {
  const side = clamp(Number.isFinite(params.side) ? params.side : 4, 1, 8);
  const height = clamp(Number.isFinite(params.height) ? params.height : 6, 2, 10);
  const amount = clamp(Number.isFinite(progress) ? progress : 0, 0, 1);
  const model = regularTriangularPrism(side, height, amount);
  // 斜投影只是二维示意：所有截面使用同一柱高投影，比例随边长和柱高变化。
  const scale = Math.min(120 / side, 220 / height);
  const width = side * scale;
  const dx = height * scale * 0.85;
  const dy = -height * scale * 0.25;
  const x = 170;
  const y = 150;
  const front: Point[] = [
    { x, y },
    { x: x - width / 2, y: y + width * Math.sqrt(3) / 2 },
    { x: x + width / 2, y: y + width * Math.sqrt(3) / 2 },
  ];
  const translated = (ratio: number) => front.map((point) => ({ x: point.x + dx * ratio, y: point.y + dy * ratio }));
  const back = translated(1);
  const current = translated(amount);
  const aria = `正三棱柱二维 SVG 斜投影示意，不是真实三维测量；正三角形边长 s=${fmt(side)} 厘米，柱高 h=${fmt(height)} 厘米；底面积 ${fmt(model.baseArea)} 平方厘米，体积 ${fmt(model.volume)} 立方厘米，侧面积 ${fmt(model.lateralArea)} 平方厘米，总表面积 ${fmt(model.totalArea)} 平方厘米；讲解进度 ${Math.round(amount * 100)}% 表示截取子棱柱的高度比例，当前高度 ${fmt(height * amount)} 厘米、体积 ${fmt(model.currentVolume)} 立方厘米。`;

  return <div className="senior-animation-stage regular-triangular-prism-stage" role="region" aria-label="正三棱柱体积与表面积：二维示意动画" tabIndex={0}>
    <svg className="senior-svg" viewBox="0 0 680 430" role="img" aria-label={aria}>
      <text x="38" y="30" className="senior-svg-kicker">正三棱柱 · B=√3s²/4 · V=Bh · S侧=3sh</text>
      <text x="38" y="55" className="senior-svg-small">二维斜投影示意，柱高为侧棱长；不是真实三维测量</text>
      <polygon data-testid="prism-back" points={points(back)} fill="rgba(162,153,255,.08)" stroke="#a299ff" strokeWidth="2" />
      {front.map((point, index) => <line key={index} x1={point.x} y1={point.y} x2={back[index].x} y2={back[index].y} stroke="#a299ff" strokeWidth="2" />)}
      {amount > 0 && <g data-testid="prism-current-volume">
        {[0, 1, 2].map((index) => {
          const next = (index + 1) % 3;
          return <polygon key={index} points={points([front[index], front[next], current[next], current[index]])} fill="rgba(240,198,111,.18)" stroke="#f0c66f" strokeWidth="1" />;
        })}
        <polygon data-testid="prism-current-section" points={points(current)} fill="rgba(240,198,111,.22)" stroke="#f0c66f" strokeWidth="2" />
      </g>}
      <polygon data-testid="prism-front" points={points(front)} fill="rgba(112,216,192,.12)" stroke="#70d8c0" strokeWidth="3" />
      <line x1={front[0].x} y1={front[0].y - 18} x2={back[0].x} y2={back[0].y - 18} stroke="#e5e7eb" strokeWidth="1.5" strokeDasharray="5 3" />
      <text x={x + dx / 2} y={y + dy / 2 - 25} textAnchor="middle" className="senior-svg-small">柱高 h={fmt(height)} cm（投影）</text>
      <text x={x} y={front[1].y + 25} textAnchor="middle" className="senior-svg-small">底边 s={fmt(side)} cm</text>
      <text x="38" y="360" className="senior-svg-small">黄色示意子棱柱：高度 p·h，体积 p·V（p = {Math.round(amount * 100)}%）</text>
      <text x="38" y="386" className="senior-svg-small">当前高度 {fmt(height * amount)} cm · 当前体积 {fmt(model.currentVolume)} cm³</text>
    </svg>
    <div className="senior-animation-readout" data-testid="regular-prism-readout">
      <span>正三角形边长<strong>s = {fmt(side)} cm</strong></span><span>柱高<strong>h = {fmt(height)} cm</strong></span>
      <span data-testid="regular-prism-base-area">底面积<strong>B = √3s²/4 = {fmt(model.baseArea)} cm²</strong></span><span data-testid="regular-prism-volume">体积<strong>V = Bh = {fmt(model.volume)} cm³</strong></span><span data-testid="regular-prism-lateral-area">侧面积<strong>S侧 = 3sh = {fmt(model.lateralArea)} cm²</strong></span><span data-testid="regular-prism-total-area">表面积<strong>S全 = 2B+3sh = {fmt(model.totalArea)} cm²</strong></span>
      <span>讲解进度<strong>{Math.round(amount * 100)}% · 当前子棱柱体积 {fmt(model.currentVolume)} cm³</strong></span>
    </div>
    <p className="senior-animation-note">只讨论正三棱柱（s&gt;0、h&gt;0）：两个正三角形底面且侧棱垂直底面。进度 p 表示沿柱高截取的比例，子棱柱体积为 pV；黄色只是示意，透明度不代表体积。SVG 是二维斜投影，不模拟真实折叠或三维测量。</p>
  </div>;
}
