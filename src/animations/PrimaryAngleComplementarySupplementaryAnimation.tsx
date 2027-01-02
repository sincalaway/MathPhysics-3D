import {
  getPrimaryAngleRelationPair,
  normalizePrimaryAngleRelationDemoDegrees,
} from '../lib/primaryAngleComplementarySupplementary';
import { getPrimaryAngleArcPath, getPrimaryAnglePoint } from '../lib/primaryAngleMeasurement';
import type { AnimationProps } from './types';

const SVG_WIDTH = 980;
const SVG_HEIGHT = 460;
const RAY_RADIUS = 108;

type Point = { x: number; y: number };

type AngleMarkProps = {
  prefix: string;
  center: Point;
  angleDegrees: number;
  reveal: boolean;
};

function safeProgress(progress: number): number {
  return Number.isFinite(progress) ? Math.max(0, Math.min(1, progress)) : 0;
}

function AngleMark({ prefix, center, angleDegrees, reveal }: AngleMarkProps) {
  const rayEnd = getPrimaryAnglePoint(angleDegrees, RAY_RADIUS, center);
  const labelPoint = getPrimaryAnglePoint(angleDegrees / 2, 55, center);
  const vertexName = `${center.x},${center.y}`;

  return (
    <g data-testid={`${prefix}-angle`} data-angle={angleDegrees} data-vertex={vertexName}>
      <line
        x1={center.x}
        y1={center.y}
        x2={center.x + RAY_RADIUS + 12}
        y2={center.y}
        className="primary-angle-relation-start-ray"
      />
      <line
        x1={center.x}
        y1={center.y}
        x2={rayEnd.x}
        y2={rayEnd.y}
        className="primary-angle-relation-ray"
        data-testid={`${prefix}-ray`}
        data-angle={angleDegrees}
      />
      {reveal && (
        <>
          <path
            d={getPrimaryAngleArcPath(angleDegrees, 43, center)}
            className="primary-angle-relation-arc"
            data-testid={`${prefix}-arc`}
            data-angle={angleDegrees}
          />
          <text
            x={labelPoint.x}
            y={labelPoint.y - 7}
            textAnchor="middle"
            className="primary-angle-relation-value"
            data-testid={`${prefix}-value`}
          >
            {angleDegrees}°
          </text>
        </>
      )}
      <circle
        cx={center.x}
        cy={center.y}
        r="5"
        className="primary-angle-relation-vertex"
        data-testid={`${prefix}-vertex`}
        data-vertex={vertexName}
      />
    </g>
  );
}

