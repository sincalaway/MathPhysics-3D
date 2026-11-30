import { calculateMapScale } from '../lib/mapScale';
import type { AnimationProps } from './types';

function clampProgress(value: number): number {
  return Math.max(0, Math.min(1, Number.isFinite(value) ? value : 0));
}

function boundedMapDistance(value: number | undefined): number {
  const input = Number.isFinite(value) ? value as number : 3;
  const snapped = Math.round(input * 2) / 2;
  return Math.max(1, Math.min(10, snapped));
}

function boundedDenominator(value: number | undefined): number {
  const input = Number.isFinite(value) ? value as number : 50_000;
  const snapped = Math.round(input / 10_000) * 10_000;
  return Math.max(10_000, Math.min(100_000, snapped));
}

function formatCm(value: number): string {
  return Number.isInteger(value) ? String(value) : value.toFixed(1);
}

function formatNumber(value: number, maxFractionDigits: number): string {
  return value.toFixed(maxFractionDigits)
    .replace(/(\.\d*?[1-9])0+$/, '$1')
    .replace(/\.0+$/, '');
}

export default function MapScaleAnimation({ params, progress }: AnimationProps) {
  const mapDistanceCm = boundedMapDistance(params.mapDistanceCm);
  const denominator = boundedDenominator(params.denominator);
  const result = calculateMapScale({ mapDistanceCm, denominator });
  const currentProgress = clampProgress(progress);
  const showRatio = currentProgress >= 0.24;
  const showMultiply = currentProgress >= 0.48;
  const showConvert = currentProgress >= 0.72;
  const showResult = currentProgress >= 0.92;
  const stage = currentProgress < 0.24
    ? '第 1 步：量出地图上的直线距离'
    : currentProgress < 0.48
      ? '第 2 步：读懂 1:n 比例尺'
      : currentProgress < 0.72
        ? '第 3 步：先用相同单位计算'
        : currentProgress < 0.92
          ? '第 4 步：把厘米换成米或千米'
          : '第 5 步：读出实地对应距离';
  const mapDistanceLabel = `${formatCm(mapDistanceCm)} cm`;
  const kilometerText = `${formatNumber(result.groundDistanceKm, 3)} km`;
  const meterText = `${result.groundDistanceMeters.toLocaleString('en-US')} m`;
  const accessibleLabel = `比例尺 ${result.scaleLabel}；图上直线距离 ${mapDistanceLabel}；1 cm 图上距离对应 ${result.oneCmGroundMeters} m 实地距离；${mapDistanceLabel} 乘以 ${denominator.toLocaleString('en-US')} 等于 ${result.groundDistanceCm.toLocaleString('en-US')} cm，即 ${meterText}，也就是 ${kilometerText}；${stage}。该值是地图两点对应的实地平面直线距离，不是沿道路路线长度；图形仅为示意，不按地图与实地比例绘制。`;
  const mapLineLength = 52 + mapDistanceCm * 18;
  const mapLineEnd = 78 + mapLineLength;
  const steps = [
    { id: 'map-scale-step-measure', label: '图上直线距离', value: mapDistanceLabel, visible: true },
    { id: 'map-scale-step-ratio', label: '比例尺含义', value: `1 cm → ${result.oneCmGroundMeters} m`, visible: showRatio },
    { id: 'map-scale-step-multiply', label: '同单位乘法', value: `${formatCm(mapDistanceCm)} × ${denominator.toLocaleString('en-US')} = ${result.groundDistanceCm.toLocaleString('en-US')} cm`, visible: showMultiply },
    { id: 'map-scale-step-convert', label: '单位换算', value: `${result.groundDistanceCm.toLocaleString('en-US')} cm ÷ 100 = ${meterText}`, visible: showConvert },
    { id: 'map-scale-step-result', label: '实地对应直线距离', value: result.groundDistanceText, visible: showResult },
  ];

  return (
    <div className="primary-animation-stage map-scale-stage">
      <svg className="primary-svg map-scale-svg" viewBox="0 0 760 340" role="img" aria-label={accessibleLabel}>
        <text x="38" y="29" className="primary-svg-kicker">比例尺 · 先统一单位，再比较距离</text>
        <text x="38" y="53" className="primary-svg-small" data-testid="map-scale-stage">{stage}</text>

        <rect x="38" y="70" width="310" height="154" rx="10" className="map-scale-panel map-scale-panel--map" />
        <text x="56" y="96" className="map-scale-heading">地图示意</text>
        <path d="M 62 113 C 124 103, 166 128, 225 117 S 295 115, 328 106" className="map-scale-map-route" />
        <line x1="78" y1="174" x2={mapLineEnd} y2="174" className="map-scale-measure-line" />
        <line x1="78" y1="164" x2="78" y2="184" className="map-scale-measure-tick" />
        <line x1={mapLineEnd} y1="164" x2={mapLineEnd} y2="184" className="map-scale-measure-tick" />
        <text x={(78 + mapLineEnd) / 2} y="198" textAnchor="middle" className="map-scale-distance-label" data-testid="map-scale-map-distance">{mapDistanceLabel}</text>
        <text x="56" y="214" className="map-scale-caption">量取两点间的直线段</text>

        <rect x="412" y="70" width="310" height="154" rx="10" className="map-scale-panel map-scale-panel--ground" />
        <text x="430" y="96" className="map-scale-heading">对应实地平面距离</text>
        <path d="M 442 146 H 686" className="map-scale-ground-line" />
        <path d="M 442 146 l 10 -6 v 12 z M 686 146 l -10 -6 v 12 z" className="map-scale-ground-arrow" />
        <line x1="442" y1="135" x2="442" y2="158" className="map-scale-ground-tick" />
        <line x1="686" y1="135" x2="686" y2="158" className="map-scale-ground-tick" />
        <text x="564" y="174" textAnchor="middle" className="map-scale-real-distance" data-testid="map-scale-ground-distance">{result.groundDistanceText}</text>
        <text x="430" y="203" className="map-scale-caption">示意长度不按地图比例绘制</text>

        <rect x="205" y="236" width="350" height="39" rx="8" className="map-scale-ratio-card" />
        <text x="380" y="261" textAnchor="middle" className="map-scale-ratio" data-testid="map-scale-ratio">比例尺 {result.scaleLabel}</text>
        <text x="380" y="295" textAnchor="middle" className="map-scale-formula" data-testid="map-scale-formula">
          {showRatio ? `1 cm 图上距离 = ${denominator.toLocaleString('en-US')} cm 实地距离` : '1 cm 图上距离 = n cm 实地距离'}
        </text>
        {showMultiply && (
          <text x="380" y="318" textAnchor="middle" className="map-scale-calculation" data-testid="map-scale-calculation">
            {formatCm(mapDistanceCm)} × {denominator.toLocaleString('en-US')} = {result.groundDistanceCm.toLocaleString('en-US')} cm
          </text>
        )}
        {showResult && (
          <text x="380" y="337" textAnchor="middle" className="map-scale-result" data-testid="map-scale-result">
            {result.groundDistanceCm.toLocaleString('en-US')} cm = {meterText} = {kilometerText}
          </text>
        )}
      </svg>
      <div className="primary-animation-readout map-scale-readouts" aria-live="polite">
        {steps.map((step) => (
          <span key={step.id} data-testid={step.id} data-visible={step.visible ? 'true' : 'false'}>
            {step.label}<strong>{step.visible ? step.value : '等待演示'}</strong>
          </span>
        ))}
      </div>
      <p className="primary-animation-note map-scale-note">1:n 是同一长度单位下的无单位比；本例输入范围只服务于交互示范。这里计算地图上两点间的平面直线距离，不代表沿道路的路线长度，也不模拟地形、地图投影或测量误差。</p>
    </div>
  );
}
