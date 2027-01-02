import {
  getPrimaryAngleArcPath,
  getPrimaryAnglePoint,
  normalizePrimaryAngleDegrees,
  PRIMARY_ANGLE_DEFAULT_DEGREES,
} from '../lib/primaryAngleMeasurement';
import type { AnimationProps } from './types';

const SVG_WIDTH = 720;
const SVG_HEIGHT = 500;
const CENTER = { x: 360, y: 420 };
const PROTRACTOR_RADIUS = 240;
const LABEL_RADIUS = 205;
const RAY_RADIUS = 205;

function safeProgress(progress: number): number {
  return Number.isFinite(progress) ? Math.max(0, Math.min(1, progress)) : 0;
}

export default function PrimaryAngleMeasurementAnimation({ params, progress }: AnimationProps) {
  const angle = normalizePrimaryAngleDegrees(params.angleDeg ?? PRIMARY_ANGLE_DEFAULT_DEGREES);
  const stageProgress = safeProgress(progress);
  const step = stageProgress < 1 / 3 ? 1 : stageProgress < 2 / 3 ? 2 : 3;
  const stepText = step === 1
    ? '第 1 步：把量角器中心对准顶点 O，并将 0° 基线沿起始射线 OA 对齐。'
    : step === 2
      ? '第 2 步：沿半圆刻度找到另一条边 OB 的方向；从 OA 对应的 0° 端开始读数。'
      : `第 3 步：射线 OB 指向 ${angle}° 刻度，所以 m(∠AOB)=${angle}°。`;
  const rayEnd = getPrimaryAnglePoint(angle, RAY_RADIUS, CENTER);
  const scaleMark = getPrimaryAnglePoint(angle, PROTRACTOR_RADIUS, CENTER);
  const labelPoint = getPrimaryAnglePoint(angle / 2, 82, CENTER);
  const ticks = Array.from({ length: 181 }, (_, degree) => {
    const major = degree % 10 === 0;
    const fiveDegree = degree % 5 === 0;
    const length = major ? 17 : fiveDegree ? 11 : 5;
    return {
      degree,
      major,
      fiveDegree,
      outer: getPrimaryAnglePoint(degree, PROTRACTOR_RADIUS, CENTER),
      inner: getPrimaryAnglePoint(degree, PROTRACTOR_RADIUS - length, CENTER),
    };
  });
  const imageLabel = `量角器半圆刻度，中心 O，起始射线 OA 沿 0° 基线；另一条射线 OB 指向 ${angle}°，每小格 1°。`;

  return (
    <div
      className="primary-animation-stage primary-angle-measurement-stage"
      data-testid="primary-angle-measurement-stage"
      role="region"
      aria-label="量角器演示区，可横向滚动查看；聚焦后使用左右方向键"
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
        className="primary-svg primary-angle-measurement-svg"
        viewBox={`0 0 ${SVG_WIDTH} ${SVG_HEIGHT}`}
        role="img"
        aria-label={imageLabel}
        data-testid="primary-angle-measurement-svg"
      >
        <title>{imageLabel}</title>
        <text x="24" y="31" className="primary-svg-kicker">用量角器测量和画整度角</text>
        <text x="24" y="55" className="primary-svg-small">半圆范围 0°–180° · 每一小格 1° · 每隔 10° 标注</text>
        <text x="24" y="87" className="primary-svg-caption">{stepText}</text>

        <path
          d={getPrimaryAngleArcPath(180, PROTRACTOR_RADIUS, CENTER)}
          className="primary-angle-protractor-outline"
          data-testid="primary-angle-protractor-outline"
        />
        <line
          x1={CENTER.x - PROTRACTOR_RADIUS}
          y1={CENTER.y}
          x2={CENTER.x + PROTRACTOR_RADIUS}
          y2={CENTER.y}
          className="primary-angle-protractor-base"
        />
        <line
          x1={CENTER.x}
          y1={CENTER.y}
          x2={CENTER.x + PROTRACTOR_RADIUS}
          y2={CENTER.y}
          className="primary-angle-protractor-zero-ray"
          data-testid="primary-angle-zero-ray"
        />

        {ticks.map((tick) => (
          <line
            key={tick.degree}
            x1={tick.outer.x}
            y1={tick.outer.y}
            x2={tick.inner.x}
            y2={tick.inner.y}
            className={`primary-angle-protractor-tick${tick.major ? ' primary-angle-protractor-tick--major' : tick.fiveDegree ? ' primary-angle-protractor-tick--five' : ''}`}
            data-testid="primary-angle-protractor-tick"
            data-degree={tick.degree}
          />
        ))}
        {ticks.filter((tick) => tick.major).map((tick) => {
          const label = getPrimaryAnglePoint(tick.degree, LABEL_RADIUS, CENTER);
          return (
            <text
              key={`label-${tick.degree}`}
              x={label.x}
              y={label.y + 4}
              textAnchor="middle"
              className="primary-angle-protractor-label"
              data-testid="primary-angle-protractor-label"
              data-degree={tick.degree}
            >
              {tick.degree}°
            </text>
          );
        })}

        <line
          x1={CENTER.x}
          y1={CENTER.y}
          x2={rayEnd.x}
          y2={rayEnd.y}
          className="primary-angle-ray"
          data-testid="primary-angle-ray"
          data-angle={angle}
        />
        <path
          d={getPrimaryAngleArcPath(angle, 58, CENTER)}
          className="primary-angle-arc"
          data-testid="primary-angle-arc"
        />
        {step >= 2 && (
          <line
            x1={CENTER.x}
            y1={CENTER.y}
            x2={scaleMark.x}
            y2={scaleMark.y}
            className="primary-angle-reading-guide"
            data-testid="primary-angle-reading-guide"
          />
        )}
        {step >= 3 && (
          <>
            <circle
              cx={scaleMark.x}
              cy={scaleMark.y}
              r="6"
              className="primary-angle-reading-marker"
              data-testid="primary-angle-reading-marker"
            />
            <text
              x={labelPoint.x}
              y={labelPoint.y - 10}
              textAnchor="middle"
              className="primary-angle-reading-label"
              data-testid="primary-angle-reading"
            >
              {angle}°
            </text>
          </>
        )}
        <circle cx={CENTER.x} cy={CENTER.y} r="5" className="primary-angle-vertex" />
        <text x={CENTER.x + 10} y={CENTER.y + 20} className="primary-svg-label">O</text>
        <text x={CENTER.x + 96} y={CENTER.y + 20} className="primary-svg-label">A · 0°</text>
        <text x={rayEnd.x + (angle > 90 ? -20 : 10)} y={rayEnd.y - 8} className="primary-svg-label">B</text>
      </svg>

      <div className="primary-animation-readout primary-angle-measurement-readout" data-testid="primary-angle-measurement-readout">
        <span>当前刻度读数<strong data-testid="primary-angle-measurement-value">{step >= 3 ? `${angle}°` : '沿刻度读取'}</strong></span>
        <span>量角器小格<strong>1°</strong></span>
        <span>本例范围<strong>0°–180°</strong></span>
      </div>
      <p className="primary-animation-note primary-angle-measurement-note" data-testid="primary-angle-measurement-step" aria-live="polite">{stepText}</p>
      <p className="primary-animation-note primary-angle-measurement-note">测量时中心对顶点、0° 对起始边；作图时在指定整度刻度定位后从顶点画出另一条射线。本专题不讨论角分类、角相加、余角/补角或三角函数。</p>
    </div>
  );
}
