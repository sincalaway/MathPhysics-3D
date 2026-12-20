import {
  computeJuniorLinearSystemElimination,
  getJuniorLinearSystemEliminationStep,
} from '../lib/juniorLinearSystemElimination';
import type { AnimationProps } from './types';

const VIEW_WIDTH = 760;
const VIEW_HEIGHT = 350;

function boundedInteger(value: number | undefined, fallback: number, minimum: number, maximum: number): number {
  if (!Number.isSafeInteger(value) || (value as number) < minimum || (value as number) > maximum) return fallback;
  return value as number;
}

function integerText(value: number): string {
  return value < 0 ? `−${Math.abs(value)}` : String(value);
}

function coefficientY(value: number): string {
  return value === 1 ? 'y' : `${value}y`;
}

export default function JuniorLinearSystemEliminationAnimation({ params, progress }: AnimationProps) {
  const a = boundedInteger(params.a, 2, 1, 4);
  const k = boundedInteger(params.k, 2, 1, 4);
  const u = boundedInteger(params.u, 7, -6, 12);
  const v = boundedInteger(params.v, 6, -6, 12);
  const state = computeJuniorLinearSystemElimination(a, k, u, v);
  const step = getJuniorLinearSystemEliminationStep(progress);
  const multiplier = k;
  const remainingCoefficient = a * k + 1;
  const remainingConstant = k * u + v;
  const backSubstitution = `y = ${integerText(u)} − ${a}×(${state.x.label}) = ${state.y.label}`;

  const rows = step.index === 0
    ? [
        { label: '第一式', equation: state.firstEquation, tone: 'normal' },
        { label: '第二式', equation: state.secondEquation, tone: 'normal' },
      ]
    : step.index === 1
      ? [
          { label: `第一式两边同乘 k=${multiplier}`, equation: state.multipliedFirstEquation, tone: 'accent' },
          { label: '第二式', equation: state.secondEquation, tone: 'normal' },
        ]
      : step.index === 2
        ? [
            { label: '第一式 × k', equation: state.multipliedFirstEquation, tone: 'accent' },
            { label: '+ 第二式', equation: state.secondEquation, tone: 'normal' },
            { label: 'y 项相消', equation: `${coefficientY(k)} − ${coefficientY(k)} = 0`, tone: 'cancel' },
            { label: '相加得', equation: state.eliminatedEquation, tone: 'result' },
          ]
        : step.index === 3
          ? [
              { label: '消元结果', equation: state.eliminatedEquation, tone: 'normal' },
              { label: `两边同除以 ${remainingCoefficient}`, equation: `x = ${integerText(remainingConstant)}/${remainingCoefficient} = ${state.x.label}`, tone: 'result' },
            ]
          : step.index === 4
            ? [
                { label: '代回第一式', equation: `${a}×(${state.x.label}) + y = ${integerText(u)}`, tone: 'normal' },
                { label: '解出 y', equation: backSubstitution, tone: 'result' },
              ]
            : step.index === 5
              ? [
                  { label: '解', equation: `x = ${state.x.label}，y = ${state.y.label}`, tone: 'normal' },
                  { label: '有序对', equation: state.orderedPair, tone: 'result' },
                ]
              : [
                  { label: '代入第一式', equation: state.firstCheck, tone: 'normal' },
                  { label: '代入第二式', equation: state.secondCheck, tone: 'normal' },
                  { label: '检验结果', equation: state.checksPass ? '两式均成立 ✓' : '检验未通过 ✗', tone: state.checksPass ? 'result' : 'warning' },
                ];

  const explanation = step.index === 0
    ? '先把两条方程作为一个方程组观察；本例每组参数都有唯一解。'
    : step.index === 1
      ? `第一式两边及每一项同乘 ${multiplier}，让 y 的系数变成 +${coefficientY(k)}。`
      : step.index === 2
        ? `逐项相加后 +${coefficientY(k)} 与 −${coefficientY(k)} 抵消，得到只含 x 的方程。`
        : step.index === 3
          ? `因为 ${remainingCoefficient}≠0，两边同除以它，得到 x=${state.x.label}。`
          : step.index === 4
            ? '把 x 的值代回原方程，解出另一个未知数 y。'
            : step.index === 5
              ? '按 (x, y) 的顺序写出解，不交换坐标位置。'
              : '分别把有序对代入原来的两条方程，核对左右两边相等。';
  const accessibleLabel = `二元一次方程组消元法演示：第 ${step.index + 1} 步，共 7 步，${step.title}。原方程组 ${state.firstEquation}，${state.secondEquation}。${explanation} 当前解为 ${state.orderedPair}。讲解进度 ${Math.round(step.progress * 100)}%，只切换步骤，不表示真实时间。`;

  return (
    <div
      className="junior-animation-stage junior-linear-system-elimination-stage"
      data-testid="junior-linear-system-elimination-stage"
      role="region"
      aria-label="二元一次方程组消元法演示区，可横向滚动查看"
      tabIndex={0}
    >
      <svg className="junior-svg junior-linear-system-elimination-svg" viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`} role="img" aria-label={accessibleLabel}>
        <title>{accessibleLabel}</title>
        <text x="28" y="29" className="junior-svg-kicker">二元一次方程组 · 相加消元</text>
        <text x="28" y="53" className="junior-svg-small">先让一个未知数的系数互为相反数，再将两式相加</text>
        <rect x="28" y="70" width="704" height="215" rx="10" fill="rgba(255,255,255,.025)" stroke="rgba(190,213,239,.12)" />
        <text x="48" y="98" className="junior-svg-step">第 {step.index + 1} 步 · {step.title}</text>
        {rows.map((row, index) => (
          <g key={`${row.label}-${row.equation}`} className={`junior-linear-system-row junior-linear-system-row--${row.tone}`}>
            <text x="52" y={132 + index * 36} className="junior-svg-small">{row.label}</text>
            <text
              x="260"
              y={132 + index * 36}
              className={`junior-svg-equation junior-linear-system-equation junior-linear-system-equation--${row.tone}`}
              data-testid="junior-linear-system-elimination-line"
            >
              {row.equation}
            </text>
          </g>
        ))}
        <text x="380" y="316" textAnchor="middle" className="junior-svg-caption">{explanation}</text>
        <text x="380" y="338" textAnchor="middle" className="junior-svg-small">参数范围：a、k 为 1–4 的正整数；u、v 为 −6–12 的整数</text>
      </svg>
      <div className="junior-animation-readout" data-testid="junior-linear-system-elimination-readout">
        <span>原方程组<strong>{state.firstEquation}；{state.secondEquation}</strong></span>
        <span>相加消元<strong>{state.eliminatedEquation}</strong></span>
        <span>有序对<strong>{state.orderedPair}</strong></span>
      </div>
      <p className="junior-animation-note" data-testid="junior-linear-system-elimination-status">{explanation} 默认示例：{state.orderedPair}；进度只切换七个讲解步骤，不代表真实时间。</p>
    </div>
  );
}
