import { computeJuniorCongruentTriangleCorrespondence } from '../lib/juniorCongruentTriangleCorrespondence';
import type { AnimationProps } from './types';

const W = 920;
const H = 460;
const FIRST = { A: { x: 105, y: 285 }, B: { x: 255, y: 285 }, C: { x: 180, y: 145 } };
const SECOND = { D: { x: 365, y: 285 }, E: { x: 515, y: 285 }, F: { x: 440, y: 145 } };
const OVERLAY = { A: { x: 700, y: 285 }, B: { x: 820, y: 285 }, C: { x: 760, y: 173 } };
const PAIR_COLORS = ['#60a5fa', '#fbbf24', '#f472b6'];

function trianglePath(points: { x: number; y: number }[]) {
  return `M ${points[0].x} ${points[0].y} L ${points[1].x} ${points[1].y} L ${points[2].x} ${points[2].y} Z`;
}

function pairText(pairs: { first: string; second: string }[]) {
  return pairs.map(({ first, second }) => `${first}↔${second}`).join('、');
}

export default function JuniorCongruentTriangleCorrespondenceAnimation({ params: _params, progress }: AnimationProps) {
  const state = computeJuniorCongruentTriangleCorrespondence('ABC', 'DEF');
  const step = progress < 0.25 ? 1 : progress < 0.5 ? 2 : progress < 0.75 ? 3 : 4;
  const vertexPairs = pairText(state.vertices);
  const sidePairs = pairText(state.sides);
  const anglePairs = pairText(state.angles);
  const stepText = step === 1
    ? `第 1 步：按全等记号的书写顺序逐位配对，${vertexPairs}。`
    : step === 2
      ? `第 2 步：对应顶点确定对应边，${sidePairs}。`
      : step === 3
        ? `第 3 步：对应角为 ${anglePairs}。`
        : '第 4 步：全等三角形可经刚体移动重合；对应边长相等，对应角度相等。';
  const imageLabel = `已知三角形 ABC 全等于三角形 DEF。顶点对应：${vertexPairs}；边对应：${sidePairs}；角对应：${anglePairs}。${stepText}`;
  const firstPoints = [FIRST.A, FIRST.B, FIRST.C];
  const secondPoints = [SECOND.D, SECOND.E, SECOND.F];
  const sideSegments = [
    { first: 'AB', second: 'DE', a: FIRST.A, b: FIRST.B, c: SECOND.D, d: SECOND.E },
    { first: 'BC', second: 'EF', a: FIRST.B, b: FIRST.C, c: SECOND.E, d: SECOND.F },
    { first: 'AC', second: 'DF', a: FIRST.A, b: FIRST.C, c: SECOND.D, d: SECOND.F },
  ];
  const firstLabels = [
    { name: 'A', point: FIRST.A, dx: -17, dy: 17 },
    { name: 'B', point: FIRST.B, dx: 8, dy: 17 },
    { name: 'C', point: FIRST.C, dx: -5, dy: -12 },
  ];
  const secondLabels = [
    { name: 'D', point: SECOND.D, dx: -17, dy: 17 },
    { name: 'E', point: SECOND.E, dx: 8, dy: 17 },
    { name: 'F', point: SECOND.F, dx: -5, dy: -12 },
  ];
  const firstPath = trianglePath(firstPoints);
  const secondPath = trianglePath(secondPoints);
  const overlayPath = trianglePath([OVERLAY.A, OVERLAY.B, OVERLAY.C]);

  return (
    <div className="junior-animation-stage junior-congruent-triangle-correspondence-stage" data-testid="junior-congruent-triangle-correspondence-stage" role="region" aria-label="全等三角形对应元素演示区，可横向滚动查看" tabIndex={0}>
      <svg className="junior-svg junior-congruent-triangle-correspondence-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={imageLabel}>
        <title>{imageLabel}</title>
        <text x="28" y="27" className="junior-svg-kicker">全等三角形 · 按顶点顺序找对应元素</text>
        <text x="28" y="50" className="junior-svg-small">已知 △ABC≅△DEF；全等条件已给出，本演示不讨论如何判定或证明</text>
        <text x="105" y="95" className="junior-svg-caption">△ABC</text>
        <text x="365" y="95" className="junior-svg-caption">△DEF</text>
        <path d={firstPath} fill="rgba(96,165,250,.08)" stroke="#65798a" strokeWidth="3" strokeLinejoin="round" />
        <path d={secondPath} fill="rgba(251,191,36,.06)" stroke="#65798a" strokeWidth="3" strokeLinejoin="round" />
        {step === 1 && state.vertices.map((pair, index) => {
          const first = firstPoints[index];
          const second = secondPoints[index];
          return <line key={`vertex-link-${pair.first}`} x1={first.x + 14} y1={first.y} x2={second.x - 14} y2={second.y} stroke={PAIR_COLORS[index]} strokeWidth="2" strokeDasharray="5 5" />;
        })}
        {sideSegments.map((segment, index) => {
          const visible = step === 2 || step === 4;
          return (
            <g key={`side-${segment.first}`}>
              <line x1={segment.a.x} y1={segment.a.y} x2={segment.b.x} y2={segment.b.y} stroke={visible ? PAIR_COLORS[index] : '#60a5fa'} strokeWidth={visible ? 6 : 3} strokeLinecap="round" />
              <line x1={segment.c.x} y1={segment.c.y} x2={segment.d.x} y2={segment.d.y} stroke={visible ? PAIR_COLORS[index] : '#fbbf24'} strokeWidth={visible ? 6 : 3} strokeLinecap="round" />
            </g>
          );
        })}
        {firstLabels.map(({ name, point, dx, dy }, index) => (
          <g key={`first-${name}`}>
            {step === 1 && <circle cx={point.x} cy={point.y} r="9" fill="none" stroke={PAIR_COLORS[index]} strokeWidth="3" />}
            <text x={point.x + dx} y={point.y + dy} className="junior-svg-equation" fill={step === 1 ? PAIR_COLORS[index] : undefined}>{name}</text>
          </g>
        ))}
        {secondLabels.map(({ name, point, dx, dy }, index) => (
          <g key={`second-${name}`}>
            {step === 1 && <circle cx={point.x} cy={point.y} r="9" fill="none" stroke={PAIR_COLORS[index]} strokeWidth="3" />}
            <text x={point.x + dx} y={point.y + dy} className="junior-svg-equation" fill={step === 1 ? PAIR_COLORS[index] : undefined}>{name}</text>
          </g>
        ))}
        {step === 1 && state.vertices.map((pair, index) => (
          <text key={`vertex-pair-${pair.first}`} x="295" y={151 + index * 22} textAnchor="middle" className="junior-svg-small" fill={PAIR_COLORS[index]}>{pair.first}↔{pair.second}</text>
        ))}
        {step === 3 && [
          { point: FIRST.A, color: PAIR_COLORS[0], d: 'M 122 285 Q 122 267 139 261' },
          { point: FIRST.B, color: PAIR_COLORS[1], d: 'M 238 285 Q 238 267 221 261' },
          { point: FIRST.C, color: PAIR_COLORS[2], d: 'M 170 164 Q 180 177 190 164' },
          { point: SECOND.D, color: PAIR_COLORS[0], d: 'M 382 285 Q 382 267 399 261' },
          { point: SECOND.E, color: PAIR_COLORS[1], d: 'M 498 285 Q 498 267 481 261' },
          { point: SECOND.F, color: PAIR_COLORS[2], d: 'M 430 164 Q 440 177 450 164' },
        ].map((angle, index) => <path key={`angle-${index}`} d={angle.d} fill="none" stroke={angle.color} strokeWidth="4" strokeLinecap="round" />)}
        {step === 2 && sideSegments.map((segment, index) => (
          <text key={`side-pair-${segment.first}`} x="310" y={342 + index * 20} textAnchor="middle" className="junior-svg-small" fill={PAIR_COLORS[index]}>{segment.first}↔{segment.second}</text>
        ))}
        {step === 3 && state.angles.map((pair, index) => (
          <text key={`angle-pair-${pair.first}`} x="310" y={342 + index * 20} textAnchor="middle" className="junior-svg-small" fill={PAIR_COLORS[index]}>{pair.first}↔{pair.second}</text>
        ))}
        {step === 4 && (
          <g data-testid="junior-congruent-triangle-correspondence-overlay">
            <text x="685" y="95" className="junior-svg-caption">叠合示意</text>
            <path d={overlayPath} fill="rgba(96,165,250,.07)" stroke="#60a5fa" strokeWidth="4" strokeLinejoin="round" />
            <path d={overlayPath} fill="none" stroke="#fbbf24" strokeWidth="2" strokeDasharray="6 5" strokeLinejoin="round" />
            <text x={OVERLAY.A.x - 20} y={OVERLAY.A.y + 19} className="junior-svg-small">A/D</text>
            <text x={OVERLAY.B.x + 5} y={OVERLAY.B.y + 19} className="junior-svg-small">B/E</text>
            <text x={OVERLAY.C.x - 13} y={OVERLAY.C.y - 12} className="junior-svg-small">C/F</text>
            <text x="760" y="330" textAnchor="middle" className="junior-svg-caption">重合时对应点重合</text>
            <text x="760" y="352" textAnchor="middle" className="junior-svg-small">对应边长相等 · 对应角度相等</text>
          </g>
        )}
        <text x="300" y="418" textAnchor="middle" className="junior-svg-caption">对应次序始终由 △ABC≅△DEF 中的字母位置决定</text>
      </svg>
      <div className="junior-animation-readout" data-testid="junior-congruent-triangle-correspondence-readout">
        <span>对应顶点<strong>{vertexPairs}</strong></span>
        <span>对应边<strong>{sidePairs}</strong></span>
        <span>对应角<strong>{anglePairs}</strong></span>
      </div>
      <p className="junior-animation-note" data-testid="junior-congruent-triangle-correspondence-step">{stepText}</p>
      <p className="junior-animation-note">叠合图只说明全等三角形经刚体移动可以重合；本专题以已知全等为前提，不演示全等判定、证明或相似比例。讲解进度只切换步骤，不表示真实时间。</p>
    </div>
  );
}
