import { computeJuniorParallelogramOppositeSides } from '../lib/juniorParallelogramOppositeSides';
import type { Point2D } from '../lib/juniorParallelogramOppositeSides';
import type { AnimationProps } from './types';

const SVG_WIDTH = 880;
const SVG_HEIGHT = 470;
const ORIGIN = { x: 60, y: 345 };
const SCALE = 42;

function validParameter(value: number, min: number, max: number, fallback: number): number {
  return Number.isFinite(value) && value >= min && value <= max ? value : fallback;
}

function formatNumber(value: number): string {
  return value.toFixed(2).replace(/\.00$/, '').replace(/(\.\d)0$/, '$1');
}

function screenPoint(point: Point2D): Point2D {
  return { x: ORIGIN.x + point.x * SCALE, y: ORIGIN.y - point.y * SCALE };
}

function pointList(points: Point2D[]): string {
  return points.map(({ x, y }) => `${x},${y}`).join(' ');
}

function angleArcPath(vertex: Point2D, first: Point2D, second: Point2D, radius = 22): string {
  const startAngle = Math.atan2(first.y - vertex.y, first.x - vertex.x);
  const endAngle = Math.atan2(second.y - vertex.y, second.x - vertex.x);
  const start = { x: vertex.x + radius * Math.cos(startAngle), y: vertex.y + radius * Math.sin(startAngle) };
  const end = { x: vertex.x + radius * Math.cos(endAngle), y: vertex.y + radius * Math.sin(endAngle) };
  const cross = (first.x - vertex.x) * (second.y - vertex.y) - (first.y - vertex.y) * (second.x - vertex.x);
  const sweep = cross >= 0 ? 1 : 0;
  return `M ${start.x} ${start.y} A ${radius} ${radius} 0 0 ${sweep} ${end.x} ${end.y}`;
}

