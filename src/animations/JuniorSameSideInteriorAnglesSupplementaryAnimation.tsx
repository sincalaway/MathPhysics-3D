import type { AnimationProps } from './types';

const DEFAULT_ANGLE = 60;
const MIN_ANGLE = 30;
const MAX_ANGLE = 150;
const P = { x: 370, y: 130 };
const UPPER_Y = 130;
const LOWER_Y = 280;
const LINE_LEFT = 40;
const LINE_RIGHT = 700;
const SVG_WIDTH = 1030;
const SVG_HEIGHT = 440;

function validAngle(value: number): number {
  return Number.isFinite(value) && value >= MIN_ANGLE && value <= MAX_ANGLE ? value : DEFAULT_ANGLE;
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

export default function JuniorSameSideInteriorAnglesSupplementaryAnimation({ params, progress }: AnimationProps) {
  const angle = validAngle(params.angle);
  const supplement = 180 - angle;
  const lineAngle = (180 - angle) * Math.PI / 180;
  const q = { x: P.x - (LOWER_Y - UPPER_Y) / Math.tan(angle * Math.PI / 180), y: LOWER_Y };
  const direction = { x: Math.cos(lineAngle), y: Math.sin(lineAngle) };
  const lineStart = { x: P.x - direction.x * 80, y: P.y - direction.y * 80 };
  const lineEnd = { x: q.x + direction.x * 80, y: q.y + direction.y * 80 };
  const safeProgress = Number.isFinite(progress) ? Math.max(0, Math.min(1, progress)) : 0;
  const step = Math.min(3, Math.floor(safeProgress * 4));
  const stepTexts = [
    '第 1 步：ℓ₁ ∥ ℓ₂；截线 t 分别交于 P、Q。',
    '第 2 步：∠APQ 与 ∠BQP 都在两平行线之间，且位于截线 t 同一侧。',
    '第 3 步：PQ、PD 是反向射线；辅助角 ∠APD 与 ∠BQP 为对应角。',
    `第 4 步：同旁内角互补；当前 ${formatDegrees(angle)} + ${formatDegrees(supplement)} = 180°。`,
  ];
  const proofLines = [
    ['条件：ℓ₁ ∥ ℓ₂', '截线 t 交于 P、Q'],
    ['位置：两角都在两线之间', '并位于截线同一侧'],
    ['平角：α + ∠APD = 180°', '辅助对应角：∠APD = β'],
    ['结论：α + β = 180°', 'θ + (180°−θ) = 180°'],
  ];
  const alphaLabel = pointAtScreen(P.x, P.y, 76, 180 - angle / 2);
  const betaMiddle = 180 + supplement / 2;
  const betaLabel = pointAtScreen(q.x, q.y, 69, betaMiddle);
  const auxiliaryLabel = pointAtScreen(P.x, P.y, 78, betaMiddle);
  const highlight = step >= 1;
  const imageLabel = `两条平行线 ℓ₁、ℓ₂ 被截线 t 所截；同旁内角 ∠APQ 为 ${formatDegrees(angle)}，∠BQP 为 ${formatDegrees(supplement)}，两角和为 180°。`;

  return (
    <div
      className="junior-animation-stage junior-same-side-interior-angles-supplementary-stage"
      data-testid="junior-same-side-interior-angles-supplementary-stage"
      role="region"
      aria-label="平行线同旁内角互补演示区，可横向滚动查看；聚焦后可使用方向键"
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
        className="junior-svg junior-same-side-interior-angles-supplementary-svg"
        viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
        role="img"
        aria-label={imageLabel}
        style={{ display: 'block', minWidth: SVG_WIDTH }}
      >
        <title>{imageLabel}</title>
        <text x="28" y="28" className="junior-svg-kicker">平行线与截线 · 同旁内角互补</text>
        <text x="28" y="51" className="junior-svg-small">只展示两线之间、截线同一侧的一对同旁内角</text>

        <rect x={LINE_LEFT} y={UPPER_Y} width={LINE_RIGHT - LINE_LEFT} height={LOWER_Y - UPPER_Y} fill="#17324a" opacity="0.22" />
        <line x1={LINE_LEFT} y1={UPPER_Y} x2={LINE_RIGHT} y2={UPPER_Y} stroke="#d8e9f3" strokeWidth="3" />
        <line x1={LINE_LEFT} y1={LOWER_Y} x2={LINE_RIGHT} y2={LOWER_Y} stroke="#d8e9f3" strokeWidth="3" />
        <line x1={lineStart.x} y1={lineStart.y} x2={lineEnd.x} y2={lineEnd.y} stroke="#93a8ba" strokeWidth="2.5" />
        <path d="M 135 123 l 9 7 -9 7 M 135 273 l 9 7 -9 7" fill="none" stroke="#8db4d0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

        <path d={angleArc(P.x, P.y, 43, 180, 180 - angle, 0)} fill="none" stroke={highlight ? '#70d8c0' : '#a7b8c7'} strokeWidth={highlight ? 5 : 3} strokeLinecap="round" />
        <path d={angleArc(q.x, q.y, 43, 180, 360 - angle, 1)} fill="none" stroke={highlight ? '#70d8c0' : '#a7b8c7'} strokeWidth={highlight ? 5 : 3} strokeLinecap="round" />
        <path d={angleArc(P.x, P.y, 58, 180, 360 - angle, 1)} fill="none" stroke={step >= 2 ? '#f6c45b' : '#8095a8'} strokeWidth={step >= 2 ? 4 : 2} strokeDasharray={step >= 2 ? undefined : '5 5'} strokeLinecap="round" />
        <circle cx={P.x} cy={P.y} r="4" fill="#70d8c0" />
        <circle cx={q.x} cy={q.y} r="4" fill="#70d8c0" />

        <text x="49" y={UPPER_Y - 9} className="junior-svg-label">A</text>
        <text x={P.x + 11} y={P.y - 10} className="junior-svg-label">P</text>
        <text x={LINE_RIGHT - 3} y={UPPER_Y - 9} textAnchor="end" className="junior-svg-label">E</text>
        <text x="49" y={LOWER_Y - 9} className="junior-svg-label">B</text>
        <text x={q.x + 11} y={q.y + 20} className="junior-svg-label">Q</text>
        <text x={LINE_RIGHT - 3} y={LOWER_Y - 9} textAnchor="end" className="junior-svg-label">F</text>
        <text x={lineStart.x + 5} y={lineStart.y - 7} className="junior-svg-label">D</text>
        <text x={lineEnd.x - 12} y={lineEnd.y + 18} className="junior-svg-label">C</text>
        <text x={LINE_RIGHT + 4} y={UPPER_Y + 5} className="junior-svg-label">ℓ₁</text>
        <text x={LINE_RIGHT + 4} y={LOWER_Y + 5} className="junior-svg-label">ℓ₂</text>
        <text x="155" y="211" className="junior-svg-small">ℓ₁ ∥ ℓ₂</text>
        <text x={(P.x + q.x) / 2 + 10} y={(P.y + q.y) / 2 - 9} className="junior-svg-small">t</text>
        <text x={alphaLabel.x} y={alphaLabel.y + 4} textAnchor="middle" className="junior-svg-equation" fill="#70d8c0">α</text>
        <text x={betaLabel.x} y={betaLabel.y + 4} textAnchor="middle" className="junior-svg-equation" fill="#70d8c0">β</text>
        <text x={auxiliaryLabel.x} y={auxiliaryLabel.y + 4} textAnchor="middle" className="junior-svg-small" fill="#f6c45b">β′</text>

        <text x="750" y="82" className="junior-svg-caption">同旁内角互补</text>
        <text x="750" y="117" className="junior-svg-equation">m(∠APQ)+m(∠BQP)=180°</text>
        <text x="750" y="153" className="junior-svg-small">辅助：m(∠APD)=m(∠BQP)</text>
        <line x1="750" y1="177" x2="1005" y2="177" stroke="rgba(190,213,239,.18)" />
        <text x="750" y="210" className="junior-svg-caption">讲解步骤 {step + 1}/4</text>
        {proofLines[step].map((line, index) => (
          <text key={line} x="750" y={247 + index * 25} className="junior-svg-small">{line}</text>
        ))}
        <text x="750" y="316" className="junior-svg-equation">θ = {formatDegrees(angle)}</text>
        <text x="750" y="349" className="junior-svg-small">另一角 = {formatDegrees(supplement)}</text>
        <text x="510" y="414" textAnchor="middle" className="junior-svg-small">{stepTexts[step]}</text>
      </svg>
      <div className="junior-animation-readout" data-testid="junior-same-side-interior-angles-supplementary-readout">
        <span>m(∠APQ)<strong>{formatDegrees(angle)}</strong></span>
        <span>m(∠BQP)<strong>{formatDegrees(supplement)}</strong></span>
        <span>两角和<strong>180°</strong></span>
      </div>
      <p className="junior-animation-note" data-testid="junior-same-side-interior-angles-supplementary-step">{stepTexts[step]}</p>
      <p className="junior-animation-note">角度滑块只展示同旁内角互补的数值示例；证明中的对应角仅作辅助，不扩展为独立教学。进度只切换讲解步骤，不表示真实时间。</p>
    </div>
  );
}
