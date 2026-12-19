import { useMemo } from 'react';
import type { AnimationProps } from './types';

const DEFAULT_WAVELENGTH_NM = 550;
const DEFAULT_SLIT_WIDTH_UM = 20;
const DEFAULT_SCREEN_DISTANCE_M = 1;
const MIN_WAVELENGTH_NM = 450;
const MAX_WAVELENGTH_NM = 650;
const MIN_SLIT_WIDTH_UM = 10;
const MAX_SLIT_WIDTH_UM = 50;
const MIN_SCREEN_DISTANCE_M = 0.5;
const MAX_SCREEN_DISTANCE_M = 2;
const SAMPLE_COUNT = 601;

function finiteClamp(value: number | undefined, fallback: number, min: number, max: number) {
  return Number.isFinite(value) ? Math.max(min, Math.min(max, value as number)) : fallback;
}

function requireFinitePositive(value: number, name: string) {
  if (!Number.isFinite(value) || value <= 0) {
    throw new RangeError(`${name} must be a finite positive number`);
  }
}

/** Single-slit Fraunhofer state at a finite screen coordinate y (mm). */
function singleSlitDiffractionState(yMm: number, wavelengthNm: number, slitWidthUm: number, screenDistanceM: number) {
  if (!Number.isFinite(yMm)) throw new RangeError('yMm must be finite');
  requireFinitePositive(wavelengthNm, 'wavelengthNm');
  requireFinitePositive(slitWidthUm, 'slitWidthUm');
  requireFinitePositive(screenDistanceM, 'screenDistanceM');
  const y = yMm * 1e-3;
  const lambda = wavelengthNm * 1e-9;
  const slitWidth = slitWidthUm * 1e-6;
  const thetaRad = Math.atan(y / screenDistanceM);
  const sinTheta = Math.sin(thetaRad);
  const beta = Math.PI * slitWidth * sinTheta / lambda;
  const intensity = beta === 0 ? 1 : (Math.sin(beta) / beta) ** 2;
  return { yM: y, thetaRad, sinTheta, beta, intensity: Math.max(0, Math.min(1, intensity)) };
}

/**
 * Exact first-zero screen coordinate in mm. If λ/a=1, the zero is at θ=±90°
 * and has no finite coordinate on a plane screen, so Infinity is returned.
 * Ratios above one and non-finite/non-positive inputs are invalid and throw.
 */
function firstDarkYmm(wavelengthNm: number, slitWidthUm: number, screenDistanceM: number) {
  requireFinitePositive(wavelengthNm, 'wavelengthNm');
  requireFinitePositive(slitWidthUm, 'slitWidthUm');
  requireFinitePositive(screenDistanceM, 'screenDistanceM');
  const ratio = (wavelengthNm * 1e-9) / (slitWidthUm * 1e-6);
  if (ratio >= 1 - 1e-12 && ratio <= 1 + 1e-12) return Infinity;
  if (ratio > 1) throw new RangeError('first dark fringe is unreachable because λ/a > 1');
  return screenDistanceM * Math.tan(Math.asin(ratio)) * 1000;
}

function centralWidthApproxMm(wavelengthNm: number, slitWidthUm: number, screenDistanceM: number) {
  requireFinitePositive(wavelengthNm, 'wavelengthNm');
  requireFinitePositive(slitWidthUm, 'slitWidthUm');
  requireFinitePositive(screenDistanceM, 'screenDistanceM');
  return (2 * wavelengthNm * 1e-9 * screenDistanceM) / (slitWidthUm * 1e-6) * 1000;
}

