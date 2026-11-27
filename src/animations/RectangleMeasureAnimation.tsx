import type { AnimationProps } from './types';

export function RectangleMeasureAnimation({ params, progress }: AnimationProps) {
  const length = Math.max(2, Math.min(8, Math.round(params.length ?? 6)));
  const width = Math.max(2, Math.min(8, Math.round(params.width ?? 4)));
  const area = length * width;
  const perimeter = 2 * (length + width);
  const cell = 34;
  const x0 = 350 - (length * cell) / 2;
  const y0 = 156 - (width * cell) / 2;
  const revealed = Math.ceil(area * progress);

  return (
    <div className="primary-animation-stage">
      <svg className="primary-svg rectangle-svg" viewBox="0 0 700 315" role="img" aria-label={`长 ${length} 厘米、宽 ${width} 厘米的长方形，面积 ${area} 平方厘米，周长 ${perimeter} 厘米`}>
        <text x="30" y="28" className="primary-svg-kicker">每个小方格代表 1 cm²</text>
        {Array.from({ length: area }, (_, index) => {
          const row = Math.floor(index / length);
          const column = index % length;
          return (
            <rect
              key={index}
              x={x0 + column * cell + 1}
              y={y0 + row * cell + 1}
              width={cell - 2}
              height={cell - 2}
              rx="2"
              fill={index < revealed ? '#70d8c0' : 'rgba(255,255,255,.035)'}
              fillOpacity={index < revealed ? 0.72 : 1}
              stroke="rgba(210,225,240,.35)"
              strokeWidth="1"
            />
          );
        })}
        <rect x={x0} y={y0} width={length * cell} height={width * cell} fill="none" stroke="#d8e6ef" strokeWidth="2" />
        <line x1={x0} y1={y0 - 14} x2={x0 + length * cell} y2={y0 - 14} className="primary-dimension-line" />
        <text x={350} y={y0 - 20} textAnchor="middle" className="primary-svg-label">长 a = {length} cm</text>
        <line x1={x0 + length * cell + 15} y1={y0} x2={x0 + length * cell + 15} y2={y0 + width * cell} className="primary-dimension-line" />
        <text x={x0 + length * cell + 25} y={y0 + (width * cell) / 2} className="primary-svg-label">宽 b = {width} cm</text>
        <text x="350" y="296" textAnchor="middle" className="primary-svg-caption">面积数格子；周长量外边界，两者单位不同</text>
      </svg>
      <div className="primary-animation-readout">
        <span>已计方格 <strong>{revealed} / {area}</strong></span>
        <span>面积 S = a × b <strong>{area} cm²</strong></span>
        <span>周长 P = 2(a + b) <strong>{perimeter} cm</strong></span>
      </div>
      <p className="primary-animation-note">调整长、宽后，单位方格数与四边总长同步重算；不要把 cm 和 cm² 混为一谈。</p>
    </div>
  );
}