export default function PrimaryAngleComplementarySupplementaryAnimation({ params, progress }: AnimationProps) {
  const angle = normalizePrimaryAngleRelationDemoDegrees(params.angleDeg ?? 30);
  const complementary = getPrimaryAngleRelationPair(angle, 'complementary');
  const supplementary = getPrimaryAngleRelationPair(angle, 'supplementary');
  const complementaryAngle = complementary.otherAngleDegrees ?? 60;
  const supplementaryAngle = supplementary.otherAngleDegrees ?? 150;
  const stageProgress = safeProgress(progress);
  const step = stageProgress < 0.25 ? 1 : stageProgress < 0.5 ? 2 : stageProgress < 0.75 ? 3 : 4;
  const revealValues = step >= 2;
  const revealSums = step >= 3;
  const stepText = step === 1
    ? '第 1 步：先分别看四个角；每个角都有自己的顶点，不需要共顶点。'
    : step === 2
      ? `第 2 步：同一个示例角 θ=${angle}°，分别配出 90°−θ=${complementaryAngle}° 与 180°−θ=${supplementaryAngle}°。`
      : step === 3
        ? `第 3 步：检查角度和：${angle}°+${complementaryAngle}°=90°，${angle}°+${supplementaryAngle}°=180°。`
        : '第 4 步：和为 90° 的两角互余；和为 180° 的两角互补。是否相邻不是判定条件。';
  const imageLabel = `示例角 ${angle}° 的余角为 ${complementaryAngle}°，补角为 ${supplementaryAngle}°；四个角分别绘制在不同顶点。`;

  return (
    <div
      className="primary-animation-stage primary-angle-relation-stage"
      data-testid="primary-angle-relation-stage"
      role="region"
      aria-label="余角与补角演示区，可横向滚动查看；聚焦后使用左右方向键"
      tabIndex={0}
      onKeyDown={(event) => {
        if (event.key === 'ArrowRight') {
          event.preventDefault();
          event.currentTarget.scrollBy({ left: 80 });
        } else if (event.key === 'ArrowLeft') {
          event.preventDefault();
          event.currentTarget.scrollBy({ left: -80 });
        }
      }}
    >
      <svg
        className="primary-svg primary-angle-relation-svg"
        viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
        role="img"
        aria-label={imageLabel}
        data-testid="primary-angle-relation-svg"
      >
        <title>{imageLabel}</title>
        <text x="24" y="32" className="primary-svg-kicker">两个角按度数和建立关系</text>
        <text x="24" y="56" className="primary-svg-small">四个图形分别绘制在不同顶点；不是相邻角示意</text>
        <text x="24" y="82" className="primary-svg-caption" data-testid="primary-angle-relation-step">{stepText}</text>

        <rect x="20" y="104" width="455" height="318" rx="14" className="primary-angle-relation-panel primary-angle-relation-panel--complementary" />
        <rect x="505" y="104" width="455" height="318" rx="14" className="primary-angle-relation-panel primary-angle-relation-panel--supplementary" />
        <text x="42" y="137" className="primary-angle-relation-heading">余角：和为 90°</text>
        <text x="527" y="137" className="primary-angle-relation-heading">补角：和为 180°</text>
        <text x="42" y="162" className="primary-angle-relation-small">∠AOB</text>
        <text x="252" y="162" className="primary-angle-relation-small">∠CMD</text>
        <text x="527" y="162" className="primary-angle-relation-small">∠EFG</text>
        <text x="737" y="162" className="primary-angle-relation-small">∠HJK</text>

        <AngleMark prefix="primary-angle-relation-complement-first" center={{ x: 125, y: 302 }} angleDegrees={angle} reveal={revealValues} />
        <AngleMark prefix="primary-angle-relation-complement-second" center={{ x: 345, y: 302 }} angleDegrees={complementaryAngle} reveal={revealValues} />
        <AngleMark prefix="primary-angle-relation-supplement-first" center={{ x: 610, y: 302 }} angleDegrees={angle} reveal={revealValues} />
        <AngleMark prefix="primary-angle-relation-supplement-second" center={{ x: 830, y: 302 }} angleDegrees={supplementaryAngle} reveal={revealValues} />

        {revealSums && (
          <>
            <text x="42" y="390" className="primary-angle-relation-equation" data-testid="primary-angle-relation-complement-equation">
              {angle}° + {complementaryAngle}° = 90°（互余）
            </text>
            <text x="527" y="390" className="primary-angle-relation-equation" data-testid="primary-angle-relation-supplement-equation">
              {angle}° + {supplementaryAngle}° = 180°（互补）
            </text>
          </>
        )}
        {step >= 4 && (
          <>
            <text x="42" y="408" className="primary-angle-relation-conclusion" data-testid="primary-angle-relation-complement-conclusion">α + β = 90° ⇒ 互余</text>
            <text x="527" y="408" className="primary-angle-relation-conclusion" data-testid="primary-angle-relation-supplement-conclusion">α + β = 180° ⇒ 互补</text>
          </>
        )}
      </svg>

      <div className="primary-animation-readout primary-angle-relation-readout" data-testid="primary-angle-relation-readout">
        <span>给定角 θ<strong data-testid="primary-angle-relation-known">{angle}°</strong></span>
        <span>它的余角<strong data-testid="primary-angle-relation-complement">{complementaryAngle}°</strong></span>
        <span>它的补角<strong data-testid="primary-angle-relation-supplement">{supplementaryAngle}°</strong></span>
      </div>
      <p className="primary-animation-note primary-angle-relation-note" data-testid="primary-angle-relation-note" aria-live="polite">
        {stepText} 余角和为 90°，补角和为 180°；两角不必相邻，也不必共顶点。滑块用 1°–89°示例角，保证余角为正。
      </p>
    </div>
  );
}