export default function SingleSlitDiffractionAnimation({ params, progress }: AnimationProps) {
  const wavelengthNm = finiteClamp(params.wavelengthNm, DEFAULT_WAVELENGTH_NM, MIN_WAVELENGTH_NM, MAX_WAVELENGTH_NM);
  const slitWidthUm = finiteClamp(params.slitWidthUm, DEFAULT_SLIT_WIDTH_UM, MIN_SLIT_WIDTH_UM, MAX_SLIT_WIDTH_UM);
  const screenDistanceM = finiteClamp(params.screenDistanceM, DEFAULT_SCREEN_DISTANCE_M, MIN_SCREEN_DISTANCE_M, MAX_SCREEN_DISTANCE_M);
  const p = finiteClamp(progress, 0, 0, 1);
  const firstDark = firstDarkYmm(wavelengthNm, slitWidthUm, screenDistanceM);
  const scanHalfWidthMm = 3 * (centralWidthApproxMm(wavelengthNm, slitWidthUm, screenDistanceM) / 2);
  const yMm = (2 * p - 1) * scanHalfWidthMm;
  const state = singleSlitDiffractionState(yMm, wavelengthNm, slitWidthUm, screenDistanceM);
  const order = state.beta / Math.PI;
  const nearestDarkOrder = Math.round(Math.abs(order));
  const atDark = nearestDarkOrder > 0 && Math.abs(Math.abs(order) - nearestDarkOrder) < 0.035;
  const classification = atDark ? `靠近第 ${nearestDarkOrder} 级暗纹（近似）` : '中央主极大/旁瓣区域';
  const widthApprox = centralWidthApproxMm(wavelengthNm, slitWidthUm, screenDistanceM);
  const accessible = `单缝夫琅禾费衍射：单色、相干、均匀照明的理想长直单缝，远场归一化模型；波长 ${wavelengthNm.toFixed(0)} 纳米，缝宽 ${slitWidthUm.toFixed(1)} 微米，屏距 ${screenDistanceM.toFixed(2)} 米；屏上位置 y=${yMm.toFixed(2)} 毫米，${classification}；β=${state.beta.toFixed(3)}，归一化强度 ${(state.intensity * 100).toFixed(1)}%。`;
  const screenY = 183 - (yMm / scanHalfWidthMm) * 92;
  const sampleHeight = Math.max(0.45, 184 / (SAMPLE_COUNT - 1) * 0.9);
  const samples = useMemo(() => Array.from({ length: SAMPLE_COUNT }, (_, index) => {
    const sampleY = -scanHalfWidthMm + (index / (SAMPLE_COUNT - 1)) * scanHalfWidthMm * 2;
    return { sampleY, state: singleSlitDiffractionState(sampleY, wavelengthNm, slitWidthUm, screenDistanceM), screenY: 183 - (sampleY / scanHalfWidthMm) * 92 };
  }), [scanHalfWidthMm, wavelengthNm, slitWidthUm, screenDistanceM]);

  return <div className="senior-physics-stage single-slit-diffraction-stage" data-testid="single-slit-diffraction-stage" data-y-mm={yMm.toFixed(3)} data-beta={state.beta.toFixed(8)} data-intensity={state.intensity.toFixed(8)} role="region" tabIndex={0} aria-label="单缝夫琅禾费衍射示意图，可横向滚动查看；聚焦后使用方向键查看">
    <svg className="senior-physics-svg single-slit-diffraction-svg" viewBox="0 0 760 330" role="img" aria-label={accessible}>
      <title>{accessible}</title>
      <defs><marker id="single-slit-ray-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#70d8c0" /></marker></defs>
      <text x="24" y="27" className="senior-physics-title">单缝夫琅禾费衍射 · 理想远场</text>
      <text x="24" y="48" className="senior-physics-small">单色、相干、均匀照明；点击进度条扫描屏上位置 y（不是时间）</text>
      <line x1="105" y1="84" x2="105" y2="129" className="senior-physics-track" /><line x1="105" y1="161" x2="105" y2="279" className="senior-physics-track" /><text x="65" y="92" className="senior-physics-small">单缝 a</text><text x="80" y="148" className="senior-physics-small">缺口</text>
      <line x1="108" y1="149" x2="600" y2={screenY} className="young-path-ray" markerEnd="url(#single-slit-ray-arrow)" />
      <line x1="600" y1="72" x2="600" y2="294" className="senior-physics-track" />
      <g data-testid="single-slit-diffraction-fringes" aria-label="屏幕上的理想归一化衍射强度条纹">
        {samples.map(({ sampleY, state: sampleState, screenY: sampleScreenY }) => <rect key={sampleY} data-testid="single-slit-diffraction-fringe" data-y-mm={sampleY.toFixed(3)} data-intensity={sampleState.intensity.toFixed(8)} x="607" y={sampleScreenY - sampleHeight / 2} width="38" height={sampleHeight} rx="1" fill="#70d8c0" opacity={0.1 + sampleState.intensity * 0.85} />)}
      </g>
      <circle cx="600" cy={screenY} r="8" fill="none" stroke="#edc879" strokeWidth="2" /><circle cx="600" cy={screenY} r="4" fill="#70d8c0" opacity={0.12 + state.intensity * 0.75} /><text x="653" y={screenY + 4} className="senior-physics-small">P(y)</text><text x="573" y="315" className="senior-physics-small">屏幕</text>
      <text x="225" y="104" className="senior-physics-small">β = πa sinθ / λ</text><text x="225" y="124" className="senior-physics-small">I/I₀ = (sinβ/β)²，β=0 取极限 1</text><text x="225" y="273" className="senior-physics-small">第一暗纹：a sinθ = λ</text><text x="225" y="293" className="senior-physics-caption">理想归一化图样（不按实际尺度；仅示意远场）</text>
    </svg>
    <div className="senior-physics-readouts single-slit-diffraction-readouts" data-testid="single-slit-diffraction-readout"><div><span>屏上位置 y</span><strong>{yMm.toFixed(2)} mm</strong></div><div><span>观察角 θ</span><strong>{(state.thetaRad * 180 / Math.PI).toFixed(3)}°</strong></div><div><span>β</span><strong>{state.beta.toFixed(3)}</strong></div><div><span>归一化强度</span><strong>{(state.intensity * 100).toFixed(1)}%</strong></div><div><span>第一暗纹精确位置 ±y₁</span><strong>±{firstDark.toFixed(2)} mm</strong></div><div><span>中央宽度小角近似 2λD/a</span><strong>{widthApprox.toFixed(2)} mm</strong></div><div><span>位置判定</span><strong>{classification}</strong></div></div>
    <p className="senior-physics-note">模型限定单色相干均匀照明、理想长直单缝和 Fraunhofer 远场；远场参数 a²/(λD) 在本滑块范围内最坏约 0.0112。第一暗纹的 y₁ 是该远场模型下由角度到平面屏的几何精确位置，不是完整波动问题的精确解；有限平面屏位置要求 |mλ/a|&lt;1，等于 1 时 θ=±90°、y 无有限值。图样为归一化强度，不按实际几何尺度绘制。进度表示屏位扫描：y=(2p−1)·3λD/a，不是时间或传播过程；不模拟近场、多缝、有限缝长、偏振或绝对强度。靠近暗纹的判定带有近似阈值，旁瓣极大不按半整数级次当作精确位置。</p>
  </div>;
}

export { singleSlitDiffractionState, firstDarkYmm, centralWidthApproxMm };
