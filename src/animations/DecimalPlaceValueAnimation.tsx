import type { AnimationProps } from './types';

const GRID_SIZE = 10;
const CELL_SIZE = 28;
const CELL_GAP = 2;
const GRID_X = 104;
const GRID_Y = 82;
const GRID_WIDTH = GRID_SIZE * CELL_SIZE + (GRID_SIZE - 1) * CELL_GAP;
const GRID_HEIGHT = GRID_WIDTH;

function digit(value: number | undefined, fallback: number): number {
  return Math.max(0, Math.min(9, Math.round(value ?? fallback)));
}

function formatHundredths(totalHundredths: number): string {
  return (totalHundredths / 100).toFixed(2);
}

export function DecimalPlaceValueAnimation({ params, progress }: AnimationProps) {
  const tenths = digit(params.tenths, 3);
  const hundredths = digit(params.hundredths, 4);
  const targetHundredths = tenths * 10 + hundredths;
  const normalizedProgress = Math.max(0, Math.min(1, progress));
  const currentHundredths = Math.floor(targetHundredths * normalizedProgress + 1e-9);
  const targetValue = formatHundredths(targetHundredths);
  const currentValue = formatHundredths(currentHundredths);
  const currentTenths = Math.floor(currentHundredths / 10);
  const currentRemainder = currentHundredths % 10;

  return (
    <div className="primary-animation-stage">
      <svg
        className="primary-svg decimal-place-value-svg"
        viewBox="0 0 760 430"
        role="img"
        aria-label={`百分格范围 0.00 到 0.99；目标值 ${targetValue}；当前读数 ${currentValue}；每一整列表示十分之一，每一小格表示百分之一`}
      >
        <text x="38" y="30" className="primary-svg-kicker">小数的位值 · 10 × 10 百分格</text>
        <text x="38" y="56" className="primary-svg-small">整列 = 0.10 = 1/10　小格 = 0.01 = 1/100</text>
        <text x={GRID_X} y="72" className="primary-svg-label">百分格（每列 10 个小格）</text>
        <text x={GRID_X + GRID_WIDTH + 20} y="103" className="primary-svg-small">目标 {targetValue}</text>
        <line x1={GRID_X + GRID_WIDTH + 10} y1="111" x2={GRID_X + GRID_WIDTH + 10} y2="145" stroke="#70d8c0" strokeWidth="2" strokeDasharray="4 4" />
        <rect x={GRID_X - 8} y={GRID_Y - 8} width={GRID_WIDTH + 16} height={GRID_HEIGHT + 16} rx="8" fill="rgba(255,255,255,.025)" stroke="rgba(210,225,240,.4)" />
        {Array.from({ length: 100 }, (_, index) => {
          const column = Math.floor(index / GRID_SIZE);
          const row = index % GRID_SIZE;
          const cellHundredths = column * GRID_SIZE + row + 1;
          const targetFilled = cellHundredths <= targetHundredths;
          const currentFilled = cellHundredths <= currentHundredths;
          const x = GRID_X + column * (CELL_SIZE + CELL_GAP);
          const y = GRID_Y + (GRID_SIZE - 1 - row) * (CELL_SIZE + CELL_GAP);
          return (
            <rect
              key={index}
              data-testid="hundred-grid-cell"
              data-target-filled={targetFilled ? 'true' : 'false'}
              data-current-filled={currentFilled ? 'true' : 'false'}
              x={x}
              y={y}
              width={CELL_SIZE}
              height={CELL_SIZE}
              rx="3"
              fill={currentFilled ? '#f0c66f' : targetFilled ? 'rgba(112,216,192,.22)' : 'rgba(255,255,255,.035)'}
              fillOpacity={currentFilled ? 0.9 : 1}
              stroke={targetFilled ? '#70d8c0' : 'rgba(210,225,240,.3)'}
              strokeWidth={currentFilled ? 2 : 1}
            />
          );
        })}
        {Array.from({ length: 11 }, (_, index) => (
          <text
            key={`column-label-${index}`}
            x={GRID_X + (index === 10 ? GRID_WIDTH : index * (CELL_SIZE + CELL_GAP))}
            y="382"
            textAnchor={index === 10 ? 'end' : 'middle'}
            className="primary-svg-small"
          >
            {(index / 10).toFixed(2)}
          </text>
        ))}
        <text x="520" y="190" className="primary-svg-label">读数分层</text>
        <text x="520" y="220" className="primary-svg-small">目标：{targetValue}</text>
        <text x="520" y="248" className="primary-svg-small">当前：{currentValue}</text>
        <text x="520" y="286" className="primary-svg-caption">目标边框：待填的百分格</text>
        <text x="520" y="310" className="primary-svg-caption">金色填充：动画当前进度</text>
        <text x="380" y="418" textAnchor="middle" className="primary-svg-caption">每 10 个百分之一组成 1 个十分之一；此图只展示 0.00–0.99 的模型范围</text>
      </svg>
      <div className="primary-animation-readout">
        <span>目标读数<strong>{targetValue}</strong></span>
        <span>当前读数<strong>{currentValue}</strong></span>
        <span>位值拆分<strong>{currentTenths} 个十分之一 + {currentRemainder} 个百分之一</strong></span>
      </div>
      <p className="primary-animation-note">百分格只用于看清本动画的 0.00–0.99 范围，不表示小数只能在这个范围内；整列代表十分之一，同一后续列中的小格代表百分之一。</p>
    </div>
  );
}
