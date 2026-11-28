import type { AnimationProps } from './types';

const LINE_START = 90;
const TICK_GAP = 26;
const LINE_Y = 150;

function formatDecimal(tenths: number): string {
  return (tenths / 10).toFixed(1);
}

export function DecimalNumberLineAnimation({ params, progress }: AnimationProps) {
  const targetTenths = Math.max(1, Math.min(19, Math.round((params.value ?? 1.4) * 10)));
  const normalizedProgress = Math.max(0, Math.min(1, progress));
  const currentTenths = Math.floor(targetTenths * normalizedProgress + 1e-9);
  const targetValue = formatDecimal(targetTenths);
  const currentValue = formatDecimal(currentTenths);
  const targetX = LINE_START + targetTenths * TICK_GAP;
  const currentX = LINE_START + currentTenths * TICK_GAP;
  const wholePart = Math.floor(targetTenths / 10);
  const tenthsDigit = targetTenths % 10;

  return (
    <div className="primary-animation-stage">
      <svg
        className="primary-svg decimal-number-line-svg"
        viewBox="0 0 700 270"
        role="img"
        aria-label={`数轴范围 0 到 2；每个单位等分为 10 份；目标值 ${targetValue}；当前刻度 ${currentValue}`}
      >
        <text x="38" y="31" className="primary-svg-kicker">小数与数轴 · 每个单位平均分成 10 份</text>
        <text x="38" y="62" className="primary-svg-small">一小格 = 0.1 = 1/10</text>
        <text x={targetX} y="91" textAnchor="middle" className="primary-svg-fraction">目标 {targetValue}</text>
        <line x1={targetX} y1="101" x2={targetX} y2={LINE_Y + 7} stroke="#70d8c0" strokeWidth="1.5" strokeDasharray="4 4" />
        <line x1={LINE_START} y1={LINE_Y} x2={LINE_START + TICK_GAP * 20} y2={LINE_Y} stroke="rgba(210,225,240,.55)" strokeWidth="2" />
        {Array.from({ length: 21 }, (_, index) => {
          const x = LINE_START + index * TICK_GAP;
          const isInteger = index % 10 === 0;
          const isTarget = index === targetTenths;
          return (
            <line
              key={index}
              x1={x}
              y1={LINE_Y - (isInteger ? 5 : 0)}
              x2={x}
              y2={LINE_Y + (isInteger ? 35 : isTarget ? 26 : 18)}
              stroke={isTarget ? '#70d8c0' : isInteger ? '#d5e2eb' : 'rgba(210,225,240,.38)'}
              strokeWidth={isTarget ? 2.5 : isInteger ? 1.7 : 1}
            />
          );
        })}
        <rect x={LINE_START} y={LINE_Y - 3} width={Math.max(0, currentX - LINE_START)} height="6" rx="3" fill="rgba(112,216,192,.72)" />
        <circle cx={targetX} cy={LINE_Y} r="8" fill="none" stroke="#70d8c0" strokeWidth="2" />
        <circle cx={currentX} cy={LINE_Y} r="5" fill="#f0c66f" stroke="#111d2c" strokeWidth="2" />
        {[0, 1, 2].map((integer) => (
          <text key={integer} x={LINE_START + integer * 10 * TICK_GAP} y="207" textAnchor="middle" className="primary-svg-label">{integer}</text>
        ))}
        <text x="350" y="245" textAnchor="middle" className="primary-svg-caption">从 0 出发，按十分之一刻度找到目标小数</text>
      </svg>
      <div className="primary-animation-readout">
        <span>选定的小数<strong>{targetValue}</strong></span>
        <span>当前刻度<strong>{currentValue}</strong></span>
        <span>整数部分 + 十分位<strong>{wholePart} + {tenthsDigit}/10</strong></span>
      </div>
      <p className="primary-animation-note">本演示只展示 0–2 范围内精确到十分位的小数；这是数轴表示模型，不表示小数只能取这些数。</p>
    </div>
  );
}
