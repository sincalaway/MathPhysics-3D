import type { AnimationProps } from './types';

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function format(value: number) {
  return value.toFixed(2);
}

function sectorPath(cx: number, cy: number, radius: number, startAngle: number, endAngle: number) {
  const x1 = cx + radius * Math.cos(startAngle);
  const y1 = cy + radius * Math.sin(startAngle);
  const x2 = cx + radius * Math.cos(endAngle);
  const y2 = cy + radius * Math.sin(endAngle);
  return `M ${cx} ${cy} L ${x1} ${y1} A ${radius} ${radius} 0 0 1 ${x2} ${y2} Z`;
}

export function CircleAreaAnimation({ params, progress }: AnimationProps) {
  const radius = Math.round(clamp(params.radius ?? 4, 2, 6) * 2) / 2;
  const sectors = Math.round(clamp(params.sectors ?? 32, 8, 64) / 8) * 8;
  const stepProgress = clamp(progress, 0, 1);
  const visualRadius = 58 + ((radius - 2) / 4) * 18;
  const circle = { cx: 132, cy: 158, r: visualRadius };
  const baseLimit = Math.PI * radius;
  const chordEstimate = sectors * radius * Math.sin(Math.PI / sectors);
  const finiteHeight = radius * Math.cos(Math.PI / sectors);
  const area = Math.PI * radius * radius;
  const pixelsPerCm = visualRadius / radius;
  const stripX = 393;
  const halfChord = visualRadius * Math.sin(Math.PI / sectors);
  const stripHeight = visualRadius * Math.cos(Math.PI / sectors);
  const stripWidth = chordEstimate * pixelsPerCm;
  const stripCenterY = circle.cy;
  const stripTop = stripCenterY - stripHeight / 2;
  const stripBottom = stripCenterY + stripHeight / 2;
  const wave = visualRadius - stripHeight;
  const revealedSpokes = Math.floor(sectors * clamp((stepProgress - 0.08) / 0.42, 0, 1));
  const revealedPieces = Math.ceil(sectors * clamp((stepProgress - 0.28) / 0.44, 0, 1));
  const stepLabel = stepProgress < 0.28
    ? '第一步：把圆平均分成相同的扇形'
    : stepProgress < 0.72
      ? '第二步：扇形一正一倒交错排列'
      : '第三步：调节扇形数，观察极限趋势';
  const circleWedges = Array.from({ length: sectors }, (_, index) => {
    const start = -Math.PI / 2 + (index * Math.PI * 2) / sectors;
    const end = -Math.PI / 2 + ((index + 1) * Math.PI * 2) / sectors;
    return { index, d: sectorPath(circle.cx, circle.cy, circle.r, start, end) };
  });
  const pieces = Array.from({ length: sectors }, (_, index) => {
    const cx = stripX + (index + 1) * halfChord;
    const even = index % 2 === 0;
    const cy = even ? stripTop : stripBottom;
    const direction = even ? Math.PI / 2 : -Math.PI / 2;
    const d = sectorPath(cx, cy, visualRadius, direction - Math.PI / sectors, direction + Math.PI / sectors);
    return { index, d };
  });
  const progressDescription = stepProgress < 0.28
    ? '等待开始分割'
    : stepProgress < 0.72
      ? '扇形正在交错排列'
      : '展示分割加密后的近似长方形';

  return (
    <div className="primary-animation-stage">
      <svg
        className="primary-svg circle-area-svg"
        viewBox="0 0 760 340"
        role="img"
        aria-label={`圆半径 ${radius} 厘米，等分为 ${sectors} 个扇形；交错排列后波浪边界趋近长方形，底边弦长估值 ${format(chordEstimate)} 厘米并趋近 πr ${format(baseLimit)} 厘米，有限分割的顶点间高度 ${format(finiteHeight)} 厘米趋近半径 ${radius} 厘米；圆面积 πr² 约为 ${format(area)} 平方厘米；${progressDescription}`}
      >
        <text x="28" y="25" className="primary-svg-kicker">扇形分割与交错排列 · 极限意义下的几何解释</text>
        <text x={circle.cx} y="55" textAnchor="middle" className="primary-svg-small">原圆：平均分成 {sectors} 份</text>
        {circleWedges.map(({ index, d }) => (
          <path key={`sector-${index}`} d={d} fill={index % 2 === 0 ? 'rgba(112,216,192,.16)' : 'rgba(162,153,255,.14)'} />
        ))}
        {circleWedges.slice(0, revealedSpokes).map(({ index, d }) => (
          <path key={`spoke-${index}`} d={d.replace(/M [^ ]+ [^ ]+ L/, `M ${circle.cx} ${circle.cy} L`).replace(/ A .* Z$/, '')} fill="none" stroke="rgba(213,229,242,.54)" strokeWidth="1" />
        ))}
        <circle cx={circle.cx} cy={circle.cy} r={circle.r} fill="none" stroke="#d8e9f3" strokeWidth="2" />
        <line x1={circle.cx} y1={circle.cy} x2={circle.cx + circle.r} y2={circle.cy} className="primary-height-line" />
        <text x={circle.cx + circle.r / 2} y={circle.cy - 9} textAnchor="middle" className="primary-svg-small">r = {radius} cm</text>
        <text x={circle.cx} y="258" textAnchor="middle" className="primary-svg-caption">扇形面积总和保持不变</text>

        <path d="M 254 158 H 347" stroke="rgba(210,225,240,.7)" strokeWidth="2" opacity={stepProgress > 0.2 ? 1 : 0.3} />
        <path d="M 338 151 L 348 158 L 338 165" fill="none" stroke="rgba(210,225,240,.7)" strokeWidth="2" opacity={stepProgress > 0.2 ? 1 : 0.3} />
        <text x="300" y="143" textAnchor="middle" className="primary-svg-small">交错排列</text>

        <text x={stripX + halfChord + stripWidth / 2} y="55" textAnchor="middle" className="primary-svg-small">近似长方形（边界仍有波纹）</text>
        {pieces.slice(0, revealedPieces).map(({ index, d }) => (
          <path key={`piece-${index}`} data-testid="rearranged-sector" d={d} fill={index % 2 === 0 ? 'rgba(112,216,192,.62)' : 'rgba(162,153,255,.56)'} stroke="rgba(239,248,255,.62)" strokeWidth="1" />
        ))}
        {revealedPieces > 0 && (
          <>
            <line x1={stripX + stripWidth + 2 * halfChord + 12} y1={stripTop} x2={stripX + stripWidth + 2 * halfChord + 12} y2={stripBottom} className="primary-height-line" />
            <text x={stripX + stripWidth + 2 * halfChord + 20} y={stripCenterY + 4} textAnchor="start" className="primary-svg-small">hₙ → r</text>
            <line x1={stripX + halfChord} y1={stripBottom + wave + 18} x2={stripX + halfChord + stripWidth} y2={stripBottom + wave + 18} className="primary-dimension-line" />
            <text x={stripX + halfChord + stripWidth / 2} y={stripBottom + wave + 36} textAnchor="middle" className="primary-svg-small">底边弦长估值 bₙ → πr</text>
          </>
        )}
        <text x="380" y="316" textAnchor="middle" className="primary-svg-caption">{stepLabel}</text>
      </svg>
      <div className="primary-animation-readout">
        <span>扇形与半径<strong>{sectors} 份 · r = {radius} cm</strong></span>
        <span>底边与高度<strong>bₙ = {format(chordEstimate)} → πr = {format(baseLimit)} cm；hₙ = {format(finiteHeight)} → r = {radius} cm</strong></span>
        <span>圆面积<strong>S = πr² ≈ {format(area)} cm²</strong></span>
      </div>
      <p className="primary-animation-note">有限扇形拼出的边缘仍呈波浪形；扇形数增加时，弦长估值趋近半圆弧长 πr，扇形顶点之间的高度 hₙ = r cos(π/n) 趋近半径 r。取分割数趋于无穷的极限，得到底 πr、高 r 的长方形，面积 S = πr²。动画是几何示意，不表示有限分割时已经是精确长方形。</p>
    </div>
  );
}
