import {
  classifyPrimaryAngleDegrees,
  normalizePrimaryAngleClassificationDegrees,
  PRIMARY_ANGLE_CLASSIFICATION_DEFAULT_DEGREES,
} from '../lib/primaryAngleClassification';
import { getPrimaryAngleArcPath, getPrimaryAnglePoint } from '../lib/primaryAngleMeasurement';
import type { AnimationProps } from './types';

const SVG_WIDTH = 680;
const SVG_HEIGHT = 410;
const CENTER = { x: 340, y: 330 };
const RAY_RADIUS = 190;

function safeProgress(progress: number): number {
  return Number.isFinite(progress) ? Math.max(0, Math.min(1, progress)) : 0;
}

const categories = [
  { kind: 'acute', label: '锐角', rule: '0° < θ < 90°' },
  { kind: 'right', label: '直角', rule: 'θ = 90°' },
  { kind: 'obtuse', label: '钝角', rule: '90° < θ < 180°' },
  { kind: 'straight', label: '平角', rule: 'θ = 180°' },
] as const;

export default function PrimaryAngleClassificationAnimation({ params, progress }: AnimationProps) {
  const angle = normalizePrimaryAngleClassificationDegrees(
    params.angleDeg ?? PRIMARY_ANGLE_CLASSIFICATION_DEFAULT_DEGREES,
  );
  const classification = classifyPrimaryAngleDegrees(angle);
  const stageProgress = safeProgress(progress);
  const step = stageProgress < 0.25 ? 1 : stageProgress < 0.5 ? 2 : stageProgress < 0.75 ? 3 : 4;
  const stepText = step === 1
    ? '第 1 步：从顶点 O 看起始射线 OA 与转动射线 OB，读出角度 θ。'
    : step === 2
      ? '第 2 步：把 90°直角作为比较基准；虚线表示这条基准射线。'
      : step === 3
        ? '第 3 步：比较 θ 与 90°，边界值 90°本身是直角。'
        : `第 4 步：θ=${angle}°，所以 ∠AOB 是${classification.label}（${classification.rule}）。`;
  const rayEnd = getPrimaryAnglePoint(angle, RAY_RADIUS, CENTER);
  const labelPoint = getPrimaryAnglePoint(angle / 2, 78, CENTER);
  const imageLabel = `角 AOB 为 ${angle}°，分类为${classification.label}；范围规则 ${classification.rule}。`;

  return (
    <div
      className="primary-animation-stage primary-angle-classification-stage"
      data-testid="primary-angle-classification-stage"
      role="region"
      aria-label="角分类演示区，可横向滚动查看；聚焦后使用左右方向键"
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
        className="primary-svg primary-angle-classification-svg"
        viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
        role="img"
        aria-label={imageLabel}
        data-testid="primary-angle-classification-svg"
      >
        <title>{imageLabel}</title>
        <text x="24" y="31" className="primary-svg-kicker">按度数分类角</text>
        <text x="24" y="55" className="primary-svg-small">在 90°直角基准两侧比较；180°是平角</text>
        <text x="24" y="84" className="primary-svg-caption" data-testid="primary-angle-classification-step">{stepText}</text>

        <line
          x1={CENTER.x - RAY_RADIUS - 18}
          y1={CENTER.y}
          x2={CENTER.x + RAY_RADIUS + 18}
          y2={CENTER.y}
          className="primary-angle-classification-axis"
          data-testid="primary-angle-classification-axis"
        />
        <line
          x1={CENTER.x}
          y1={CENTER.y}
          x2={CENTER.x + RAY_RADIUS}
          y2={CENTER.y}
          className="primary-angle-classification-start-ray"
        />
        {step >= 2 && (
          <line
            x1={CENTER.x}
            y1={CENTER.y}
            x2={CENTER.x}
            y2={CENTER.y - RAY_RADIUS}
            className="primary-angle-classification-reference-ray"
            data-testid="primary-angle-classification-reference-ray"
          />
        )}
        <path
          d={getPrimaryAngleArcPath(angle, 48, CENTER)}
          className="primary-angle-classification-arc"
          data-testid="primary-angle-classification-arc"
          data-angle={angle}
        />
        <line
          x1={CENTER.x}
          y1={CENTER.y}
          x2={rayEnd.x}
          y2={rayEnd.y}
          className={`primary-angle-classification-ray primary-angle-classification-ray--${classification.kind}`}
          data-testid="primary-angle-classification-ray"
          data-angle={angle}
          data-kind={classification.kind}
        />
        <circle cx={CENTER.x} cy={CENTER.y} r="5" className="primary-angle-classification-vertex" />
        <text x={CENTER.x + 10} y={CENTER.y + 21} className="primary-svg-label">O</text>
        <text x={CENTER.x + RAY_RADIUS - 18} y={CENTER.y + 22} className="primary-svg-label">A · 0°</text>
        <text
          x={rayEnd.x + (angle > 140 ? -18 : 10)}
          y={rayEnd.y - 9}
          className="primary-svg-label"
          data-testid="primary-angle-classification-end-label"
        >B</text>
        {step >= 3 && (
          <text
            x={labelPoint.x}
            y={labelPoint.y - 11}
            textAnchor="middle"
            className="primary-angle-classification-value"
            data-testid="primary-angle-classification-value"
          >
            {angle}°
          </text>
        )}
      </svg>

      <div className="primary-animation-readout primary-angle-classification-readout" data-testid="primary-angle-classification-readout">
        <span>角度 θ<strong data-testid="primary-angle-classification-angle">{angle}°</strong></span>
        <span>类别<strong data-testid="primary-angle-classification-category">{classification.label}</strong></span>
        <span>判定范围<strong data-testid="primary-angle-classification-rule">{classification.rule}</strong></span>
      </div>
      <div className="primary-angle-classification-legend" role="list" aria-label="四类角的度数范围">
        {categories.map((item) => (
          <div
            key={item.kind}
            className={`primary-angle-classification-card${item.kind === classification.kind ? ' is-current' : ''}`}
            role="listitem"
            data-testid="primary-angle-classification-card"
            data-kind={item.kind}
            aria-current={item.kind === classification.kind ? 'true' : undefined}
          >
            <strong>{item.label}</strong>
            <code>{item.rule}</code>
          </div>
        ))}
      </div>
      <p className="primary-animation-note primary-angle-classification-note" data-testid="primary-angle-classification-note" aria-live="polite">
        {stepText} 0°是零角，不属于这里的四类；大于 180°的反角也不在本专题范围。
      </p>
    </div>
  );
}
