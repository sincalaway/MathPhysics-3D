import type { AnimationProps } from './types';

const DEFAULT_ANGLE = 60;
const MIN_ANGLE = 30;
const MAX_ANGLE = 150;
const CX = 205;
const CY = 215;
const RAY_LENGTH = 145;
const SVG_WIDTH = 820;
const SVG_HEIGHT = 430;

function validAngle(value: number): number {
  return Number.isFinite(value) && value >= MIN_ANGLE && value <= MAX_ANGLE ? value : DEFAULT_ANGLE;
}

function pointAt(degrees: number, radius: number) {
  const radians = degrees * Math.PI / 180;
  return { x: CX + radius * Math.cos(radians), y: CY - radius * Math.sin(radians) };
}

function arcPath(startDegrees: number, endDegrees: number, radius: number): string {
  const start = pointAt(startDegrees, radius);
  const end = pointAt(endDegrees, radius);
  return `M ${start.x} ${start.y} A ${radius} ${radius} 0 0 0 ${end.x} ${end.y}`;
}

function formatDegrees(value: number): string {
  return `${Number.isInteger(value) ? value : value.toFixed(1)}°`;
}

export default function JuniorVerticalAnglesEqualAnimation({ params, progress }: AnimationProps) {
  const angle = validAngle(params.angle);
  const adjacent = 180 - angle;
  const safeProgress = Number.isFinite(progress) ? Math.max(0, Math.min(1, progress)) : 0;
  const step = Math.min(4, Math.floor(safeProgress * 5));
  const stepTexts = [
    '第 1 步：两条直线 AC 与 BD 相交于 O；两组对顶角分别是 ∠AOB 与 ∠COD、∠BOC 与 ∠DOA。',
    '第 2 步：m(∠AOB)+m(∠BOC)=180°，m(∠BOC)+m(∠COD)=180°。',
    '第 3 步：两式减去共同的 m(∠BOC)，得到 m(∠AOB)=m(∠COD)。',
    '第 4 步：m(∠AOB)+m(∠BOC)=180°，m(∠AOB)+m(∠DOA)=180°。',
    '第 5 步：两式减去共同的 m(∠AOB)，得到 m(∠BOC)=m(∠DOA)。',
  ];
  const pointA = pointAt(180, RAY_LENGTH);
  const pointB = pointAt(angle, RAY_LENGTH);
  const pointC = pointAt(0, RAY_LENGTH);
  const pointD = pointAt(angle + 180, RAY_LENGTH);
  const angleLabelRadius = 78;
  const labelBOC = pointAt(angle / 2, angleLabelRadius);
  const labelAOB = pointAt((angle + 180) / 2, angleLabelRadius);
  const labelCOD = pointAt((angle - 180) / 2, angleLabelRadius);
  const labelDOA = pointAt(180 + angle / 2, angleLabelRadius);
  const imageLabel = `两条直线 AC、BD 交于 O。对顶角 ∠BOC=∠DOA=${formatDegrees(angle)}；另一组对顶角 ∠AOB=∠COD=${formatDegrees(adjacent)}。逐步用两组平角关系证明两组对顶角分别相等。`;

  const proofLines = step === 0
    ? ['∠AOB 与 ∠COD 是一组对顶角', '∠BOC 与 ∠DOA 是另一组对顶角']
    : step === 1
      ? ['m(∠AOB)+m(∠BOC)=180°', 'm(∠BOC)+m(∠COD)=180°']
      : step === 2
        ? ['共同角：m(∠BOC)', '相减后：m(∠AOB)=m(∠COD)']
        : step === 3
          ? ['m(∠AOB)+m(∠BOC)=180°', 'm(∠AOB)+m(∠DOA)=180°']
          : ['共同角：m(∠AOB)', '相减后：m(∠BOC)=m(∠DOA)'];

  return (
    <div
      className="junior-animation-stage junior-vertical-angles-equal-stage"
      data-testid="junior-vertical-angles-equal-stage"
      role="region"
      aria-label="对顶角相等演示区，可横向滚动查看；聚焦后可使用方向键"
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
        className="junior-svg junior-vertical-angles-equal-svg"
        viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
        role="img"
        aria-label={imageLabel}
        style={{ display: 'block', minWidth: SVG_WIDTH }}
      >
        <title>{imageLabel}</title>
        <text x="28" y="28" className="junior-svg-kicker">对顶角相等 · 两条直线相交</text>
        <text x="28" y="51" className="junior-svg-small">每组角的相等性由两组平角关系相减得到</text>

        <line x1={pointA.x} y1={pointA.y} x2={pointC.x} y2={pointC.y} stroke="#d8e9f3" strokeWidth="2.5" />
        <line x1={pointB.x} y1={pointB.y} x2={pointD.x} y2={pointD.y} stroke="#d8e9f3" strokeWidth="2.5" />
        <path d={arcPath(0, angle, 38)} fill="none" stroke="#70d8c0" strokeWidth="4" strokeLinecap="round" />
        <path d={arcPath(180, 180 + angle, 38)} fill="none" stroke="#70d8c0" strokeWidth="4" strokeLinecap="round" />
        <path d={arcPath(angle, 180, 48)} fill="none" stroke="#f0c66f" strokeWidth="4" strokeLinecap="round" />
        <path d={arcPath(angle - 180, 0, 48)} fill="none" stroke="#f0c66f" strokeWidth="4" strokeLinecap="round" />

        <circle cx={CX} cy={CY} r="5" fill="#70d8c0" />
        <text x={pointA.x - 12} y={pointA.y + 5} textAnchor="end" className="junior-svg-label">A</text>
        <text x={pointB.x + (pointB.x >= CX ? 12 : -12)} y={pointB.y - 8} textAnchor={pointB.x >= CX ? 'start' : 'end'} className="junior-svg-label">B</text>
        <text x={pointC.x + 12} y={pointC.y + 5} textAnchor="start" className="junior-svg-label">C</text>
        <text x={pointD.x + (pointD.x >= CX ? 12 : -12)} y={pointD.y + 17} textAnchor={pointD.x >= CX ? 'start' : 'end'} className="junior-svg-label">D</text>
        <text x={CX + 10} y={CY + 21} className="junior-svg-label">O</text>

        <text x={labelBOC.x} y={labelBOC.y + 5} textAnchor="middle" className="junior-svg-small" fill="#70d8c0">θ</text>
        <text x={labelAOB.x} y={labelAOB.y + 5} textAnchor="middle" className="junior-svg-small" fill="#f0c66f">180°−θ</text>
        <text x={labelCOD.x} y={labelCOD.y + 5} textAnchor="middle" className="junior-svg-small" fill="#f0c66f">180°−θ</text>
        <text x={labelDOA.x} y={labelDOA.y + 5} textAnchor="middle" className="junior-svg-small" fill="#70d8c0">θ</text>

        <text x="440" y="93" className="junior-svg-caption">两组对顶角</text>
        <text x="440" y="132" className="junior-svg-equation">∠BOC = ∠DOA = θ = {formatDegrees(angle)}</text>
        <text x="440" y="166" className="junior-svg-equation">∠AOB = ∠COD = 180°−θ = {formatDegrees(adjacent)}</text>
        <line x1="440" y1="188" x2="785" y2="188" stroke="rgba(190,213,239,.18)" />
        <text x="440" y="220" className="junior-svg-caption">证明步骤 {step + 1}/5</text>
        <text x="440" y="254" className="junior-svg-small">{proofLines[0]}</text>
        <text x="440" y="282" className="junior-svg-small">{proofLines[1]}</text>
        <text x="410" y="400" textAnchor="middle" className="junior-svg-small">{stepTexts[step]}</text>
      </svg>
      <div className="junior-animation-readout" data-testid="junior-vertical-angles-equal-readout">
        <span>∠BOC<strong>{formatDegrees(angle)}</strong></span>
        <span>对顶角 ∠DOA<strong>{formatDegrees(angle)}</strong></span>
        <span>∠AOB<strong>{formatDegrees(adjacent)}</strong></span>
        <span>对顶角 ∠COD<strong>{formatDegrees(adjacent)}</strong></span>
      </div>
      <p className="junior-animation-note" data-testid="junior-vertical-angles-equal-step">{stepTexts[step]}</p>
      <p className="junior-animation-note">角度滑块只改变有限示例，不改变定理。这里只证明相交两直线形成的两组对顶角相等；不展开平行线角关系或综合角追踪。进度只切换讲解步骤，不表示真实时间。</p>
    </div>
  );
}
