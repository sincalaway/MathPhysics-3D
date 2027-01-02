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

function angleArc(cx: number, cy: number, radius: number, startDegrees: number, endDegrees: number): string {
  const start = pointAtScreen(cx, cy, radius, startDegrees);
  const end = pointAtScreen(cx, cy, radius, endDegrees);
  return `M ${start.x} ${start.y} A ${radius} ${radius} 0 0 0 ${end.x} ${end.y}`;
}

function formatDegrees(value: number): string {
  return `${Number.isInteger(value) ? value : value.toFixed(1)}°`;
}

export default function JuniorCorrespondingAnglesEqualAnimation({ params, progress }: AnimationProps) {
  const angle = validAngle(params.angle);
  const angleRadians = angle * Math.PI / 180;
  const lineAngle = 180 - angle;
  const lineAngleRadians = lineAngle * Math.PI / 180;
  const q = { x: P.x - (LOWER_Y - UPPER_Y) / Math.tan(angleRadians), y: LOWER_Y };
  const direction = { x: Math.cos(lineAngleRadians), y: Math.sin(lineAngleRadians) };
  const lineStart = { x: P.x - direction.x * 80, y: P.y - direction.y * 80 };
  const lineEnd = { x: q.x + direction.x * 80, y: q.y + direction.y * 80 };
  const safeProgress = Number.isFinite(progress) ? Math.max(0, Math.min(1, progress)) : 0;
  const step = Math.min(3, Math.floor(safeProgress * 4));
  const stepTexts = [
    '第 1 步：ℓ₁ 与 ℓ₂ 平行，截线 t 分别交于 P、Q。',
    '第 2 步：∠BPR 与 ∠DQP 在两个交点处于相同相对位置。',
    '第 3 步：这两个角是一对同位角；一个在平行线外、一个在平行线内。',
    `第 4 步：平行线被截线所截，同位角相等；当前 θ=${formatDegrees(angle)}。`,
  ];
  const labelA = pointAtScreen(P.x, P.y, 63, 360 - angle / 2);
  const labelB = pointAtScreen(q.x, q.y, 63, 360 - angle / 2);
  const highlight = step >= 1;
  const imageLabel = `两条平行线 ℓ₁、ℓ₂ 被截线 t 所截；同位角 ∠BPR 与 ∠DQP 相等，均为 ${formatDegrees(angle)}。`;
  const proofLines = [
    '条件：ℓ₁ ∥ ℓ₂，截线 t 交于 P、Q',
    '位置：两角在交点处相对位置相同',
    '关系：一角在外、一角在内',
    `结论：m(∠BPR)=m(∠DQP)=${formatDegrees(angle)}`,
  ];

  return (
    <div
      className="junior-animation-stage junior-corresponding-angles-equal-stage"
      data-testid="junior-corresponding-angles-equal-stage"
      role="region"
      aria-label="平行线同位角相等演示区，可横向滚动查看；聚焦后可使用方向键"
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
        className="junior-svg junior-corresponding-angles-equal-svg"
        viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
        role="img"
        aria-label={imageLabel}
        style={{ display: 'block', minWidth: SVG_WIDTH }}
      >
        <title>{imageLabel}</title>
        <text x="28" y="28" className="junior-svg-kicker">平行线与截线 · 同位角相等</text>
        <text x="28" y="51" className="junior-svg-small">只标出一对在交点处具有相同相对位置的同位角</text>

        <rect x={LINE_LEFT} y={UPPER_Y} width={LINE_RIGHT - LINE_LEFT} height={LOWER_Y - UPPER_Y} fill="#17324a" opacity="0.22" />
        <line x1={LINE_LEFT} y1={UPPER_Y} x2={LINE_RIGHT} y2={UPPER_Y} stroke="#d8e9f3" strokeWidth="3" />
        <line x1={LINE_LEFT} y1={LOWER_Y} x2={LINE_RIGHT} y2={LOWER_Y} stroke="#d8e9f3" strokeWidth="3" />
        <line x1={lineStart.x} y1={lineStart.y} x2={lineEnd.x} y2={lineEnd.y} stroke="#93a8ba" strokeWidth="2.5" />
        <path d="M 135 123 l 9 7 -9 7 M 135 273 l 9 7 -9 7" fill="none" stroke="#8db4d0" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />

        <path d={angleArc(P.x, P.y, 43, 360 - angle, 0)} fill="none" stroke={highlight ? '#70d8c0' : '#a7b8c7'} strokeWidth={highlight ? 5 : 3} strokeLinecap="round" />
        <path d={angleArc(q.x, q.y, 43, 360 - angle, 0)} fill="none" stroke={highlight ? '#70d8c0' : '#a7b8c7'} strokeWidth={highlight ? 5 : 3} strokeLinecap="round" />
        <circle cx={P.x} cy={P.y} r="4" fill="#70d8c0" />
        <circle cx={q.x} cy={q.y} r="4" fill="#70d8c0" />

        <text x="49" y={UPPER_Y - 9} className="junior-svg-label">A</text>
        <text x={P.x + 11} y={P.y - 10} className="junior-svg-label">P</text>
        <text x={LINE_RIGHT - 3} y={UPPER_Y - 9} textAnchor="end" className="junior-svg-label">B</text>
        <text x="49" y={LOWER_Y - 9} className="junior-svg-label">C</text>
        <text x={q.x + 11} y={q.y + 20} className="junior-svg-label">Q</text>
        <text x={LINE_RIGHT - 3} y={LOWER_Y - 9} textAnchor="end" className="junior-svg-label">D</text>
        <text x={lineStart.x + 5} y={lineStart.y - 7} className="junior-svg-label">R</text>
        <text x={lineEnd.x - 12} y={lineEnd.y + 18} className="junior-svg-label">S</text>
        <text x={LINE_RIGHT + 4} y={UPPER_Y + 5} className="junior-svg-label">ℓ₁</text>
        <text x={LINE_RIGHT + 4} y={LOWER_Y + 5} className="junior-svg-label">ℓ₂</text>
        <text x="155" y="211" className="junior-svg-small">ℓ₁ ∥ ℓ₂</text>
        <text x={(P.x + q.x) / 2 + 10} y={(P.y + q.y) / 2 - 9} className="junior-svg-small">t</text>
        <text x={labelA.x} y={labelA.y + 4} textAnchor="middle" className="junior-svg-equation" fill="#70d8c0">α</text>
        <text x={labelB.x} y={labelB.y + 4} textAnchor="middle" className="junior-svg-equation" fill="#70d8c0">β</text>

        <text x="750" y="95" className="junior-svg-caption">同位角定理</text>
        <text x="750" y="132" className="junior-svg-equation">m(∠BPR) = m(∠DQP)</text>
        <text x="750" y="168" className="junior-svg-small">两个交点处的相对位置相同</text>
        <line x1="750" y1="191" x2="995" y2="191" stroke="rgba(190,213,239,.18)" />
        <text x="750" y="225" className="junior-svg-caption">讲解步骤 {step + 1}/4</text>
        <text x="750" y="261" className="junior-svg-small">{proofLines[step]}</text>
        <text x="750" y="302" className="junior-svg-equation">θ = {formatDegrees(angle)}</text>
        <text x="750" y="337" className="junior-svg-small">∠BPR = ∠DQP = θ</text>
        <text x="510" y="408" textAnchor="middle" className="junior-svg-small">{stepTexts[step]}</text>
      </svg>
      <div className="junior-animation-readout" data-testid="junior-corresponding-angles-equal-readout">
        <span>m(∠BPR)<strong>{formatDegrees(angle)}</strong></span>
        <span>m(∠DQP)<strong>{formatDegrees(angle)}</strong></span>
        <span>两角关系<strong>同位角相等</strong></span>
      </div>
      <p className="junior-animation-note" data-testid="junior-corresponding-angles-equal-step">{stepTexts[step]}</p>
      <p className="junior-animation-note">滑块角度只展示一对同位角相等的示例；本专题不延伸到逆命题、其他截线角关系或综合角追踪。进度只切换讲解步骤，不表示真实时间。</p>
    </div>
  );
}
