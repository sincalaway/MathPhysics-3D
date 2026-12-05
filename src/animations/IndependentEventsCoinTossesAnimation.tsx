import { independentFairCoinTossModel } from '../lib/independentCoinTosses';
import type { AnimationProps } from './types';

const clampProgress = (value: number) => Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));

export default function IndependentEventsCoinTossesAnimation({ progress }: AnimationProps) {
  const result = independentFairCoinTossModel();
  const currentIndex = Math.min(result.totalOutcomeCount - 1, Math.floor(clampProgress(progress) * result.totalOutcomeCount));
  const currentOutcome = result.sampleSpace[currentIndex];
  const currentName = `${currentOutcome.first}${currentOutcome.second}`;
  const eventA = `{${result.eventA.join(', ')}}`;
  const eventB = `{${result.eventB.join(', ')}}`;
  const intersection = `{${result.intersection.join(', ')}}`;
  const accessibleLabel = `两次相互独立的公平硬币投掷。样本空间为 HH、HT、TH、TT，四个有序结果各有概率四分之一。A 表示第一次为正面，A=${eventA}，P(A)=${result.probabilityA}；B 表示第二次为正面，B=${eventB}，P(B)=${result.probabilityB}；交集 A∩B=${intersection}，P(A∩B)=${result.probabilityIntersection}。${result.probabilityProduct}，因此独立判据成立；P(B|A)=${result.conditionalProbabilityBGivenA}。当前浏览结果 ${currentName}`;

  return (
    <div className="senior-animation-stage independent-coin-stage" role="region" aria-label="两次公平硬币投掷的独立事件动画，可横向滚动查看；聚焦后使用左右方向键" tabIndex={0} data-testid="independent-coin-stage" data-current-outcome={currentName}>
      <svg className="senior-svg independent-coin-svg" viewBox="0 0 720 430" role="img" aria-label={accessibleLabel}>
        <text x="32" y="32" className="senior-svg-kicker">两次公平硬币投掷 · 保留先后顺序</text>
        <text x="32" y="55" className="senior-svg-small">行 = 第一次结果　·　列 = 第二次结果　·　金色 = A∩B　·　青绿 = 仅 A　·　蓝色 = 仅 B</text>
        <text x="435" y="82" textAnchor="middle" className="senior-svg-label">第二次投掷</text>
        <text x="340" y="105" textAnchor="middle" className="senior-svg-small">H（正面）</text>
        <text x="530" y="105" textAnchor="middle" className="senior-svg-small">T（反面）</text>
        <text x="81" y="196" textAnchor="middle" className="senior-svg-label">第一次</text>
        <text x="146" y="166" textAnchor="middle" className="senior-svg-small">H</text>
        <text x="146" y="266" textAnchor="middle" className="senior-svg-small">T</text>
        {result.sampleSpace.map((outcome, index) => {
          const row = Math.floor(index / 2);
          const column = index % 2;
          const x = 235 + column * 190;
          const y = 122 + row * 100;
          const isCurrent = index === currentIndex;
          const fill = outcome.inIntersection ? '#765626' : outcome.inA ? '#18534d' : outcome.inB ? '#293c68' : '#25354a';
          const stroke = outcome.inIntersection ? '#f0c66f' : outcome.inA ? '#70d8c0' : outcome.inB ? '#a299ff' : '#8291a2';
          const category = outcome.inIntersection ? 'A∩B' : outcome.inA ? '仅 A' : outcome.inB ? '仅 B' : 'A、B 均不发生';
          return (
            <g key={outcome.id} data-outcome={outcome.id} data-in-a={outcome.inA} data-in-b={outcome.inB} data-intersection={outcome.inIntersection}>
              <rect x={x} y={y} width="170" height="82" rx="12" fill={fill} stroke={isCurrent ? '#ffffff' : stroke} strokeWidth={isCurrent ? 4 : 2} />
              <text x={x + 85} y={y + 34} textAnchor="middle" className="senior-svg-label">{outcome.id}</text>
              <text x={x + 85} y={y + 59} textAnchor="middle" className="senior-svg-small">{category}</text>
            </g>
          );
        })}
        <text x="32" y="342" className="senior-svg-label">A={eventA}　·　B={eventB}　·　A∩B={intersection}</text>
        <text x="32" y="369" className="senior-svg-label">P(A∩B) = {result.probabilityIntersection} = {result.probabilityProduct}</text>
        <text x="32" y="396" className="senior-svg-small">白边随进度浏览结果 · 当前：{currentName} · 理论模型，不是实测频率</text>
      </svg>
      <div className="senior-animation-readout independent-coin-readout">
        <span>样本空间 Ω<strong>{result.totalOutcomeCount} 个有序结果</strong><strong>每项概率 1/4</strong></span>
        <span>事件概率<strong>P(A) = {result.probabilityA}</strong><strong>P(B) = {result.probabilityB}</strong></span>
        <span>交集概率<strong>P(A∩B) = {result.probabilityIntersection}</strong><strong>交集 {intersection}</strong></span>
        <span>独立性检验<strong>{result.probabilityProduct}</strong><strong>{result.independent ? '与 P(A∩B) 相等' : '与 P(A∩B) 不相等'}</strong></span>
      </div>
      <p className="senior-animation-note">在本模型中，P(B|A) = {result.conditionalProbabilityBGivenA} = P(B)。公平性与两次投掷相互独立是前提；真实硬币可能有偏，实际投掷也可能受环境影响，本动画不测量或验证这些因素。</p>
    </div>
  );
}
