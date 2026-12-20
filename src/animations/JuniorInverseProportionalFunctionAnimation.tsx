import { computeJuniorInverseProportionalFunction } from '../lib/juniorInverseProportionalFunction';
import type { AnimationProps } from './types';

const W = 760;
const H = 620;
const PLOT_LEFT = 72;
const PLOT_RIGHT = 688;
const PLOT_TOP = 74;
const PLOT_BOTTOM = 566;
const CENTER_X = 380;
const CENTER_Y = 320;
const SCALE = 40;

const sx = (value: number) => CENTER_X + value * SCALE;
const sy = (value: number) => CENTER_Y - value * SCALE;

/** Clip to |x|≤6, |y|≤6 and sample each nonzero branch separately. */
export function sampleInverseBranchPath(k: number, sign: 1 | -1): string {
  const minimumX = Math.abs(k) / 6;
  const samples = Array.from(new Set([
    ...Array.from({ length: 121 }, (_, index) => minimumX + index * ((6 - minimumX) / 120)),
    1, 2, 3, 4, 5, 6,
  ])).sort((a, b) => a - b);
  const points = (sign === 1 ? samples : [...samples].reverse()).map((magnitude) => {
    const x = sign * magnitude;
    return `${sx(x).toFixed(3)} ${sy(k / x).toFixed(3)}`;
  });
  return `M ${points.join(' L ')}`;
}

export default function JuniorInverseProportionalFunctionAnimation({ params, progress }: AnimationProps) {
  const k = Number.isSafeInteger(params.k) && params.k !== 0 ? params.k : 2;
  const x = Number.isSafeInteger(params.x) && params.x !== 0 ? params.x : 2;
  const state = computeJuniorInverseProportionalFunction(k, x);
  const pointOpacity = progress > 0.1 ? 1 : 0.25;
  const label = `反比例函数 y=k/x，k=${k}，非零示例点 ${state.pointLabel}，${state.signText}，图像位于${state.branch}象限。坐标轴 x=0 与 y=0 是渐近线；图形不与坐标轴相交。`;
  return <div className="junior-animation-stage junior-inverse-proportional-function-stage" data-testid="junior-inverse-proportional-function-stage" role="region" aria-label="反比例函数图像演示区，可横向滚动查看" tabIndex={0}>
    <svg className="junior-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={label}><title>{label}</title>
      <text x="28" y="28" className="junior-svg-kicker">反比例函数 · y = k/x</text>
      <text x="28" y="52" className="junior-svg-small">k≠0，x≠0；调节有限示例，观察点和两支图像随参数联动</text>
      <rect x="28" y="68" width="704" height="504" rx="10" fill="rgba(255,255,255,.025)" stroke="rgba(190,213,239,.12)" />
      <line x1={PLOT_LEFT} y1={sy(6)} x2={PLOT_RIGHT} y2={sy(6)} stroke="rgba(190,213,239,.12)" /><line x1={PLOT_LEFT} y1={sy(-6)} x2={PLOT_RIGHT} y2={sy(-6)} stroke="rgba(190,213,239,.12)" />
      <line x1={sx(-6)} y1={PLOT_TOP} x2={sx(-6)} y2={PLOT_BOTTOM} stroke="rgba(190,213,239,.12)" /><line x1={sx(6)} y1={PLOT_TOP} x2={sx(6)} y2={PLOT_BOTTOM} stroke="rgba(190,213,239,.12)" />
      <line x1={sx(0)} y1={PLOT_TOP} x2={sx(0)} y2={PLOT_BOTTOM} stroke="#9db1ce" strokeDasharray="6 5" /><line x1={PLOT_LEFT - 6} y1={sy(0)} x2={PLOT_RIGHT + 6} y2={sy(0)} stroke="#9db1ce" strokeDasharray="6 5" />
      <text x="690" y={sy(0)-8} className="junior-svg-small">x</text><text x={sx(0)+8} y="90" className="junior-svg-small">y</text>
      <path data-testid="junior-inverse-proportional-function-branch-positive-x" d={sampleInverseBranchPath(k, 1)} fill="none" stroke="#60a5fa" strokeWidth="5" strokeLinecap="round" />
      <path data-testid="junior-inverse-proportional-function-branch-negative-x" d={sampleInverseBranchPath(k, -1)} fill="none" stroke="#60a5fa" strokeWidth="5" strokeLinecap="round" />
      <circle cx={sx(x)} cy={sy(state.y)} r="7" fill="#fbbf24" opacity={pointOpacity} /><text x={sx(x)+12} y={sy(state.y)-12} className="junior-svg-small">P{state.pointLabel}</text>
      <text x="380" y="600" textAnchor="middle" className="junior-svg-caption">坐标轴 x=0、y=0 是渐近线；图形不与坐标轴相交。进度只控制讲解显示，不是时间。</text>
    </svg>
    <div className="junior-animation-readout" data-testid="junior-inverse-proportional-function-readout"><span>函数<strong>y = {k}/x</strong></span><span>点<strong>{state.pointLabel}</strong></span><span>象限<strong>{state.quadrant}（两支：{state.branch}）</strong></span></div>
    <p className="junior-animation-note">{state.signText}；本控件的 −6 至 6 非零整数是有限示例，不是数学定义域。x=0 不允许，且坐标轴为渐近线。</p>
  </div>;
}
