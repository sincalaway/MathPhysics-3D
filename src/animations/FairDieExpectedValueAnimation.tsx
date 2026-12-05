import { fairSixSidedDieExpectedValueModel } from '../lib/fairDieExpectedValue';
import type { AnimationProps } from './types';

const clampProgress = (value: number) => Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));

const pipPatterns: Record<number, Array<[number, number]>> = {
  1: [[0, 0]],
  2: [[-1, -1], [1, 1]],
  3: [[-1, -1], [0, 0], [1, 1]],
  4: [[-1, -1], [1, -1], [-1, 1], [1, 1]],
  5: [[-1, -1], [1, -1], [0, 0], [-1, 1], [1, 1]],
  6: [[-1, -1], [1, -1], [-1, 0], [1, 0], [-1, 1], [1, 1]],
};

export default function FairDieExpectedValueAnimation({ progress }: AnimationProps) {
  const model = fairSixSidedDieExpectedValueModel();
  const normalizedProgress = clampProgress(progress);
  const completedTermCount = Math.floor(normalizedProgress * model.totalOutcomeCount + Number.EPSILON);
  const currentIndex = Math.min(model.totalOutcomeCount - 1, Math.floor(normalizedProgress * model.totalOutcomeCount));
  const currentOutcome = model.outcomes[currentIndex];
  const completedNumerator = model.outcomes.slice(0, completedTermCount).reduce((sum, outcome) => sum + outcome.contributionNumerator, 0);
  const completedExpression = model.outcomes.slice(0, completedTermCount).map((outcome) => String(outcome.value)).join(' + ') || '0';
  const partialMean = completedNumerator / model.expectedValueDenominator;
  const accessibleLabel = `公平六面骰一次掷骰的离散随机变量期望值。六个结果 1、2、3、4、5、6 在模型中各有概率 1/6。按 xP(X=x) 逐项加权，完整期望为 21/6 = 3.5；3.5 不是单次可能点数。当前已加入 ${completedTermCount} 项，部分和为 ${completedNumerator}/6 = ${partialMean}。`;

  return (
    <div
      className="senior-animation-stage fair-die-expected-stage"
      role="region"
      aria-label="公平六面骰期望值动画：逐项累加概率加权贡献；聚焦后使用左右方向键横向查看"
      tabIndex={0}
      data-testid="fair-die-expected-stage"
      data-current-count={completedTermCount}
      onKeyDown={(event) => {
        if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
          event.preventDefault();
          event.currentTarget.scrollLeft += event.key === 'ArrowRight' ? 48 : -48;
        }
      }}
    >
      <svg className="senior-svg fair-die-expected-svg" viewBox="0 0 760 380" role="img" aria-label={accessibleLabel}>
        <text x="28" y="28" className="senior-svg-kicker">公平六面骰一次掷骰 · 离散随机变量 X</text>
        <text x="28" y="53" className="senior-svg-small">六个可能值各有概率 1/6；每张卡展示一项 xP(X=x)</text>
        {model.outcomes.map((outcome, index) => {
          const x = 28 + index * 117;
          const isCompleted = index < completedTermCount;
          const isCurrent = index === currentIndex;
          const stroke = isCurrent ? '#ffffff' : isCompleted ? '#70d8c0' : '#607387';
          return (
            <g key={outcome.value} data-outcome={outcome.value} data-completed={isCompleted} data-current={isCurrent}>
              <rect x={x} y="76" width="105" height="190" rx="12" fill={isCompleted ? '#18534d' : '#202f42'} stroke={stroke} strokeWidth={isCurrent ? 4 : 2} />
              <text x={x + 52.5} y="103" textAnchor="middle" className="senior-svg-label">结果 x={outcome.value}</text>
              <rect x={x + 30.5} y="116" width="44" height="44" rx="8" fill="#eee9dc" stroke="#d6caa8" strokeWidth="1.5" />
              {pipPatterns[outcome.value].map(([column, row], pipIndex) => (
                <circle key={pipIndex} cx={x + 52.5 + column * 11} cy={138 + row * 11} r="3.1" fill="#26354a" />
              ))}
              <text x={x + 52.5} y="190" textAnchor="middle" className="senior-svg-small">P(X=x) = {outcome.probabilityLabel}</text>
              <text x={x + 52.5} y="221" textAnchor="middle" className="senior-svg-label">{outcome.value} × 1/6</text>
              <text x={x + 52.5} y="244" textAnchor="middle" className="senior-svg-small">= {outcome.contributionLabel}</text>
            </g>
          );
        })}
        <text x="28" y="296" className="senior-svg-label">逐项进度：已加入 {completedTermCount}/{model.totalOutcomeCount} 项贡献（当前结果 x={currentOutcome.value}）</text>
        <text x="28" y="322" className="senior-svg-small">部分和 = ({completedExpression})/6 = {completedNumerator}/6 = {partialMean}</text>
        <text x="28" y="350" className="senior-svg-label">完整期望：E(X) = 1/6 + 2/6 + 3/6 + 4/6 + 5/6 + 6/6 = 21/6 = 3.5</text>
      </svg>
      <div className="senior-animation-readout fair-die-expected-readout" aria-live="polite">
        <span>随机变量 X<strong>一次掷出的点数 1–6</strong><strong>六个结果各有概率 1/6</strong></span>
        <span>概率加权平均<strong>E(X) = Σ xP(X=x)</strong><strong>各取值乘概率后相加</strong></span>
        <span>逐项累计<strong>已加入 {completedTermCount}/6 项</strong><strong>当前部分和 {completedNumerator}/6 = {partialMean}</strong></span>
        <span>理论期望<strong>E(X) = {model.expectedValueLabel}</strong><strong>不是单次可能点数</strong></span>
      </div>
      <p className="senior-animation-note">3.5 是该公平骰概率模型的理论长期平均，不是某一次会掷出的点数，也不保证有限次数的平均恰好等于 3.5。动画只逐项累加模型中的六个贡献，不模拟真实投掷或展示实测频率。</p>
    </div>
  );
}
