import { calculateRatio } from '../lib/ratio';
import type { AnimationProps } from './types';

function integerParam(value: number | undefined, fallback: number, min: number, max: number): number {
  const candidate = Number.isFinite(value) ? Math.round(value as number) : fallback;
  return Math.max(min, Math.min(max, candidate));
}

export default function RatioMeaningAnimation({ params, progress }: AnimationProps) {
  const redCount = integerParam(params.redCount, 6, 0, 12);
  const blueCount = integerParam(params.blueCount, 4, 1, 12);
  const result = calculateRatio({ redCount, blueCount });
  const normalizedProgress = Math.max(0, Math.min(1, Number.isFinite(progress) ? progress : 0));
  const showCount = normalizedProgress >= 0.1;
  const showWritten = normalizedProgress >= 0.3;
  const showSimplified = normalizedProgress >= 0.55;
  const showQuotient = normalizedProgress >= 0.78;
  const stage = normalizedProgress < 0.3
    ? '第一步：数一数红球和蓝球'
    : normalizedProgress < 0.55
      ? '第二步：按“红球数 : 蓝球数”写比'
      : normalizedProgress < 0.78
        ? `第三步：两项同除以最大公约数 ${result.greatestCommonDivisor}，得到最简整数比`
        : normalizedProgress < 0.94
          ? '第四步：用红球数 ÷ 蓝球数计算比值'
          : `结果：比值为 ${result.decimalIsExact ? result.decimal : `约 ${result.decimal}`}`;
  const ratioText = `${redCount} : ${blueCount}`;
  const simplifiedRatioText = `${result.simplifiedRed} : ${result.simplifiedBlue}`;
  const simplifiedFractionText = `${result.simplifiedRed}/${result.simplifiedBlue}`;
  const decimalText = result.decimalIsExact ? result.decimal : `≈ ${result.decimal}`;
  const quotientText = result.decimalIsExact
    ? `${redCount} ÷ ${blueCount} = ${simplifiedFractionText} = ${result.decimal}`
    : `${redCount} ÷ ${blueCount} = ${simplifiedFractionText} ≈ ${result.decimal}`;
  const stepData = [
    { id: 'ratio-step-count', title: '数数量', detail: `红球 ${redCount} 个，蓝球 ${blueCount} 个`, visible: showCount },
    { id: 'ratio-step-write', title: '写比', detail: `红球数 : 蓝球数 = ${ratioText}`, visible: showWritten },
    { id: 'ratio-step-simplify', title: '约分', detail: `${ratioText} = ${simplifiedRatioText}`, visible: showSimplified },
    { id: 'ratio-step-quotient', title: '计算比值', detail: quotientText, visible: showQuotient },
  ];
  const accessibleLabel = `比的意义：红球数 ${redCount} 个，蓝球数 ${blueCount} 个；红球数 : 蓝球数 = ${ratioText}，最简整数比为 ${simplifiedRatioText}；比值是红球数 ÷ 蓝球数，${quotientText}；${stage}`;

  return (
    <div className="primary-animation-stage">
      <svg className="primary-svg ratio-meaning-svg" viewBox="0 0 760 430" role="img" aria-label={accessibleLabel}>
        <text x="38" y="30" className="primary-svg-kicker">比的意义 · 同单位计数模型</text>
        <text x="38" y="57" className="primary-svg-small">先数红球和蓝球，再按“红球数 : 蓝球数”写比；比值用红球数 ÷ 蓝球数计算</text>
        <text x="38" y="91" className="primary-svg-label" data-testid="ratio-stage">{stage}</text>

        <g data-testid="ratio-balls" data-visible={showCount ? 'true' : 'false'} style={{ display: showCount ? 'inline' : 'none' }} aria-hidden={!showCount}>
          <text x="45" y="132" className="primary-svg-label">红球</text>
          {Array.from({ length: redCount }, (_, index) => (
            <circle key={`red-${index}`} cx={135 + (index % 6) * 43} cy={125 + Math.floor(index / 6) * 43} r="14" fill="#e97878" stroke="#ffd1d1" strokeWidth="2" />
          ))}
          <text x="420" y="132" className="primary-svg-label">蓝球</text>
          {Array.from({ length: blueCount }, (_, index) => (
            <circle key={`blue-${index}`} cx={510 + (index % 6) * 36} cy={125 + Math.floor(index / 6) * 43} r="14" fill="#70a9e8" stroke="#d4e8ff" strokeWidth="2" />
          ))}
        </g>

        <g data-testid="ratio-step-count" data-visible={stepData[0].visible ? 'true' : 'false'} style={{ display: stepData[0].visible ? 'inline' : 'none' }} aria-hidden={!stepData[0].visible}>
          <rect x="45" y="220" width="670" height="38" rx="8" fill="rgba(255,255,255,.04)" />
          <text x="62" y="245" className="primary-svg-small">数数量：红球 {redCount} 个，蓝球 {blueCount} 个</text>
        </g>
        <g data-testid="ratio-step-write" data-visible={stepData[1].visible ? 'true' : 'false'} style={{ display: stepData[1].visible ? 'inline' : 'none' }} aria-hidden={!stepData[1].visible}>
          <rect x="45" y="267" width="670" height="38" rx="8" fill="rgba(112,216,192,.08)" />
          <text x="62" y="292" className="primary-svg-small">写比：红球数 : 蓝球数 = {ratioText}</text>
        </g>
        <g data-testid="ratio-step-simplify" data-visible={stepData[2].visible ? 'true' : 'false'} style={{ display: stepData[2].visible ? 'inline' : 'none' }} aria-hidden={!stepData[2].visible}>
          <rect x="45" y="314" width="670" height="38" rx="8" fill="rgba(240,198,111,.08)" />
          <text x="62" y="339" className="primary-svg-small">约分：{redCount}÷{result.greatestCommonDivisor} : {blueCount}÷{result.greatestCommonDivisor} = {simplifiedRatioText}（两项同除）</text>
        </g>
        <g data-testid="ratio-step-quotient" data-visible={stepData[3].visible ? 'true' : 'false'} style={{ display: stepData[3].visible ? 'inline' : 'none' }} aria-hidden={!stepData[3].visible}>
          <rect x="45" y="361" width="670" height="38" rx="8" fill="rgba(112,169,232,.1)" />
          <text x="62" y="386" className="primary-svg-small">比值：{quotientText}</text>
        </g>
      </svg>
      <div className="primary-animation-readout" data-testid="ratio-readout" aria-live="polite">
        <span>红球数 : 蓝球数<strong>{ratioText}</strong></span>
        <span>最简整数比<strong>{showSimplified ? simplifiedRatioText : '等待约分'}</strong></span>
        <span>比值（红球数 ÷ 蓝球数）<strong>{showQuotient ? decimalText : '等待计算'}</strong></span>
      </div>
      <p className="primary-animation-note">本模型只演示同一单位下红球与蓝球的正整数/零计数；蓝球数始终为正，避免零后项。一般数学中的“比”不限定为同单位计数。</p>
      <span className="sr-only" data-testid="ratio-meaning-progress">当前步骤：{stage}；{stepData.filter((step) => step.visible).map((step) => `${step.title}：${step.detail}`).join('；')}</span>
    </div>
  );
}
