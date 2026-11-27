import type { AnimationProps } from './types';

const DENOMINATOR = 8;

export function FractionComparisonAnimation({ params, progress }: AnimationProps) {
  const numeratorA = Math.max(1, Math.min(7, Math.round(params.numeratorA ?? 3)));
  const numeratorB = Math.max(1, Math.min(7, Math.round(params.numeratorB ?? 5)));
  const activePart = Math.min(DENOMINATOR - 1, Math.floor(progress * DENOMINATOR));
  const relation = numeratorA === numeratorB ? '=' : numeratorA > numeratorB ? '>' : '<';

  return (
    <div className="primary-animation-stage">
      <svg className="primary-svg fraction-svg" viewBox="0 0 700 285" role="img" aria-label={`同一个整体平均分成八份，比较 ${numeratorA}/${DENOMINATOR} 和 ${numeratorB}/${DENOMINATOR}`}>
        <text x="38" y="31" className="primary-svg-kicker">同一个整体 · 每份同样大</text>
        <text x="38" y="92" className="primary-svg-label">第一份</text>
        <text x="38" y="180" className="primary-svg-label">第二份</text>
        {[{ y: 56, numerator: numeratorA, color: '#70d8c0' }, { y: 144, numerator: numeratorB, color: '#a299ff' }].map((row, rowIndex) => (
          <g key={row.y}>
            {Array.from({ length: DENOMINATOR }, (_, index) => {
              const x = 145 + index * 64;
              const filled = index < row.numerator;
              return (
                <g key={`${row.y}-${index}`}>
                  <rect
                    x={x}
                    y={row.y}
                    width="60"
                    height="50"
                    rx="3"
                    fill={filled ? row.color : 'rgba(255,255,255,.035)'}
                    fillOpacity={filled ? 0.82 : 1}
                    stroke={progress > 0 && index === activePart ? '#f0c66f' : 'rgba(210,225,240,.35)'}
                    strokeWidth={progress > 0 && index === activePart ? 3 : 1}
                  />
                </g>
              );
            })}
            <text x="662" y={row.y + 32} textAnchor="end" className="primary-svg-fraction">{row.numerator}/{DENOMINATOR}</text>
            <text x="102" y={row.y + 32} textAnchor="end" className="primary-svg-small">{rowIndex === 0 ? 'A' : 'B'}</text>
          </g>
        ))}
        <text x="145" y="226" className="primary-svg-small">0</text>
        <text x="657" y="226" textAnchor="end" className="primary-svg-small">1 个整体</text>
        <line x1="145" y1="236" x2="657" y2="236" stroke="rgba(210,225,240,.24)" />
        <text x="350" y="270" textAnchor="middle" className="primary-svg-caption">同分母时，每一份大小相同；比较取出的份数</text>
      </svg>
      <div className="primary-animation-readout">
        <span>第一份 <strong>{numeratorA}/{DENOMINATOR}</strong></span>
        <span>第二份 <strong>{numeratorB}/{DENOMINATOR}</strong></span>
        <span>比较结果 <strong>{numeratorA}/{DENOMINATOR} {relation} {numeratorB}/{DENOMINATOR}</strong></span>
      </div>
      <p className="primary-animation-note">播放时高亮当前正在观察的等分格；条形长度代表同一个单位整体。</p>
    </div>
  );
}
