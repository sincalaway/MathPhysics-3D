import { calculateFourthTermProportion } from '../lib/proportion';
import type { AnimationProps } from './types';

function boundedInteger(value: number | undefined, fallback: number): number {
  const number = Number.isFinite(value) ? Math.round(value as number) : fallback;
  return Math.max(1, Math.min(99, number));
}

function clamp01(value: number): number {
  return Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));
}

export default function ProportionAnimation({ params, progress }: AnimationProps) {
  const a = boundedInteger(params.a, 3);
  const b = boundedInteger(params.b, 5);
  const c = boundedInteger(params.c, 6);
  const result = calculateFourthTermProportion({ a, b, c });
  const currentProgress = clamp01(progress);
  const showTerms = currentProgress >= 0.18;
  const showCrossProducts = currentProgress >= 0.42;
  const showSubstitution = currentProgress >= 0.68;
  const showSolution = currentProgress >= 0.9;
  const xResult = result.xDenominator === 1
    ? result.xText
    : `${result.xText} ${result.decimalIsExact ? '=' : '≈'} ${result.decimalText}`;
  const stage = currentProgress < 0.18
    ? '第 1 步：观察两个相等的比'
    : currentProgress < 0.42
      ? '第 2 步：找出外项和内项'
      : currentProgress < 0.68
        ? '第 3 步：外项积等于内项积'
        : currentProgress < 0.9
          ? '第 4 步：把已知数代入交叉乘积'
          : '第 5 步：两边同除以 a，求出 x';
  const accessibleLabel = `解比例 ${a}:${b}=${c}:x；外项是 ${a} 和 x，内项是 ${b} 和 ${c}；交叉相乘得到 ${a}×x=${b}×${c}=${result.innerProduct}；所以 x=${result.innerProduct}÷${a}=${xResult}。${stage}`;
  const steps = [
    { id: 'proportion-step-identify', label: '两个相等的比', value: `${a}:${b} = ${c}:x`, visible: true },
    { id: 'proportion-step-terms', label: '外项积 = 内项积', value: `${a} × x = ${b} × ${c}`, visible: showCrossProducts },
    { id: 'proportion-step-substitute', label: '代入已知数', value: `${a} × x = ${result.innerProduct}`, visible: showSubstitution },
    { id: 'proportion-step-solve', label: '解得 x', value: xResult, visible: showSolution },
  ];

  return (
    <div className="primary-animation-stage proportion-stage">
      <svg className="primary-svg proportion-svg" viewBox="0 0 760 330" role="img" aria-label={accessibleLabel}>
        <text x="38" y="30" className="primary-svg-kicker">比例的基本性质 · 解比例</text>
        <text x="38" y="58" className="primary-svg-small" data-testid="proportion-stage">{stage}</text>
        <rect x="70" y="87" width="620" height="76" rx="12" className="proportion-equation-card" />
        <text x="380" y="138" textAnchor="middle" className="proportion-equation" data-testid="proportion-equation">
          <tspan className="proportion-outer">{a}</tspan><tspan> : </tspan><tspan className="proportion-inner">{b}</tspan><tspan> = </tspan><tspan className="proportion-inner">{c}</tspan><tspan> : </tspan><tspan className="proportion-unknown">x</tspan>
        </text>
        <g data-testid="proportion-term-guides" data-visible={showTerms ? 'true' : 'false'} aria-hidden={!showTerms}>
          <path d="M 190 166 Q 380 237 570 166" className="proportion-cross-line proportion-cross-line--outer" />
          <path d="M 305 166 Q 380 225 455 166" className="proportion-cross-line proportion-cross-line--inner" />
          <text x="380" y="203" textAnchor="middle" className="proportion-guide-label">外项 a、x；内项 b、c</text>
        </g>
        <g data-testid="proportion-cross-product" data-visible={showCrossProducts ? 'true' : 'false'} aria-hidden={!showCrossProducts}>
          <rect x="92" y="227" width="576" height="44" rx="8" className="proportion-result-card" />
          <text x="380" y="255" textAnchor="middle" className="proportion-calculation">a × x = b × c　→　{a} × x = {b} × {c}</text>
        </g>
        {showSolution && (
          <text x="380" y="307" textAnchor="middle" className="proportion-solution" data-testid="proportion-solution">x = {result.xText}{result.xDenominator === 1 ? '' : result.decimalIsExact ? ` = ${result.decimalText}` : ` ≈ ${result.decimalText}`}</text>
        )}
      </svg>
      <div className="primary-animation-readout proportion-readout" aria-live="polite">
        {steps.map((step) => (
          <span key={step.id} data-testid={step.id} data-visible={step.visible ? 'true' : 'false'}>
            {step.label}<strong>{step.visible ? step.value : '等待演示'}</strong>
          </span>
        ))}
      </div>
      <p className="primary-animation-note">本演示只取 1–99 的正整数作输入，并求解 a:b=c:x；这是交互范围，不是比例性质的一般限制。无限小数保留精确分数，六位小数仅作近似显示。</p>
    </div>
  );
}
