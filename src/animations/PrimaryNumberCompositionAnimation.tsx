import type { AnimationProps } from './types';
import { getPrimaryNumberComposition } from '../data/primary-math/primary-number-composition.model';

const TEN_CELL_WIDTH = 18;
const TEN_CELL_GAP = 3;
const ONE_CELL_SIZE = 26;
const ONE_CELL_GAP = 6;

function clampProgress(progress: number): number {
  if (!Number.isFinite(progress)) return 0;
  return Math.max(0, Math.min(1, progress));
}

export function PrimaryNumberCompositionAnimation({ params, progress }: AnimationProps) {
  const candidate = getPrimaryNumberComposition(params.number ?? 14);
  const composition = candidate ?? getPrimaryNumberComposition(14)!;
  const { value, tens, ones } = composition;
  const normalizedProgress = clampProgress(progress);
  const stage = normalizedProgress < 1 / 3 ? 0 : normalizedProgress < 2 / 3 ? 1 : 2;
  const stageLabel = stage === 0
    ? `第 1 步：先读整体数 ${value}`
    : stage === 1
      ? `第 2 步：${value} 由 ${tens} 个十和 ${ones} 个一组成`
      : `第 3 步：${value} = 10 × ${tens} + ${ones}`;
  const accessibleSummary = `20 以内整数的组成：整体数 ${value}；${tens} 个十、${ones} 个一；${value} = 10 × ${tens} + ${ones}`;

  return (
    <div className="primary-animation-stage" data-testid="primary-number-composition-animation">
      <svg
        className="primary-svg primary-number-composition-svg"
        viewBox="0 0 760 420"
        role="img"
        aria-label={accessibleSummary}
      >
        <text x="36" y="30" className="primary-svg-kicker">20 以内数的组成 · 十和个位</text>
        <text x="36" y="57" className="primary-svg-small">每 10 个一组成 1 个十；剩下的单位数表示个位</text>

        <rect x="42" y="92" width="154" height="214" rx="12" fill="rgba(255,255,255,.035)" stroke="rgba(210,225,240,.35)" />
        <text x="119" y="126" textAnchor="middle" className="primary-svg-small">整体数</text>
        <text data-testid="primary-number-composition-whole" x="119" y="222" textAnchor="middle" className="primary-svg-equation">{value}</text>
        <text x="119" y="265" textAnchor="middle" className="primary-svg-caption">要拆分的数</text>

        <rect x="220" y="92" width="286" height="214" rx="12" fill="rgba(255,255,255,.025)" stroke="rgba(210,225,240,.35)" />
        <text x="363" y="126" textAnchor="middle" className="primary-svg-small">完整的十格条</text>
        {stage >= 1 && Array.from({ length: tens }, (_, tenIndex) => (
          <g key={`ten-${tenIndex}`} data-testid="primary-number-composition-ten-rod">
            {Array.from({ length: 10 }, (_, unitIndex) => (
              <rect
                key={`ten-${tenIndex}-unit-${unitIndex}`}
                data-testid="primary-number-composition-ten-cell"
                x={250 + unitIndex * (TEN_CELL_WIDTH + TEN_CELL_GAP)}
                y={158 + tenIndex * 44}
                width={TEN_CELL_WIDTH}
                height="28"
                rx="3"
                fill="#70d8c0"
                stroke="rgba(16,45,52,.75)"
              />
            ))}
          </g>
        ))}
        {stage >= 1 && tens === 0 && <text x="363" y="190" textAnchor="middle" className="primary-svg-caption">还没有完整的一十</text>}
        {stage >= 1 && tens > 0 && (
          <text x="363" y={244 + (tens - 1) * 10} textAnchor="middle" className="primary-svg-caption">{tens} 个十</text>
        )}

        <rect x="530" y="92" width="188" height="214" rx="12" fill="rgba(255,255,255,.025)" stroke="rgba(210,225,240,.35)" />
        <text x="624" y="126" textAnchor="middle" className="primary-svg-small">剩下的个位</text>
        {stage >= 1 && Array.from({ length: ones }, (_, index) => {
          const column = index % 3;
          const row = Math.floor(index / 3);
          return (
            <rect
              key={`one-${index}`}
              data-testid="primary-number-composition-one-unit"
              x={574 + column * (ONE_CELL_SIZE + ONE_CELL_GAP)}
              y={154 + row * (ONE_CELL_SIZE + ONE_CELL_GAP)}
              width={ONE_CELL_SIZE}
              height={ONE_CELL_SIZE}
              rx="4"
              fill="#f0c66f"
              stroke="rgba(62,45,13,.75)"
            />
          );
        })}
        {stage >= 1 && ones === 0 && <text x="624" y="190" textAnchor="middle" className="primary-svg-caption">没有剩余的一个</text>}
        {stage >= 1 && <text x="624" y="276" textAnchor="middle" className="primary-svg-caption">{ones} 个一</text>}

        <text data-testid="primary-number-composition-stage" x="380" y="342" textAnchor="middle" className="primary-svg-label">{stageLabel}</text>
        {stage === 2 && (
          <text data-testid="primary-number-composition-equation" x="380" y="382" textAnchor="middle" className="primary-svg-equation">
            {value} = 10 × {tens} + {ones}
          </text>
        )}
      </svg>
      <div className="primary-animation-readout" aria-label={accessibleSummary}>
        <span>整体数<strong>{value}</strong></span>
        <span>十<strong>{tens} 个十</strong></span>
        <span>个位<strong>{ones} 个一</strong></span>
      </div>
      <p className="primary-animation-note">本动画只展示 0–20 整数按十和个位组成的方式；它不覆盖其他拆分方法或加减运算算法。</p>
    </div>
  );
}
