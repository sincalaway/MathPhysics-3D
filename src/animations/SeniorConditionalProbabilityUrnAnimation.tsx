import { conditionalUrnProbability, type BallColor } from '../lib/conditionalProbability';
import type { AnimationProps } from './types';

const clampProgress = (value: number) => Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));
const clampColor = (value: number): BallColor => Math.round(Number.isFinite(value) ? value : 0) === 1 ? 'blue' : 'red';
const colorName = (color: BallColor) => color === 'red' ? '红球' : '蓝球';
const ballName = (id: string) => id.startsWith('R') ? `红${id.slice(1)}` : `蓝${id.slice(1)}`;

export default function SeniorConditionalProbabilityUrnAnimation({ params, progress }: AnimationProps) {
  const givenFirstColor = clampColor(params.givenFirstColor);
  const result = conditionalUrnProbability(givenFirstColor);
  const currentIndex = Math.min(result.totalOutcomeCount - 1, Math.floor(clampProgress(progress) * result.totalOutcomeCount));
  const currentOutcome = result.outcomes[currentIndex];
  const conditionText = `第一球为${colorName(givenFirstColor)}`;
  const accessibleLabel = `无放回抽球的条件概率。袋中 3 红 2 蓝球，随机依次抽两球且不放回。条件事件：${conditionText}；目标：第二球为蓝球。可区分有序结果共 ${result.totalOutcomeCount} 个，满足条件 ${result.conditionOutcomeCount} 个，其中成功 ${result.successCount} 个；P(B)=${result.intersectionProbability}，P(A)=${result.conditionProbability}，P(B|A)=${result.conditionalProbability}。当前浏览结果 ${ballName(currentOutcome.firstBall)} 后 ${ballName(currentOutcome.secondBall)}。`;

  return (
    <div className="senior-animation-stage conditional-probability-stage" role="region" aria-label="无放回抽球条件概率动画，可横向滚动查看；聚焦后使用左右方向键" tabIndex={0} data-testid="conditional-probability-stage" data-given-first-color={givenFirstColor}>
      <svg className="senior-svg" viewBox="0 0 720 404" role="img" aria-label={accessibleLabel}>
        <text x="32" y="34" className="senior-svg-kicker">无放回抽样 · 先限定第一次，再计算第二次</text>
        <text x="32" y="57" className="senior-svg-small">蓝边 = 满足条件 A　·　青绿 = 同时满足 A 与 B　·　灰色 = 被条件排除</text>
        {result.outcomes.map((outcome, index) => {
          const conditioned = outcome.firstColor === givenFirstColor;
          const successful = conditioned && outcome.secondColor === 'blue';
          const isCurrent = index === currentIndex;
          const fill = successful ? '#18534d' : conditioned ? '#253d57' : '#202b38';
          const stroke = successful ? '#72dbc2' : conditioned ? '#91b9e5' : '#647384';
          const x = 30 + (index % 5) * 136;
          const y = 75 + Math.floor(index / 5) * 46;
          return (
            <g key={outcome.key} data-outcome={outcome.key} data-conditioned={conditioned} data-success={successful}>
              <rect x={x} y={y} width="124" height="36" rx="8" fill={fill} stroke={isCurrent ? '#ffffff' : stroke} strokeWidth={isCurrent ? 3 : 1.5} />
              <text x={x + 62} y={y + 23} textAnchor="middle" className="senior-svg-label">{ballName(outcome.firstBall)} → {ballName(outcome.secondBall)}</text>
            </g>
          );
        })}
        <text x="32" y="278" className="senior-svg-label">条件 A：第一球为{colorName(givenFirstColor)}　·　目标 B：第二球为蓝球</text>
        <text x="32" y="303" className="senior-svg-small">P(A) = {result.conditionProbability}　·　P(A∩B) = {result.intersectionProbability}</text>
        <text x="32" y="333" className="senior-svg-label">P(B|A) = P(A∩B) / P(A) = {result.successCount}/{result.conditionOutcomeCount} = {result.conditionalProbability.split(' = ')[1]}</text>
        <text x="32" y="363" className="senior-svg-small">等可能计数仅适用于本演示的随机、等概率、可区分且无放回抽取模型。</text>
        <text x="32" y="387" className="senior-svg-caption">白色边框随播放进度移动 · 当前结果：{ballName(currentOutcome.firstBall)} → {ballName(currentOutcome.secondBall)}</text>
      </svg>
      <div className="senior-animation-readout conditional-probability-readout">
        <span>全空间 Ω<strong>{result.totalOutcomeCount} 个有序结果</strong><strong>每项概率相同</strong></span>
        <span>条件样本空间 A<strong>{result.conditionOutcomeCount} 个结果</strong><strong>P(A) = {result.conditionProbability}</strong></span>
        <span>交集 A∩B<strong>{result.successCount} 个结果</strong><strong>P(A∩B) = {result.intersectionProbability}</strong></span>
        <span>条件概率 P(B|A)<strong>{result.successCount}/{result.conditionOutcomeCount}</strong><strong>{result.conditionalProbability}</strong></span>
      </div>
      <p className="senior-animation-note">给定第一次抽取的颜色后，只在满足条件的有序结果中重新计数。白球/红球数量、随机机制或是否放回一旦改变，样本空间与概率都需重新计算；本动画不把两次无放回抽取当作独立事件。</p>
    </div>
  );
}