export default function JuniorParallelogramOppositeSidesAnimation({ params, progress }: AnimationProps) {
  const width = validParameter(params.width, 3, 6, 5);
  const height = validParameter(params.height, 2, 4, 4);
  const shear = validParameter(params.shear, -2, 2, 1);
  const state = computeJuniorParallelogramOppositeSides(width, height, shear);
  const A = screenPoint(state.vertices.A);
  const B = screenPoint(state.vertices.B);
  const C = screenPoint(state.vertices.C);
  const D = screenPoint(state.vertices.D);
  const safeProgress = Number.isFinite(progress) ? Math.max(0, Math.min(1, progress)) : 0;
  const step = safeProgress < 1 / 3 ? 1 : safeProgress < 2 / 3 ? 2 : 3;
  const showDiagonal = step >= 2;
  const showProof = step === 3;
  const stepText = step === 1
    ? '第 1 步：平行四边形的定义给出 AB∥CD、AD∥BC。'
    : step === 2
      ? '第 2 步：作对角线 BD；两组内错角分别相等，且 BD 是公共边。'
      : '第 3 步：由两组角和夹边 BD 按 ASA 得 △ABD≅△CDB，因此 AB=CD、AD=CB。';
  const imageLabel = `平行四边形 ABCD：AB 平行 CD，AD 平行 BC。${showDiagonal ? '辅助对角线 BD 形成 △ABD 与 △CDB；∠ABD=∠CDB，∠ADB=∠CBD，且 BD 为公共边。' : ''}${showProof ? '按 ASA 两三角形全等，所以 AB=CD 且 AD=BC。' : ''}当前第 ${step} 步；示意边长 AB=CD=${formatNumber(state.sideAB)}，AD=BC=${formatNumber(state.sideAD)}。`;
  const labels = [
    { name: 'A', point: A, dx: -19, dy: 20 },
    { name: 'B', point: B, dx: 10, dy: 20 },
    { name: 'C', point: C, dx: 10, dy: -8 },
    { name: 'D', point: D, dx: -19, dy: -8 },
  ];

  return (
    <div
      className="junior-animation-stage junior-parallelogram-opposite-sides-stage"
      data-testid="junior-parallelogram-opposite-sides-stage"
      role="region"
      aria-label="平行四边形对边相等证明演示区，可横向滚动查看；聚焦后可使用方向键"
      tabIndex={0}
      onKeyDown={(event) => {
        const scrollAmount = event.key === 'ArrowRight' ? 48 : event.key === 'ArrowLeft' ? -48 : 0;
        if (scrollAmount !== 0) {
          event.preventDefault();
          event.currentTarget.scrollLeft += scrollAmount;
        }
      }}
      style={{ width: '100%', minWidth: 0, overflowX: 'auto', overscrollBehaviorInline: 'contain' }}
    >
      <svg
        className="junior-svg junior-parallelogram-opposite-sides-svg"
        viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
        role="img"
        aria-label={imageLabel}
        style={{ display: 'block', minWidth: SVG_WIDTH }}
      >
        <title>{imageLabel}</title>
        <text x="24" y="28" className="junior-svg-kicker">四边形 · 平行四边形的对边相等</text>
        <text x="24" y="51" className="junior-svg-small">对角线 BD 把图形分成 △ABD 与 △CDB</text>

        {showProof && <>
          <polygon points={pointList([A, B, D])} fill="rgba(112,216,192,.12)" stroke="none" />
          <polygon points={pointList([C, D, B])} fill="rgba(162,153,255,.12)" stroke="none" />
        </>}
        <polygon points={pointList([A, B, C, D])} fill="rgba(96,165,250,.035)" stroke="#d8e9f3" strokeWidth="3" strokeLinejoin="round" />
        {showDiagonal && <line data-testid="junior-parallelogram-opposite-sides-diagonal" x1={B.x} y1={B.y} x2={D.x} y2={D.y} stroke="#f0c66f" strokeWidth="2.8" strokeDasharray="8 5" />}
        {showDiagonal && <>
          <path d={angleArcPath(B, A, D)} fill="none" stroke="#70d8c0" strokeWidth="3" />
          <path d={angleArcPath(D, C, B)} fill="none" stroke="#70d8c0" strokeWidth="3" />
          <path d={angleArcPath(D, A, B)} fill="none" stroke="#a299ff" strokeWidth="3" />
          <path d={angleArcPath(B, C, D)} fill="none" stroke="#a299ff" strokeWidth="3" />
        </>}
        {showProof && <>
          <path d={`M ${(A.x + B.x) / 2} ${A.y - 8} l 0 16 M ${(C.x + D.x) / 2} ${C.y - 8} l 0 16`} stroke="#fff0bd" strokeWidth="2.4" />
          <path d={`M ${(A.x + D.x) / 2 - 8} ${(A.y + D.y) / 2 - 7} l 16 10 M ${(B.x + C.x) / 2 - 8} ${(B.y + C.y) / 2 - 7} l 16 10`} stroke="#e3dfff" strokeWidth="2.4" />
        </>}
        {labels.map(({ name, point, dx, dy }) => <g key={name}>
          <circle cx={point.x} cy={point.y} r="5.5" fill="#70d8c0" stroke="#112033" strokeWidth="1.8" />
          <text x={point.x + dx} y={point.y + dy} className="junior-svg-label">{name}</text>
        </g>)}

        <text x={(A.x + B.x) / 2} y={A.y + 28} textAnchor="middle" className="junior-svg-small">AB = {formatNumber(state.sideAB)}</text>
        <text x={(C.x + D.x) / 2} y={C.y - 17} textAnchor="middle" className="junior-svg-small">CD = {formatNumber(state.sideCD)}</text>
        <text x={(A.x + D.x) / 2 - 30} y={(A.y + D.y) / 2} className="junior-svg-small">AD</text>
        <text x={(B.x + C.x) / 2 + 12} y={(B.y + C.y) / 2} className="junior-svg-small">BC</text>
        {showDiagonal && <text x={(B.x + D.x) / 2 + 8} y={(B.y + D.y) / 2 - 7} className="junior-svg-small">BD（公共边）</text>}

        <text x="520" y="92" className="junior-svg-caption">当前证明</text>
        <text x="520" y="126" className="junior-svg-equation">AB ∥ CD，AD ∥ BC</text>
        <line x1="520" y1="148" x2="850" y2="148" stroke="rgba(190,213,239,.18)" />
        {step === 1 ? <>
          <text x="520" y="183" className="junior-svg-small">平行四边形定义：</text>
          <text x="520" y="211" className="junior-svg-small">两组对边分别平行。</text>
        </> : <>
          <text x="520" y="180" className="junior-svg-small">AB∥CD：∠ABD = ∠CDB</text>
          <text x="520" y="210" className="junior-svg-small">AD∥BC：∠ADB = ∠CBD</text>
          <text x="520" y="240" className="junior-svg-small">BD = DB（公共边）</text>
        </>}
        {showProof && <>
          <text x="520" y="282" className="junior-svg-equation">△ABD ≅ △CDB（ASA）</text>
          <text x="520" y="322" className="junior-svg-equation">AB = CD</text>
          <text x="520" y="354" className="junior-svg-equation">AD = BC</text>
        </>}
        <text x="520" y="408" className="junior-svg-small">示意长度 AB=CD={formatNumber(state.sideAB)}</text>
        <text x="520" y="434" className="junior-svg-small">示意长度 AD=BC={formatNumber(state.sideAD)}</text>
        <text x="435" y="462" textAnchor="middle" className="junior-svg-step">{stepText}</text>
      </svg>
      <div className="junior-animation-readout" data-testid="junior-parallelogram-opposite-sides-readout">
        <span>AB<strong>{formatNumber(state.sideAB)}</strong></span>
        <span>CD<strong>{formatNumber(state.sideCD)}</strong></span>
        <span>AD<strong>{formatNumber(state.sideAD)}</strong></span>
        <span>BC<strong>{formatNumber(state.sideBC)}</strong></span>
      </div>
      <p className="junior-animation-note" data-testid="junior-parallelogram-opposite-sides-step">{stepText}</p>
      <p className="junior-animation-note">仅展示平行四边形两组对边相等及其对角线 BD、内错角、公共边和 ASA 证明；交互长度只是示意，不扩展其他平行四边形性质。进度只选择讲解步骤，不表示真实时间。</p>
    </div>
  );
}
