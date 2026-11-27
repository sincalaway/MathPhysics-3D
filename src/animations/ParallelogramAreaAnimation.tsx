import type { AnimationProps } from './types';

export function ParallelogramAreaAnimation({ params, progress }: AnimationProps) {
  const base = Math.max(3, Math.min(8, Math.round(params.base ?? 6)));
  const height = Math.max(2, Math.min(7, Math.round(params.height ?? 4)));
  const area = base * height;
  const width = 112 + ((base - 3) / 5) * 80;
  const visualHeight = 76 + ((height - 2) / 5) * 49;
  const skew = 36;
  const y = 226;
  const top = y - visualHeight;
  const x = 386;
  const pieceShift = width * progress;

  return (
    <div className="primary-animation-stage">
      <svg className="primary-svg parallelogram-svg" viewBox="0 0 700 310" role="img" aria-label={`底边 ${base} 厘米、对应垂直高 ${height} 厘米的平行四边形，剪拼成长方形，面积 ${area} 平方厘米`}>
        <text x="28" y="27" className="primary-svg-kicker">沿对应高剪开，再平移三角形</text>
        <text x="142" y="61" textAnchor="middle" className="primary-svg-small">原平行四边形</text>
        <polygon points={`48,220 236,220 270,115 82,115`} fill="rgba(162,153,255,.57)" stroke="#dfdbff" strokeWidth="2" />
        <line x1="82" y1="115" x2="82" y2="220" className="primary-height-line" />
        <line x1="48" y1="236" x2="236" y2="236" className="primary-dimension-line" />
        <text x="142" y="257" textAnchor="middle" className="primary-svg-small">底 b</text>
        <text x="92" y="172" className="primary-svg-small">高 h</text>
        <path d="M315 158 H352" stroke="rgba(210,225,240,.68)" strokeWidth="2" />
        <path d="M345 151 L353 158 L345 165" fill="none" stroke="rgba(210,225,240,.68)" strokeWidth="2" />

        <text x="526" y="61" textAnchor="middle" className="primary-svg-small">剪拼成的长方形</text>
        <polygon points={`${x + skew},${y} ${x + width},${y} ${x + width + skew},${top} ${x + skew},${top}`} fill="rgba(112,216,192,.73)" stroke="#c9fff1" strokeWidth="2" />
        <polygon
          points={`${x},${y} ${x + skew},${y} ${x + skew},${top}`}
          transform={`translate(${pieceShift} 0)`}
          fill="rgba(240,198,111,.84)"
          stroke="#ffe6a9"
          strokeWidth="2"
        />
        {progress > 0.97 && <rect x={x + skew} y={top} width={width} height={visualHeight} fill="none" stroke="#effff8" strokeWidth="1.5" />}
        <line x1={x + skew} y1={y + 14} x2={x + skew + width} y2={y + 14} className="primary-dimension-line" />
        <text x={x + skew + width / 2} y={y + 31} textAnchor="middle" className="primary-svg-small">底 b = {base} cm</text>
        <line x1={x + skew - 11} y1={top} x2={x + skew - 11} y2={y} className="primary-height-line" />
        <text x={x + skew - 20} y={(top + y) / 2} textAnchor="end" className="primary-svg-small">h = {height} cm</text>
        <text x="350" y="292" textAnchor="middle" className="primary-svg-caption">剪拼不改变面积；长方形长 b、宽 h，所以 S = b × h</text>
      </svg>
      <div className="primary-animation-readout">
        <span>底边 b <strong>{base} cm</strong></span>
        <span>对应垂直高 h <strong>{height} cm</strong></span>
        <span>面积 S = b × h <strong>{area} cm²</strong></span>
      </div>
      <p className="primary-animation-note">剪下部分沿平行于底边的方向平移；斜边不是高。画面采用锐角示意，公式对任意平行四边形成立。</p>
    </div>
  );
}
