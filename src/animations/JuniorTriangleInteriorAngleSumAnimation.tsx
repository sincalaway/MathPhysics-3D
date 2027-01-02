import type { AnimationProps } from './types';
import { getTriangleInteriorAngles, getTriangleVertices } from './juniorTriangleInteriorAngleSum';

const DEFAULT_ALPHA = 50;
const DEFAULT_BETA = 60;
const MIN_ALPHA = 30;
const MAX_ALPHA = 70;
const MIN_BETA = 30;
const MAX_BETA = 60;
const SVG_WIDTH = 990;
const SVG_HEIGHT = 440;
const A_ORIGIN = { x: 95, y: 365 };
const BASE_LENGTH = 280;

function safeParameter(value: number | undefined, min: number, max: number, fallback: number): number {
  return Number.isFinite(value) && value! >= min && value! <= max ? value! : fallback;
}

function pointAtScreen(cx: number, cy: number, radius: number, degrees: number) {
  const radians = degrees * Math.PI / 180;
  return { x: cx + radius * Math.cos(radians), y: cy + radius * Math.sin(radians) };
}

function angleArc(cx: number, cy: number, radius: number, startDegrees: number, endDegrees: number, sweep: 0 | 1): string {
  const start = pointAtScreen(cx, cy, radius, startDegrees);
  const end = pointAtScreen(cx, cy, radius, endDegrees);
  return `M ${start.x} ${start.y} A ${radius} ${radius} 0 0 ${sweep} ${end.x} ${end.y}`;
}

function formatDegrees(value: number): string {
  return `${Number.isInteger(value) ? value : value.toFixed(1)}°`;
}

