import { computeJuniorAcuteAngleTrigonometry } from '../lib/juniorAcuteAngleTrigonometry';
import type { AnimationProps } from './types';

const DEFAULT_ANGLE_DEG = 36.87;
const DEFAULT_HYPOTENUSE_CM = 5;
const PIXELS_PER_CM = 30;
const ORIGIN = { x: 76, y: 330 };

function formatLength(value: number): string {
  return value.toFixed(2);
}

function formatRatio(value: number): string {
  return value.toFixed(3);
}

export default function JuniorAcuteAngleTrigonometryAnimation({ params, progress }: AnimationProps) {
  const requestedAngle = params.angleDeg;
  const angleDeg = Number.isFinite(requestedAngle) && requestedAngle >= 15 && requestedAngle <= 75
    ? requestedAngle
    : DEFAULT_ANGLE_DEG;
  const requestedHypotenuse = params.hypotenuseCm;
  const hypotenuseCm = Number.isFinite(requestedHypotenuse) && requestedHypotenuse >= 2 && requestedHypotenuse <= 8
    ? requestedHypotenuse
    : DEFAULT_HYPOTENUSE_CM;
  const state = computeJuniorAcuteAngleTrigonometry(angleDeg, hypotenuseCm);
  const safeProgress = Number.isFinite(progress) ? Math.max(0, Math.min(1, progress)) : 0;
  const step = safeProgress < 1 / 3 ? 1 : safeProgress < 2 / 3 ? 2 : 3;
  const rightX = ORIGIN.x + state.adjacentCm * PIXELS_PER_CM;
  const topY = ORIGIN.y - state.oppositeCm * PIXELS_PER_CM;
  const thetaRadians = angleDeg * Math.PI / 180;
  const arcEndX = ORIGIN.x + 40 * Math.cos(thetaRadians);
  const arcEndY = ORIGIN.y - 40 * Math.sin(thetaRadians);
  const imageLabel = `直角三角形的锐角 θ=${angleDeg.toFixed(2)}°；对边 ${formatLength(state.oppositeCm)} cm，邻边 ${formatLength(state.adjacentCm)} cm，斜边 ${formatLength(state.hypotenuseCm)} cm；sin θ≈${formatRatio(state.sin)}，cos θ≈${formatRatio(state.cos)}，tan θ≈${formatRatio(state.tan)}。`;
  const stepText = step === 1
    ? '第 1 步：先选定锐角 θ；对边和邻边按这个角来命名，斜边始终与直角相对。'
    : step === 2
      ? `第 2 步：sin θ=对边/斜边≈${formatRatio(state.sin)}；cos θ=邻边/斜边≈${formatRatio(state.cos)}；tan θ=对边/邻边≈${formatRatio(state.tan)}。`
      : '第 3 步：固定 θ，把三边按同一倍数缩放时，三个边比不变；改变 θ，边比随之改变。tan θ 也等于 sin θ/cos θ。';

  return (
    <div className="junior-animation-stage junior-acute-angle-trigonometry-stage" data-testid="junior-acute-angle-trigonometry-stage" role="region" aria-label="锐角三角函数演示区，可横向滚动查看" tabIndex={0}>
      <svg className="junior-svg junior-acute-angle-trigonometry-svg" viewBox="0 0 760 410" role="img" aria-label={imageLabel}>
        <title>{imageLabel}</title>
        <text x="24" y="28" className="junior-svg-kicker">锐角三角函数 · 直角三角形边比</text>
        <text x="24" y="49" className="junior-svg-small">以 θ 为参照命名三边；三角形只作示意，长度按当前参数计算</text>

        <path d={`M ${ORIGIN.x} ${ORIGIN.y} L ${rightX} ${ORIGIN.y} L ${rightX} ${topY} Z`} fill="rgba(96,165,250,.08)" stroke="#60a5fa" strokeWidth="3" strokeLinejoin="round" />
        <line x1={ORIGIN.x} y1={ORIGIN.y} x2={rightX} y2={ORIGIN.y} stroke="#60a5fa" strokeWidth="5" />
        <line x1={rightX} y1={ORIGIN.y} x2={rightX} y2={topY} stroke="#fbbf24" strokeWidth="5" />
        <line x1={ORIGIN.x} y1={ORIGIN.y} x2={rightX} y2={topY} stroke="#70d8c0" strokeWidth="5" />
        <path d={`M ${rightX - 14} ${ORIGIN.y} L ${rightX - 14} ${ORIGIN.y - 14} L ${rightX} ${ORIGIN.y - 14}`} fill="none" stroke="#dce7f0" strokeWidth="2" />
        <path d={`M ${ORIGIN.x + 40} ${ORIGIN.y} A 40 40 0 0 0 ${arcEndX} ${arcEndY}`} fill="none" stroke="#f0c66f" strokeWidth="2" />
        <circle cx={ORIGIN.x} cy={ORIGIN.y} r="4" fill="#f0c66f" />
        <text x={ORIGIN.x + 45} y={ORIGIN.y - 8} className="junior-svg-equation">θ={angleDeg.toFixed(2)}°</text>
        <text x={(ORIGIN.x + rightX) / 2} y={ORIGIN.y + 26} textAnchor="middle" className="junior-svg-equation">邻边={formatLength(state.adjacentCm)} cm</text>
        <text x={rightX + 12} y={(ORIGIN.y + topY) / 2} className="junior-svg-equation">对边={formatLength(state.oppositeCm)} cm</text>
        <text x={(ORIGIN.x + rightX) / 2 + 7} y={(ORIGIN.y + topY) / 2 - 14} className="junior-svg-equation">斜边={formatLength(state.hypotenuseCm)} cm</text>
        <text x={ORIGIN.x - 4} y={ORIGIN.y + 22} textAnchor="end" className="junior-svg-caption">所选锐角 θ</text>
        <text x={rightX - 4} y={ORIGIN.y + 20} textAnchor="end" className="junior-svg-caption">90°</text>

        <rect x="412" y="66" width="326" height="292" rx="12" fill="rgba(255,255,255,.025)" stroke="rgba(190,213,239,.18)" />
        <text x="432" y="94" className="junior-svg-caption">三个比值只比较边长，单位相消</text>
        <text x="432" y="125" className="junior-svg-equation">sin θ = 对边 / 斜边</text>
        <text x="432" y="148" className="junior-svg-small">{formatLength(state.oppositeCm)} / {formatLength(state.hypotenuseCm)} ≈ {formatRatio(state.sin)}</text>
        <line x1="432" y1="162" x2="716" y2="162" stroke="rgba(190,213,239,.14)" />
        <text x="432" y="190" className="junior-svg-equation">cos θ = 邻边 / 斜边</text>
        <text x="432" y="213" className="junior-svg-small">{formatLength(state.adjacentCm)} / {formatLength(state.hypotenuseCm)} ≈ {formatRatio(state.cos)}</text>
        <line x1="432" y1="227" x2="716" y2="227" stroke="rgba(190,213,239,.14)" />
        <text x="432" y="255" className="junior-svg-equation">tan θ = 对边 / 邻边</text>
        <text x="432" y="278" className="junior-svg-small">{formatLength(state.oppositeCm)} / {formatLength(state.adjacentCm)} ≈ {formatRatio(state.tan)}</text>
        <line x1="432" y1="292" x2="716" y2="292" stroke="rgba(190,213,239,.14)" />
        <text x="432" y="319" className="junior-svg-caption">同角三角形同比缩放，三个边比不变</text>
        <text x="432" y="341" className="junior-svg-small">tan θ = sin θ / cos θ</text>
        <text x="24" y="390" className="junior-svg-caption">调整斜边只改变整体大小；调整 θ 会改变对边、邻边与斜边的比值</text>
      </svg>
      <div className="junior-animation-readout" data-testid="junior-acute-angle-trigonometry-readout">
        <span>正弦<strong>sin θ ≈ {formatRatio(state.sin)}</strong></span>
        <span>余弦<strong>cos θ ≈ {formatRatio(state.cos)}</strong></span>
        <span>正切<strong>tan θ ≈ {formatRatio(state.tan)}</strong></span>
      </div>
      <p className="junior-animation-note" data-testid="junior-acute-angle-trigonometry-step">{stepText}</p>
      <p className="junior-animation-note">数学角度范围为 0°&lt;θ&lt;90°；滑块只展示 15°–75° 与 2–8 cm 的有限例子。进度只切换讲解步骤，不表示真实时间。</p>
    </div>
  );
}
