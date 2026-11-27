import type { AnimationProps } from './types';

const format = (value: number) => Number.isInteger(value) ? String(value) : Number(value.toFixed(2)).toString();

type EquationStage = {
  left: string;
  right: string;
  title: string;
  explanation: string;
};

export default function LinearEquationAnimation({ params, progress }: AnimationProps) {
  const coefficient = params.coefficient ?? 2;
  const addend = params.addend ?? 3;
  const rightSide = params.rightSide ?? 11;
  const solution = (rightSide - addend) / coefficient;
  const stages: EquationStage[] = [
    { left: `${format(coefficient)}x + ${format(addend)}`, right: format(rightSide), title: '原方程', explanation: '等式两边相等，像平衡的天平。' },
    { left: `${format(coefficient)}x`, right: `${format(rightSide)} − ${format(addend)}`, title: '两边同时减去 b', explanation: `${format(coefficient)}x + ${format(addend)} − ${format(addend)} = ${format(rightSide)} − ${format(addend)}` },
    { left: 'x', right: `(${format(rightSide)} − ${format(addend)}) ÷ ${format(coefficient)}`, title: '两边同时除以 a', explanation: `x = (${format(rightSide)} − ${format(addend)}) ÷ ${format(coefficient)} = ${format(solution)}` },
    { left: 'x', right: format(solution), title: '得到解并代回检验', explanation: `${format(coefficient)} × ${format(solution)} + ${format(addend)} = ${format(rightSide)}` },
  ];
  const stageIndex = progress < 0.24 ? 0 : progress < 0.51 ? 1 : progress < 0.78 ? 2 : 3;
  const stage = stages[stageIndex];
  const ariaLabel = `方程 ${format(coefficient)}x 加 ${format(addend)} 等于 ${format(rightSide)}；${stage.title}；得到 x 等于 ${format(solution)}`;

  return (
    <div className="junior-animation-stage equation-animation-stage">
      <svg className="junior-svg equation-svg" viewBox="0 0 720 270" role="img" aria-label={ariaLabel}>
        <text x="360" y="30" textAnchor="middle" className="junior-svg-kicker">等式两边同时进行相同运算，平衡关系保持不变</text>
        <line x1="150" y1="113" x2="570" y2="113" className="equation-beam" />
        <path d="M360 113 L327 191 L393 191 Z" className="equation-pivot" />
        <line x1="225" y1="113" x2="225" y2="145" className="equation-hanger" />
        <line x1="495" y1="113" x2="495" y2="145" className="equation-hanger" />
        <path d="M165 145 Q225 186 285 145" className="equation-pan" />
        <path d="M435 145 Q495 186 555 145" className="equation-pan" />
        <rect x="165" y="62" width="120" height="38" rx="8" className="equation-token equation-token--left" />
        <rect x="435" y="62" width="120" height="38" rx="8" className="equation-token equation-token--right" />
        <text x="225" y="87" textAnchor="middle" className="junior-svg-equation">{stage.left}</text>
        <text x="495" y="87" textAnchor="middle" className="junior-svg-equation">{stage.right}</text>
        <text x="360" y="231" textAnchor="middle" className="junior-svg-step">{stage.title}</text>
        <text x="360" y="254" textAnchor="middle" className="junior-svg-caption">{stage.explanation}</text>
      </svg>
      <div className="junior-animation-readout" aria-live="polite">
        <span>当前步骤<strong>{stageIndex + 1} / 4 · {stage.title}</strong></span>
        <span>求得的解<strong>x = {format(solution)}</strong></span>
        <span>原方程检验<strong>{format(coefficient)} × {format(solution)} + {format(addend)} = {format(rightSide)}</strong></span>
      </div>
      <p className="junior-animation-note">减去常数项和除以系数都必须同时作用于等式两边；系数 a 不为 0。</p>
    </div>
  );
}