export default function JuniorTriangleInteriorAngleSumAnimation({ params, progress }: AnimationProps) {
  const alpha = safeParameter(params.alpha, MIN_ALPHA, MAX_ALPHA, DEFAULT_ALPHA);
  const beta = safeParameter(params.beta, MIN_BETA, MAX_BETA, DEFAULT_BETA);
  const angles = getTriangleInteriorAngles(alpha, beta) ?? { alpha: DEFAULT_ALPHA, beta: DEFAULT_BETA, gamma: 70 };
  const points = getTriangleVertices(alpha, beta, BASE_LENGTH, A_ORIGIN)
    ?? getTriangleVertices(DEFAULT_ALPHA, DEFAULT_BETA, BASE_LENGTH, A_ORIGIN)!;
  const safeProgress = Number.isFinite(progress) ? Math.max(0, Math.min(1, progress)) : 0;
  const step = Math.min(3, Math.floor(safeProgress * 4));
  const stepTexts = [
    '第 1 步：△ABC 的内角分别记为 α、β、γ。',
    '第 2 步：过顶点 C 作直线 ℓ，使 ℓ ∥ AB。',
    '第 3 步：由平行线截线角关系，辅助角 α′=α、β′=β。',
    `第 4 步：平角代入得 α + β + γ = ${formatDegrees(angles.alpha + angles.beta + angles.gamma)}。`,
  ];
  const proofLines = [
    ['对象：非退化 △ABC', '三个内角为正'],
    ['辅助线：过 C 作 ℓ ∥ AB', 'AC、BC 作截线'],
    ['平行线角：α′=α、β′=β', `当前 γ=${formatDegrees(angles.gamma)}`],
    ['平角：α′+γ+β′=180°', '代入得 α+β+γ=180°'],
  ];
  const alphaLabel = pointAtScreen(points.a.x, points.a.y, 58, -angles.alpha / 2);
  const betaLabel = pointAtScreen(points.b.x, points.b.y, 58, 180 + angles.beta / 2);
  const gammaLabel = pointAtScreen(points.c.x, points.c.y, 66, (angles.beta + 180 - angles.alpha) / 2);
  const alphaPrimeLabel = pointAtScreen(points.c.x, points.c.y, 83, 180 - angles.alpha / 2);
  const betaPrimeLabel = pointAtScreen(points.c.x, points.c.y, 82, angles.beta / 2);
  const highlighted = step >= 2;
  const imageLabel = `非退化三角形 △ABC 的内角分别为 ${formatDegrees(angles.alpha)}、${formatDegrees(angles.beta)}、${formatDegrees(angles.gamma)}，三角形内角和为 180°。`;

  return (
    <div
      className="junior-animation-stage junior-triangle-interior-angle-sum-stage"
      data-testid="junior-triangle-interior-angle-sum-stage"
      role="region"
      aria-label="三角形内角和演示区，可横向滚动查看；聚焦后可使用方向键"
      tabIndex={0}
      style={{ width: '100%', minWidth: 0, overflowX: 'auto', overscrollBehaviorInline: 'contain' }}
      onKeyDown={(event) => {
        if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
          event.preventDefault();
          event.currentTarget.scrollBy({ left: event.key === 'ArrowRight' ? 120 : -120, behavior: 'auto' });
        }
      }}
    >
      <svg
        className="junior-svg junior-triangle-interior-angle-sum-svg"
        viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
        role="img"
        aria-label={imageLabel}
        style={{ display: 'block', minWidth: SVG_WIDTH }}
      >
        <title>{imageLabel}</title>
        <text x="24" y="27" className="junior-svg-kicker">三角形内角和 · 平行线辅助证明</text>
        <text x="24" y="49" className="junior-svg-small">辅助角关系只用于证明，结论仅为三角形内角和</text>

        <line x1={points.c.x - 220} y1={points.c.y} x2={points.c.x + 220} y2={points.c.y} stroke="#8db4d0" strokeWidth="2.5" />
        <line x1={points.a.x} y1={points.a.y} x2={points.b.x} y2={points.b.y} stroke="#d8e9f3" strokeWidth="3" />
        <path d={`M ${points.a.x + 60} ${points.a.y - 8} l 9 8 -9 8 M ${points.c.x + 150} ${points.c.y - 8} l 9 8 -9 8`} fill="none" stroke="#8db4d0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <polygon points={`${points.a.x},${points.a.y} ${points.c.x},${points.c.y} ${points.b.x},${points.b.y}`} fill="#70d8c0" opacity="0.1" />
        <line x1={points.a.x} y1={points.a.y} x2={points.c.x} y2={points.c.y} stroke="#9fb7c8" strokeWidth="3" />
        <line x1={points.c.x} y1={points.c.y} x2={points.b.x} y2={points.b.y} stroke="#9fb7c8" strokeWidth="3" />

        <path d={angleArc(points.a.x, points.a.y, 42, 0, -angles.alpha, 0)} fill="none" stroke="#70d8c0" strokeWidth={highlighted ? 4 : 3} strokeLinecap="round" />
        <path d={angleArc(points.b.x, points.b.y, 42, 180, 180 + angles.beta, 1)} fill="none" stroke="#70d8c0" strokeWidth={highlighted ? 4 : 3} strokeLinecap="round" />
        <path d={angleArc(points.c.x, points.c.y, 45, angles.beta, 180 - angles.alpha, 1)} fill="none" stroke="#f6c45b" strokeWidth="4" strokeLinecap="round" />
        <path d={angleArc(points.c.x, points.c.y, 62, 180, 180 - angles.alpha, 0)} fill="none" stroke={highlighted ? '#70d8c0' : '#8095a8'} strokeWidth={highlighted ? 3.5 : 2} strokeDasharray={highlighted ? undefined : '5 5'} strokeLinecap="round" />
        <path d={angleArc(points.c.x, points.c.y, 62, 0, angles.beta, 1)} fill="none" stroke={highlighted ? '#70d8c0' : '#8095a8'} strokeWidth={highlighted ? 3.5 : 2} strokeDasharray={highlighted ? undefined : '5 5'} strokeLinecap="round" />
        {[points.a, points.b, points.c].map((point) => <circle key={`${point.x}-${point.y}`} cx={point.x} cy={point.y} r="4" fill="#70d8c0" />)}

        <text x={points.a.x - 13} y={points.a.y + 24} className="junior-svg-label">A</text>
        <text x={points.b.x + 9} y={points.b.y + 24} className="junior-svg-label">B</text>
        <text x={points.c.x + 9} y={points.c.y + 20} className="junior-svg-label">C</text>
        <text x={points.c.x + 176} y={points.c.y - 10} className="junior-svg-small">ℓ</text>
        <text x={alphaLabel.x} y={alphaLabel.y + 4} textAnchor="middle" className="junior-svg-equation" fill="#70d8c0">α</text>
        <text x={betaLabel.x} y={betaLabel.y + 4} textAnchor="middle" className="junior-svg-equation" fill="#70d8c0">β</text>
        <text x={gammaLabel.x} y={gammaLabel.y + 4} textAnchor="middle" className="junior-svg-equation" fill="#f6c45b">γ</text>
        <text x={alphaPrimeLabel.x} y={alphaPrimeLabel.y + 4} textAnchor="middle" className="junior-svg-small" fill={highlighted ? '#70d8c0' : '#8b9eac'}>α′</text>
        <text x={betaPrimeLabel.x} y={betaPrimeLabel.y + 4} textAnchor="middle" className="junior-svg-small" fill={highlighted ? '#70d8c0' : '#8b9eac'}>β′</text>

        <text x="625" y="50" className="junior-svg-small">辅助线 ℓ ∥ AB</text>
        <text x="625" y="76" className="junior-svg-caption">三角形内角和</text>
        <text x="625" y="112" className="junior-svg-equation">α + β + γ = 180°</text>
        <text x="625" y="146" className="junior-svg-small">α={formatDegrees(angles.alpha)}，β={formatDegrees(angles.beta)}</text>
        <text x="625" y="175" className="junior-svg-small">γ = 180° − α − β = {formatDegrees(angles.gamma)}</text>
        <line x1="625" y1="199" x2="951" y2="199" stroke="rgba(190,213,239,.18)" />
        <text x="625" y="230" className="junior-svg-caption">证明步骤 {step + 1}/4</text>
        {proofLines[step].map((line, index) => (
          <text key={line} x="625" y={267 + index * 25} className="junior-svg-small">{line}</text>
        ))}
        <text x="625" y="340" className="junior-svg-small">当前内角：{formatDegrees(angles.alpha)}、{formatDegrees(angles.beta)}、{formatDegrees(angles.gamma)}</text>
        <text x="625" y="374" className="junior-svg-equation">三角形内角和恒为 180°</text>
        <text x="485" y="414" textAnchor="middle" className="junior-svg-small">{stepTexts[step]}</text>
      </svg>
      <div className="junior-animation-readout" data-testid="junior-triangle-interior-angle-sum-readout">
        <span>m(∠A)<strong>{formatDegrees(angles.alpha)}</strong></span>
        <span>m(∠B)<strong>{formatDegrees(angles.beta)}</strong></span>
        <span>m(∠C)<strong>{formatDegrees(angles.gamma)}</strong></span>
        <span>内角和<strong>{formatDegrees(angles.alpha + angles.beta + angles.gamma)}</strong></span>
      </div>
      <p className="junior-animation-note" data-testid="junior-triangle-interior-angle-sum-step">{stepTexts[step]}</p>
      <p className="junior-animation-note">进度只切换平行线辅助证明的讲解步骤，不表示真实时间；滑块范围仅用于显示非退化三角形示例。</p>
    </div>
  );
}
