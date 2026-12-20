import { useMemo } from 'react';
import {
  gratingOrder,
  gratingSpacingM,
  localAngularDispersionRadPerM,
  maximumFiniteScreenOrder,
  normalizedGratingIntensity,
} from '../lib/diffractionGrating';
import type { AnimationProps } from './types';

const DEFAULT_LINES_PER_MM = 500;
const DEFAULT_WAVELENGTH_NM = 550;
const DEFAULT_SLIT_COUNT = 8;
const DEFAULT_ORDER = 2;
const MIN_LINES_PER_MM = 100;
const MAX_LINES_PER_MM = 1000;
const MIN_WAVELENGTH_NM = 400;
const MAX_WAVELENGTH_NM = 700;
const MIN_SLIT_COUNT = 2;
const MAX_SLIT_COUNT = 32;
const MAX_ORDER = 5;
const ANGLE_LIMIT_DEG = 75;
const SAMPLE_COUNT = 901;

function finiteClamp(value: number | undefined, fallback: number, min: number, max: number) {
  return Number.isFinite(value) ? Math.max(min, Math.min(max, value as number)) : fallback;
}

function angleToX(angleDeg: number) {
  return 55 + ((angleDeg + ANGLE_LIMIT_DEG) / (ANGLE_LIMIT_DEG * 2)) * 650;
}

function principalAnglesText(order: number, linesPerMm: number, wavelengthNm: number) {
  if (order === 0) return 'm=0：θ₀=0°';
  const plus = gratingOrder(order, linesPerMm, wavelengthNm);
  if (plus.regime === 'grazing') return `m=±${order}：掠射边界 θ=±90°，不与有限平面屏相交`;
  if (plus.regime === 'non-propagating' || plus.angleDeg === null) return `m=±${order}：不传播，|mλ/d|>1`;
  return `m=±${order}：θₘ=±${Math.abs(plus.angleDeg).toFixed(3)}°`;
}

