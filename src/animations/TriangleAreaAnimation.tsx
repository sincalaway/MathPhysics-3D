import type { AnimationProps } from './types';

export function TriangleAreaAnimation({ params, progress }: AnimationProps) {
  const base = Math.max(3, Math.min(8, Math.round(params.base ?? 6)));
  const height = Math.max(2, Math.min(7, Math.round(params.height ?? 4)));
  const area = (base * height) / 2;
  const width = 125 + ((base - 3) / 5) * 100;
  const visualHeight = 82 + ((height - 2) / 5) * 58;
  const x = 75;
  const baseY = 246;
  const topY = baseY - visualHeight;
  const leftShift = width * 0.22;
  const lift = 86 * (1 - progress);
  const a = `${x},${baseY}`;
  const b = `${x + width},${baseY}`;
  const c = `${x + width - leftShift},${topY}`;
  const copyA = `${x},${baseY - lift}`;
  const copyC = `${x + width - leftShift},${topY - lift}`;
  const copyD = `${x - leftShift},${topY - lift}`;

  return (
    <div className="primary-animation-stage">
      <svg className="primary-svg triangle-svg" viewBox="0 0 700 315" role="img" aria-label={`底边 ${base} 厘米、对应垂直高 ${height} 厘米的三角形；拼合两块全等三角形，单块面积 ${area} 平方厘米`}>
        <text x="28" y="28" className="primary-svg-kicker">两块全等三角形 → 一个平行四边形</text>
        <polygon points={`${a} ${b} ${c}`} fill="rgba(112,216,192,.73)" stroke="#c9fff1" strokeWidth="2" />
        <polygon points={`${copyA} ${copyC} ${copyD}`} fill="rgba(162,153,255,.74)" stroke="#dfdbff" strokeWidth="2" />
        {progress > 0.92 && <line x1={x} y1={baseY} x2={x + width - leftShift} y2={topY} stroke="rgba(255,255,255,.72)" strokeDasharray="5 5" />}
        <line x1={x} y1={baseY + 16} x2={x + width} y2={baseY + 16} className="primary-dimension-line" />
        <text x={x + width / 2} y={baseY + 34} textAnchor="middle" className="primary-svg-label">底边 b = {base} cm</text>
        <line x1={x + width - leftShift} y1={topY} x2={x + width - leftShift} y2={baseY} className="primary-height-line" />
        <text x={x + width - leftShift + 8} y={(topY + baseY) / 2} className="primary-svg-label">h = {height} cm</text>
        <text x="350" y="296" textAnchor="middle" className="primary-svg-caption">高 h 与所选底边 b 垂直；拼成面积 bh 的平行四边形</text>
      </svg>
      <div className="primary-animation-readout">
        <span>平行四边形面积 <strong>{base} × {height} = {base * height} cm²</strong></span>
        <span>一块三角形面积 <strong>({base} × {height}) ÷ 2 = {area} cm²</strong></span>
        <span>当前过程 <strong>{progress > 0.92 ? '两块已拼合' : '拖动播放，将复制的全等三角形移到位'}</strong></span>
      </div>
      <p className="primary-animation-note">此图是垂足落在底边上的示意；任意三角形都可用对应的垂直高，钝角情形的高可能落在边的延长线上。</p>
    </div>
  );
}
