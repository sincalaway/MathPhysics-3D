import { computeJuniorRationalMultiplication } from '../lib/juniorRationalMultiplication';
import type { AnimationProps } from './types';

const VIEW_WIDTH = 760;
const VIEW_HEIGHT = 430;
const ORIGIN_X = 380;
const ORIGIN_Y = 210;
const SCALE = 40;

function finiteParameter(value: number | undefined, fallback: number): number {
  return Number.isFinite(value) ? value as number : fallback;
}

function clampProgress(value: number): number {
  return Number.isFinite(value) ? Math.max(0, Math.min(1, value)) : 0;
}

function formatNumber(value: number): string {
  const stable = Math.abs(value) < 0.000001 ? 0 : value;
  if (Number.isInteger(stable)) return String(stable);
  return stable.toFixed(2).replace(/0+$/, '').replace(/\.$/, '');
}

function ruleLabel(signRule: 'same-sign' | 'different-sign' | 'zero-factor'): string {
  if (signRule === 'zero-factor') return '含零因数 → 积为零';
  return signRule === 'same-sign' ? '同号 → 积为正' : '异号 → 积为负';
}

export default function JuniorRationalMultiplicationSignAnimation({ params, progress }: AnimationProps) {
  const a = finiteParameter(params.a, -2);
  const b = finiteParameter(params.b, -3);
  const state = computeJuniorRationalMultiplication(a, b);
  const normalizedProgress = clampProgress(progress);
  const xFor = (value: number) => ORIGIN_X + value * SCALE;
  const yFor = (value: number) => ORIGIN_Y - value * SCALE;
  const aX = xFor(state.a);
  const bY = yFor(state.b);
  const productX = xFor(state.a);
  const productY = yFor(state.b);
  const revealedY = yFor(state.b * normalizedProgress);
  const hasArea = state.a !== 0 && state.b !== 0;
  const color = state.sign === 'negative' ? '#f09c88' : '#70d8c0';
  const displayedMagnitude = state.magnitude * normalizedProgress;
  const rule = ruleLabel(state.signRule);
  const progressPercent = Math.round(normalizedProgress * 100);
  const accessibleLabel = `有理数乘法符号法则：a=${formatNumber(state.a)}，b=${formatNumber(state.b)}；${rule}；绝对值相乘为 ${formatNumber(state.magnitude)}；a×b=${formatNumber(state.product)}。矩形的普通面积非负，乘积符号由两个有向因数的方向组合决定。当前展开普通面积 ${formatNumber(displayedMagnitude)} / ${formatNumber(state.magnitude)}；进度 ${progressPercent}% 只控制面积展开，不表示真实时间。`;
  const fullRectanglePoints = `${ORIGIN_X},${ORIGIN_Y} ${aX},${ORIGIN_Y} ${productX},${productY} ${ORIGIN_X},${bY}`;
  const revealedRectanglePoints = `${ORIGIN_X},${ORIGIN_Y} ${aX},${ORIGIN_Y} ${aX},${revealedY} ${ORIGIN_X},${revealedY}`;
  const stageLabel = !hasArea
    ? '含零因数，乘积为零，没有非零矩形面积'
    : normalizedProgress === 0
      ? '矩形尚未展开'
      : normalizedProgress < 1
        ? `矩形展开中，已展示 ${progressPercent}% 的面积`
        : '矩形已完整展开';

  return (
    <div className="primary-animation-stage junior-rational-multiplication-stage" data-testid="junior-rational-multiplication-stage">
      <svg className="primary-svg junior-rational-multiplication-svg" viewBox={`0 0 ${VIEW_WIDTH} ${VIEW_HEIGHT}`} role="img" aria-label={accessibleLabel}>
        <title>{accessibleLabel}</title>
        <text x="28" y="28" className="primary-svg-kicker">有理数乘法：符号由方向组合决定</text>
        <text x="28" y="51" className="primary-svg-small">横坐标 a，纵坐标 b；矩形边长分别为 |a| 和 |b|</text>
        <text x="730" y="31" textAnchor="end" className="primary-svg-label">{formatNumber(state.a)} × ({formatNumber(state.b)}) = {formatNumber(state.product)}</text>

        {Array.from({ length: 9 }, (_, index) => index - 4).filter((value) => value !== 0).map((value) => {
          const x = xFor(value);
          const y = yFor(value);
          return (
            <g key={value} data-testid="signed-product-grid-tick">
              <line x1={x} y1="52" x2={x} y2="370" stroke="#26384b" strokeWidth="1" />
              <line x1="60" y1={y} x2="700" y2={y} stroke="#26384b" strokeWidth="1" />
              <text x={x} y={ORIGIN_Y + 18} textAnchor="middle" className="primary-svg-caption">{value}</text>
              <text x={ORIGIN_X - 10} y={y + 4} textAnchor="end" className="primary-svg-caption">{value}</text>
            </g>
          );
        })}

        <line x1="60" y1={ORIGIN_Y} x2="700" y2={ORIGIN_Y} stroke="#b1c0cd" strokeWidth="1.8" />
        <path d={`M 700 ${ORIGIN_Y} l -9 -5 v 10 z`} fill="#b1c0cd" />
        <line x1={ORIGIN_X} y1="370" x2={ORIGIN_X} y2="52" stroke="#b1c0cd" strokeWidth="1.8" />
        <path d={`M ${ORIGIN_X} 52 l -5 9 h 10 z`} fill="#b1c0cd" />
        <text x="693" y={ORIGIN_Y - 10} textAnchor="end" className="primary-svg-small">a</text>
        <text x={ORIGIN_X + 10} y="62" className="primary-svg-small">b</text>
        <text x={ORIGIN_X + 8} y={ORIGIN_Y + 17} className="primary-svg-caption">0</text>

        {hasArea && <polygon data-testid="full-product-rectangle" points={fullRectanglePoints} fill="none" stroke={color} strokeWidth="1.6" strokeDasharray={normalizedProgress < 1 ? '6 5' : undefined} opacity="0.85" />}
        {hasArea && normalizedProgress > 0 && <polygon data-testid="revealed-product-area" points={revealedRectanglePoints} fill={color} fillOpacity="0.32" stroke={color} strokeWidth="1.5" />}
        {state.a !== 0 && <line data-testid="first-factor-direction" x1={ORIGIN_X} y1={ORIGIN_Y} x2={aX} y2={ORIGIN_Y} stroke="#a299ff" strokeWidth="4" strokeLinecap="round" />}
        {state.b !== 0 && <line data-testid="second-factor-direction" x1={ORIGIN_X} y1={ORIGIN_Y} x2={ORIGIN_X} y2={bY} stroke="#f0c66f" strokeWidth="4" strokeLinecap="round" />}
        <circle cx={ORIGIN_X} cy={ORIGIN_Y} r="4" fill="#e7edf4" />
        {state.a !== 0 && <circle cx={aX} cy={ORIGIN_Y} r="4" fill="#a299ff" />}
        {state.b !== 0 && <circle cx={ORIGIN_X} cy={bY} r="4" fill="#f0c66f" />}
        {hasArea && <circle data-testid="factor-pair-point" cx={productX} cy={productY} r="6" fill={color} stroke="#101b2a" strokeWidth="2" />}
        <text x={aX + (state.a >= 0 ? 8 : -8)} y={ORIGIN_Y - 9} textAnchor={state.a >= 0 ? 'start' : 'end'} className="primary-svg-small">a={formatNumber(state.a)}</text>
        <text x={ORIGIN_X + 9} y={bY + (state.b >= 0 ? -8 : 17)} className="primary-svg-small">b={formatNumber(state.b)}</text>
        <text x="380" y="408" textAnchor="middle" className="primary-svg-caption">{rule}；普通几何面积始终非负，有符号仅表示乘积方向规则</text>
      </svg>

      <div className="primary-animation-readout" data-testid="junior-rational-multiplication-readout">
        <span>符号判断<strong>{rule}</strong></span>
        <span>绝对值相乘<strong>|a| × |b| = {formatNumber(state.magnitude)}</strong></span>
        <span>乘积<strong>{formatNumber(state.a)} × ({formatNumber(state.b)}) = {formatNumber(state.product)}</strong></span>
        <span>已展示普通面积<strong>{formatNumber(displayedMagnitude)} / {formatNumber(state.magnitude)}</strong></span>
      </div>
      <p className="primary-animation-note" data-testid="junior-rational-multiplication-status">{stageLabel}。普通矩形面积为 |a|×|b|={formatNumber(state.magnitude)}，不会是负面积；乘积正负由两个因数的方向组合决定。进度 {progressPercent}% 只控制矩形面积的显示，不表示真实时间或计算完成度。</p>
    </div>
  );
}