export default function DiffractionGratingAnimation({ params, progress }: AnimationProps) {
  const linesPerMm = Math.round(finiteClamp(params.linesPerMm, DEFAULT_LINES_PER_MM, MIN_LINES_PER_MM, MAX_LINES_PER_MM) / 10) * 10;
  const wavelengthNm = Math.round(finiteClamp(params.wavelengthNm, DEFAULT_WAVELENGTH_NM, MIN_WAVELENGTH_NM, MAX_WAVELENGTH_NM) / 10) * 10;
  const slitCount = Math.round(finiteClamp(params.slitCount, DEFAULT_SLIT_COUNT, MIN_SLIT_COUNT, MAX_SLIT_COUNT) / 2) * 2;
  const order = Math.round(finiteClamp(params.diffractionOrder, DEFAULT_ORDER, 0, MAX_ORDER));
  const scanProgress = finiteClamp(progress, 0, 0, 1);
  const scanAngleDeg = (2 * scanProgress - 1) * ANGLE_LIMIT_DEG;
  const scanAngleRad = scanAngleDeg * Math.PI / 180;
  const scanIntensity = normalizedGratingIntensity(scanAngleRad, linesPerMm, wavelengthNm, slitCount);
  const spacingM = gratingSpacingM(linesPerMm);
  const maxFiniteOrder = maximumFiniteScreenOrder(linesPerMm, wavelengthNm);
  const selectedOrder = gratingOrder(order, linesPerMm, wavelengthNm);
  const dispersionRadPerM = localAngularDispersionRadPerM(order, linesPerMm, wavelengthNm);
  const dispersionDegPerNm = dispersionRadPerM === null ? null : Math.abs(dispersionRadPerM) * 1e-9 * 180 / Math.PI;
  const orderStatus = principalAnglesText(order, linesPerMm, wavelengthNm);
  const accessible = `法向入射理想透射光栅；线密度 ${linesPerMm} 条每毫米，周期 ${(spacingM * 1e6).toFixed(3)} 微米，波长 ${wavelengthNm} 纳米，受照狭缝数 ${slitCount}；${orderStatus}；有限屏最高级次 ${maxFiniteOrder}；扫描角 ${scanAngleDeg.toFixed(2)} 度，归一化干涉强度 ${(scanIntensity * 100).toFixed(2)}%。`;

  const samples = useMemo(() => Array.from({ length: SAMPLE_COUNT }, (_, index) => {
    const angleDeg = -ANGLE_LIMIT_DEG + (index / (SAMPLE_COUNT - 1)) * ANGLE_LIMIT_DEG * 2;
    const intensity = normalizedGratingIntensity(angleDeg * Math.PI / 180, linesPerMm, wavelengthNm, slitCount);
    const x = 55 + (index / (SAMPLE_COUNT - 1)) * 650;
    const y = 372 - intensity * 106;
    return { angleDeg, intensity, x, y };
  }), [linesPerMm, wavelengthNm, slitCount]);
  const intensityPath = samples.map((sample, index) => `${index === 0 ? 'M' : 'L'}${sample.x.toFixed(2)} ${sample.y.toFixed(2)}`).join(' ');
  const scanX = angleToX(scanAngleDeg);
  const scanY = 372 - scanIntensity * 106;
  const renderedOrders = Array.from({ length: 11 }, (_, index) => index - 5).filter((value) => value === 0 || value <= maxFiniteOrder && value >= -maxFiniteOrder);
  const selectedAngles = order === 0 ? [0] : selectedOrder.angleDeg === null ? [] : [-Math.abs(selectedOrder.angleDeg), Math.abs(selectedOrder.angleDeg)];

  return <div className="senior-physics-stage diffraction-grating-stage" data-testid="diffraction-grating-stage" data-lines-per-mm={linesPerMm} data-wavelength-nm={wavelengthNm} data-spacing-m={spacingM.toExponential(8)} data-order={order} data-order-status={selectedOrder.regime} data-selected-angle-deg={selectedOrder.angleDeg?.toFixed(8) ?? 'null'} data-max-finite-order={maxFiniteOrder} data-slit-count={slitCount} data-scan-angle-deg={scanAngleDeg.toFixed(6)} data-scan-intensity={scanIntensity.toFixed(8)} tabIndex={0} role="region" aria-label="衍射光栅交互舞台，可横向滚动查看；聚焦后使用方向键查看">
    <svg className="senior-physics-svg diffraction-grating-svg" viewBox="0 0 760 445" role="img" aria-label={accessible}>
      <title>{accessible}</title>
      <defs>
        <marker id="diffraction-grating-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#70d8c0" /></marker>
      </defs>
      <text x="24" y="27" className="senior-physics-title">衍射光栅 · 法向入射</text>
      <text x="24" y="48" className="senior-physics-small">法线方向为 0°；正负级对称，线阵图样只作示意不按实际尺寸</text>
      <text x="24" y="77" className="senior-physics-small">单色平行入射光</text>
      <line x1="28" y1="118" x2="151" y2="118" stroke="#70d8c0" strokeWidth="2" markerEnd="url(#diffraction-grating-arrow)" />
      <line x1="160" y1="69" x2="160" y2="167" stroke="#edc879" strokeWidth="2" />
      {Array.from({ length: 9 }, (_, index) => <line key={index} x1="154" y1={76 + index * 11} x2="166" y2={76 + index * 11} stroke="#edc879" strokeWidth="2" />)}
      <text x="137" y="184" className="senior-physics-small">光栅</text>
      <line x1="160" y1="118" x2="385" y2="118" stroke="#899bac" strokeWidth="1.2" strokeDasharray="5 5" />
      <text x="303" y="110" className="senior-physics-small">法线 / m=0</text>
      {renderedOrders.map((rayOrder) => {
        const state = gratingOrder(rayOrder, linesPerMm, wavelengthNm);
        if (state.regime !== 'propagating' || state.angleDeg === null || state.angleDeg === 0) return null;
        const angle = state.angleDeg * Math.PI / 180;
        const endX = 160 + 196 * Math.cos(angle);
        const endY = 118 - 196 * Math.sin(angle);
        const isSelected = Math.abs(rayOrder) === order;
        return <g key={rayOrder} data-testid={`diffraction-grating-ray-${rayOrder}`}>
          <line x1="160" y1="118" x2={endX} y2={endY} stroke={isSelected ? '#70d8c0' : '#a299ff'} strokeWidth={isSelected ? 2.8 : 1.2} strokeOpacity={isSelected ? 0.92 : 0.42} markerEnd={isSelected ? 'url(#diffraction-grating-arrow)' : undefined} />
          {isSelected && <text x={endX - 5} y={endY + (rayOrder > 0 ? -8 : 16)} className="senior-physics-small">m={rayOrder > 0 ? '+' : ''}{rayOrder}</text>}
        </g>;
      })}
      <text x="410" y="70" className="senior-physics-small">d sinθₘ = mλ</text>
      <text x="410" y="91" className="senior-physics-small">d = 10⁻³/g（g：条/mm）</text>
      <text x="410" y="112" className="senior-physics-small">I/Iₘₐₓ = [sin(Nα)/(N sinα)]²</text>
      <text x="410" y="133" className="senior-physics-small">α = πd sinθ/λ；主峰：α=mπ</text>
      <text x="410" y="158" className="senior-physics-caption">N 增大使主峰变窄，不改变主峰角位置</text>
      <text x="24" y="220" className="senior-physics-small">N 条等间距理想狭缝的归一化干涉因子（忽略单缝包络）</text>
      <line x1="55" y1="266" x2="705" y2="266" stroke="#899bac" strokeOpacity="0.25" />
      <line x1="55" y1="319" x2="705" y2="319" stroke="#899bac" strokeOpacity="0.18" />
      <line x1="55" y1="372" x2="705" y2="372" stroke="#899bac" strokeWidth="1.2" />
      {[-60, -30, 0, 30, 60].map((tick) => <g key={tick}><line x1={angleToX(tick)} y1="252" x2={angleToX(tick)} y2="378" stroke="#899bac" strokeOpacity={tick === 0 ? 0.38 : 0.18} strokeDasharray={tick === 0 ? '3 4' : undefined} /><text x={angleToX(tick)} y="397" textAnchor="middle" className="senior-physics-small">{tick}°</text></g>)}
      <text x="24" y="269" className="senior-physics-small">1</text>
      <text x="24" y="376" className="senior-physics-small">0</text>
      <path data-testid="diffraction-grating-intensity-curve" d={intensityPath} fill="none" stroke="#70d8c0" strokeWidth="1.8" />
      {selectedAngles.map((angle, index) => Math.abs(angle) <= ANGLE_LIMIT_DEG && <g key={`${angle}-${index}`} data-testid={`diffraction-grating-order-marker-${index}`}>
        <line x1={angleToX(angle)} y1="250" x2={angleToX(angle)} y2="376" stroke="#edc879" strokeWidth="1.4" strokeDasharray="4 4" />
        <circle cx={angleToX(angle)} cy={372 - normalizedGratingIntensity(angle * Math.PI / 180, linesPerMm, wavelengthNm, slitCount) * 106} r="4" fill="#edc879" />
      </g>)}
      <line data-testid="diffraction-grating-scan-cursor" x1={scanX} y1="250" x2={scanX} y2="380" stroke="#f0c66f" strokeWidth="1.5" />
      <circle cx={scanX} cy={scanY} r="5" fill="#f0c66f" stroke="#172332" strokeWidth="2" />
      <text x="708" y="397" className="senior-physics-small">θ</text>
      <text x="55" y="425" className="senior-physics-caption">进度扫描观察角 θ，不表示光传播时间；只显示角度范围内的理想多缝干涉因子</text>
    </svg>
    <div className="senior-physics-readouts diffraction-grating-readouts" data-testid="diffraction-grating-readouts">
      <div><span>光栅周期 d</span><strong>{(spacingM * 1e6).toFixed(3)} μm</strong></div>
      <div><span>选定级次</span><strong>{order === 0 ? 'm=0：θ₀=0°' : orderStatus}</strong></div>
      <div><span>有限屏最高正级次</span><strong>{maxFiniteOrder}</strong></div>
      <div><span>局部角分散 |dθ/dλ|</span><strong>{dispersionDegPerNm === null ? selectedOrder.regime === 'grazing' ? '掠射处不适用' : '该级次不传播' : `${dispersionDegPerNm.toFixed(6)} °/nm`}</strong></div>
      <div><span>扫描观察角 θ</span><strong>{scanAngleDeg.toFixed(2)}°</strong></div>
      <div><span>该角度归一化干涉强度</span><strong>{(scanIntensity * 100).toFixed(2)}%</strong></div>
      <div><span>受照狭缝数 N</span><strong>{slitCount}</strong></div>
    </div>
    <p className="senior-physics-note">本动画为法向入射、单色、相干、等间距且各狭缝振幅相同的理想透射光栅；d=1/g，主极大满足 d sinθₘ=mλ。若 |m|λ&lt;d，级次传播并以有限角度出现；|m|λ=d 时 θ=±90° 为掠射边界，不与有限距离平面屏相交；|m|λ&gt;d 时该级次不传播。N 缝曲线是归一化多缝干涉因子，不含单缝衍射包络、偏振、光栅闪耀、像差或探测器响应；增加 N 会让主峰变窄但不移动其角位置。局部角分散只是在固定级次、远离掠射时的导数，不等于谱线的实际可分辨性。进度只扫描观察角，不表示时间或光的传播。</p>
  </div>;
}

export { angleToX };
