import { calculateDecimalIntegerDivision } from '../lib/decimalIntegerDivision';
import type { AnimationProps } from './types';

function clamp01(value: number): number {
  return Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));
}

export default function DecimalIntegerDivisionAnimation({ params, progress }: AnimationProps) {
  const result = calculateDecimalIntegerDivision(params);
  const currentProgress = clamp01(progress);
  const showAnswer = currentProgress >= 0.72;
  const stage = currentProgress < 0.2
    ? result.precisionMode === 1 ? '第 1 步：在十分位被除数后补 0，再表示成百分之一份数' : '第 1 步：把被除数表示成百分之一份数'
    : currentProgress < 0.45
      ? '第 2 步：用整数除法求百分位商和余数'
      : currentProgress < 0.72
        ? result.isExactToHundredth ? '第 3 步：余数为零，商到百分位已精确' : '第 3 步：把余数补零，继续看第三位小数'
        : result.isExactToHundredth ? '第 4 步：把百分之一份数还原成小数商' : '第 4 步：根据第三位小数四舍五入到百分位';
  const divisionRemainder = result.remainderHundredths === 0
    ? `${result.dividendHundredths} ÷ ${result.divisor} = ${result.wholeQuotientHundredths} 个百分之一`
    : `${result.dividendHundredths} ÷ ${result.divisor} = ${result.wholeQuotientHundredths} 余 ${result.remainderHundredths} 个百分之一`;
  const extraDigit = result.remainderHundredths === 0
    ? '余数为 0，不需要补零；商到百分位是精确值。'
    : `余数 ${result.remainderHundredths} 补 0：${result.remainderHundredths * 10} ÷ ${result.divisor}，第三位小数是 ${result.thirdDecimalDigit}${result.remainderAfterThousandths === 0 ? '。' : '，后面仍有余数。'}`;
  const finalStep = result.isExactToHundredth
    ? `按百分之一定位小数点：${result.quotientText}`
    : `第三位是 ${result.thirdDecimalDigit}，${result.roundsUp ? '百分位进 1' : '百分位不进位'}，约为 ${result.quotientText}`;
  const resultPrefix = result.isExactToHundredth ? '' : '≈';
  const ariaResult = result.isExactToHundredth ? `等于 ${result.quotientText}` : `约等于 ${result.quotientText}`;
  const dividendDescription = result.precisionMode === 1
    ? `十分位被除数 ${result.dividendText} 补写为 ${result.paddedDividendText}`
    : `两位小数被除数 ${result.dividendText}`;
  const label = `小数除以整数分步模型：${result.dividendText} ÷ ${result.divisor} ${ariaResult}。${dividendDescription}，表示为 ${result.dividendHundredths} 个百分之一；${divisionRemainder}。`;

  return (
    <div className="primary-animation-stage decimal-integer-division-stage">
      <svg className="primary-svg decimal-integer-division-svg" viewBox="0 0 560 360" role="img" aria-label={label}>
        <text x="25" y="27" className="primary-svg-kicker">小数除以整数 · 百分之一整数模型</text>
        <text x="25" y="51" className="primary-svg-small" data-testid="decimal-integer-division-stage">{stage}</text>
        <text x="25" y="81" className="primary-svg-label" data-testid="decimal-integer-division-operation">
          {result.dividendText} ÷ {result.divisor}{showAnswer ? ` ${result.isExactToHundredth ? '=' : '≈'} ${result.quotientText}` : ''}
        </text>

        <text x="25" y="108" className="primary-svg-small">竖式：商与被除数的小数点上下对齐</text>
        <line x1="98" y1="117" x2="98" y2="193" stroke="#6c879b" strokeDasharray="4 4" />
        <text x="54" y="146" className="primary-svg-small" opacity={showAnswer && !result.isExactToHundredth ? 1 : 0} aria-hidden="true">≈</text>
        <text x="85" y="146" className="primary-svg-label decimal-integer-division-number" data-testid="decimal-integer-division-long-quotient">
          {showAnswer ? result.quotientText : '□.□□'}
        </text>
        <path d="M76 153 V193 H250" fill="none" stroke="#91a9bc" strokeWidth="2" />
        <text x="48" y="185" className="primary-svg-label decimal-integer-division-number">{result.divisor}</text>
        <text x="85" y="185" className="primary-svg-label decimal-integer-division-number" data-testid="decimal-integer-division-long-dividend">{result.paddedDividendText}</text>
        <text x="264" y="145" className="primary-svg-small">小数点位置对齐</text>
        <text x="264" y="174" className="primary-svg-small">整除时商精确</text>
        <text x="264" y="195" className="primary-svg-small">有余数时再补 0</text>

        <text x="25" y="230" className="primary-svg-label" data-testid="decimal-integer-division-hundredths-step">
          {result.precisionMode === 1 ? `补零对齐：${result.dividendText} = ${result.paddedDividendText}；百分之一份数：` : '百分之一份数：'}{result.paddedDividendText} = {result.dividendHundredths}/100
        </text>
        <text x="25" y="258" className="primary-svg-label" data-testid="decimal-integer-division-remainder-step">
          整数除法：{divisionRemainder}
        </text>
        <text x="25" y="286" className="primary-svg-label" data-testid="decimal-integer-division-third-digit">
          {extraDigit}
        </text>
        <text x="25" y="314" className="primary-svg-label" data-testid="decimal-integer-division-rounding-step">
          {showAnswer ? finalStep : '最终商将在第 4 步显示'}
        </text>
        <text x="25" y="344" className="primary-svg-caption">十分位输入先补成百分位；参数范围仅作演示，不整除时“≈”表示按百分位舍入。</text>
      </svg>
      <div className="primary-animation-readout decimal-integer-division-readout" data-testid="decimal-integer-division-readout" aria-live="polite">
        <span><small>被除数</small><strong>{result.dividendText}</strong></span>
        <span><small>整数除数</small><strong>{result.divisor}</strong></span>
        <span><small>商（百分位）</small><strong>{resultPrefix}{result.quotientText}</strong></span>
      </div>
      <p className="primary-animation-note">先把被除数写成整数个百分之一，再做整数除法；十分位输入在末尾补一个百分位 0（例如 6.4 写成 6.40）。若有余数，再补零求出第三位小数后按百分位四舍五入。若显示“≈0.00”，只表示舍入结果为 0.00，原商仍可能大于零。</p>
      <span className="sr-only" data-testid="decimal-integer-division-progress">当前步骤：{stage}；{result.dividendText} ÷ {result.divisor} {ariaResult}。</span>
    </div>
  );
}
