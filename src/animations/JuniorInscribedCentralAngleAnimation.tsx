import { computeJuniorInscribedCentralAngle } from '../lib/juniorInscribedCentralAngle';
import type { AnimationProps } from './types';

const DEFAULT_ANGLE = 80;
const DEFAULT_VERTEX_ANGLE = 180;
const RADIUS = 4;
const CX = 220;
const CY = 214;
const SCALE = 34;
const SVG_WIDTH = 820;
const SVG_HEIGHT = 430;

function validAngle(value: number, min: number, max: number, fallback: number): number {
  return Number.isFinite(value) && value >= min && value <= max ? value : fallback;
}

function svgPoint(point: { x: number; y: number }) {
  return { x: CX + point.x * SCALE, y: CY - point.y * SCALE };
}

function formatAngle(value: number): string {
  return value.toFixed(1).replace(/\.0$/, '');
}

function arcPath(start: { x: number; y: number }, end: { x: number; y: number }): string {
  return `M ${start.x.toFixed(2)} ${start.y.toFixed(2)} A ${RADIUS * SCALE} ${RADIUS * SCALE} 0 0 0 ${end.x.toFixed(2)} ${end.y.toFixed(2)}`;
}

export default function JuniorInscribedCentralAngleAnimation({ params, progress }: AnimationProps) {
  const angle = validAngle(params.angle, 40, 160, DEFAULT_ANGLE);
  const vertexAngle = validAngle(params.vertexAngle, 140, 220, DEFAULT_VERTEX_ANGLE);
  const state = computeJuniorInscribedCentralAngle(angle, vertexAngle, RADIUS);
  const pointA = svgPoint(state.pointA);
  const pointB = svgPoint(state.pointB);
  const pointC = svgPoint(state.pointC);
  const safeProgress = Number.isFinite(progress) ? Math.max(0, Math.min(1, progress)) : 0;
  const step = safeProgress < 1 / 3 ? 1 : safeProgress < 2 / 3 ? 2 : 3;
  const stepText = step === 1
    ? '第 1 步：A、B 关于 O 的右侧中心线对称，∠AOB 是不含 C 的小弧 AB 所对的圆心角。'
    : step === 2
      ? `第 2 步：顶点 C 在圆左侧圆周上；它看到同一条不含 C 的小弧 AB，所以 ∠ACB = ∠AOB ÷ 2 = ${formatAngle(state.inscribedAngle)}°。`
      : `第 3 步：保持当前构型，∠AOB=${formatAngle(state.centralAngle)}°，∠ACB=${formatAngle(state.inscribedAngle)}°；改变 angle 或 vertexAngle，数值仍由当前几何位置同步计算。`;
  const imageLabel = `圆 O 上三点 A、B、C；A、B 关于右侧中心线对称，angle=${formatAngle(state.centralAngle)}°；C 的圆周参数为 ${formatAngle(state.vertexAngle)}°，位于圆左侧；不含 C 的小弧 AB 所对的圆心角 ∠AOB=${formatAngle(state.centralAngle)}°，圆周角 ∠ACB=${formatAngle(state.inscribedAngle)}°，圆周角是圆心角的一半。`;
  return (
    <div
      className="junior-animation-stage junior-inscribed-central-angle-stage"
      data-testid="junior-inscribed-central-angle-stage"
      role="region"
      aria-label="同弧圆周角与圆心角演示区，可横向滚动查看；聚焦后可使用方向键"
      tabIndex={0}
      style={{ width: '100%', minWidth: 0, overflowX: 'auto', overscrollBehaviorInline: 'contain' }}
    >
      <svg
        className="junior-svg junior-inscribed-central-angle-svg"
        viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
        role="img"
        aria-label={imageLabel}
        style={{ display: 'block', minWidth: SVG_WIDTH }}
      >
        <title>{imageLabel}</title>
        <text x="28" y="28" className="junior-svg-kicker">同弧圆周角与圆心角 · 圆 O 上的 A、B、C</text>
        <text x="28" y="51" className="junior-svg-small">只取不含 C 的小弧 AB；C 固定在圆左侧圆周参数 140°–220° 内</text>
        <circle cx={CX} cy={CY} r={RADIUS * SCALE} fill="rgba(96,165,250,.05)" stroke="#d8e9f3" strokeWidth="2.5" />
        <path d={arcPath(pointA, pointB)} fill="none" stroke="#f0c66f" strokeWidth="6" strokeLinecap="round" />
        <line x1={CX} y1={CY} x2={pointA.x} y2={pointA.y} stroke="#a299ff" strokeWidth="2.5" />
        <line x1={CX} y1={CY} x2={pointB.x} y2={pointB.y} stroke="#a299ff" strokeWidth="2.5" />
        <line x1={pointC.x} y1={pointC.y} x2={pointA.x} y2={pointA.y} stroke="#70d8c0" strokeWidth="3.5" />
        <line x1={pointC.x} y1={pointC.y} x2={pointB.x} y2={pointB.y} stroke="#70d8c0" strokeWidth="3.5" />
        <line x1={CX} y1={CY} x2={CX + RADIUS * SCALE} y2={CY} stroke="rgba(216,233,243,.45)" strokeWidth="1.5" strokeDasharray="5 4" />
        <circle cx={CX} cy={CY} r="5" fill="#f0c66f" />
        <circle cx={pointA.x} cy={pointA.y} r="6" fill="#a299ff" stroke="#111d2c" strokeWidth="2" />
        <circle cx={pointB.x} cy={pointB.y} r="6" fill="#a299ff" stroke="#111d2c" strokeWidth="2" />
        <circle cx={pointC.x} cy={pointC.y} r="6" fill="#70d8c0" stroke="#111d2c" strokeWidth="2" />
        <text x={CX + 10} y={CY + 20} className="junior-svg-label">O</text>
        <text x={pointA.x - 22} y={pointA.y - 10} className="junior-svg-label">A</text>
        <text x={pointB.x - 22} y={pointB.y + 22} className="junior-svg-label">B</text>
        <text x={pointC.x - 28} y={pointC.y + 22} className="junior-svg-label">C</text>
        <text x={CX + RADIUS * SCALE * 0.62} y={CY - 12} textAnchor="middle" className="junior-svg-equation">∠AOB = {formatAngle(state.centralAngle)}°</text>
        <text x={pointC.x + 18} y={pointC.y - 18} className="junior-svg-equation">∠ACB = {formatAngle(state.inscribedAngle)}°</text>
        <text x={(pointA.x + pointB.x) / 2} y={Math.min(pointA.y, pointB.y) - 18} textAnchor="middle" className="junior-svg-small">不含 C 的小弧 AB</text>
        <text x="470" y="105" className="junior-svg-caption">当前构型的对应关系</text>
        <text x="470" y="143" className="junior-svg-equation">∠AOB = {formatAngle(state.centralAngle)}°</text>
        <text x="470" y="177" className="junior-svg-equation">∠ACB = ∠AOB ÷ 2</text>
        <text x="470" y="211" className="junior-svg-equation">= {formatAngle(state.inscribedAngle)}°</text>
        <line x1="470" y1="236" x2="770" y2="236" stroke="rgba(190,213,239,.18)" />
        <text x="470" y="266" className="junior-svg-small">angle = {formatAngle(state.angle)}°</text>
        <text x="470" y="291" className="junior-svg-small">vertexAngle = {formatAngle(state.vertexAngle)}°（C 在左侧）</text>
        <text x="470" y="327" className="junior-svg-caption">两角和点位由同一圆模型同步更新</text>
        <text x="410" y="398" textAnchor="middle" className="junior-svg-small">{stepText}</text>
      </svg>
      <div className="junior-animation-readout" data-testid="junior-inscribed-central-angle-readout">
        <span>圆心角 ∠AOB<strong>{formatAngle(state.centralAngle)}°</strong></span>
        <span>圆周角 ∠ACB<strong>{formatAngle(state.inscribedAngle)}°</strong></span>
        <span>参数<strong>angle={formatAngle(state.angle)}° · vertexAngle={formatAngle(state.vertexAngle)}°</strong></span>
      </div>
      <p className="junior-animation-note" data-testid="junior-inscribed-central-angle-step">{stepText}</p>
      <p className="junior-animation-note">本专题只展示 C 位于圆左侧、∠AOB 为 40°–160° 的有限构型；不讨论半圆、相交弦、切线或其他圆内外角。讲解进度只切换步骤，不表示真实时间。</p>
    </div>
  );
}
