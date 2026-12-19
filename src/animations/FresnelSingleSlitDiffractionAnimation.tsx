import { useMemo } from 'react';
import type { AnimationProps } from './types';
import { fresnelSlitState } from '../lib/fresnelDiffraction';

const DEFAULT_WAVELENGTH_NM = 550;
const DEFAULT_SLIT_WIDTH_MM = 0.2;
const DEFAULT_SCREEN_DISTANCE_M = 0.1;
const SAMPLE_COUNT = 401;

function finiteClamp(value: number | undefined, fallback: number, min: number, max: number) {
  return Number.isFinite(value) ? Math.max(min, Math.min(max, value as number)) : fallback;
}

export default function FresnelSingleSlitDiffractionAnimation({ params, progress }: AnimationProps) {
  const wavelengthNm = finiteClamp(params.wavelengthNm, DEFAULT_WAVELENGTH_NM, 450, 650);
  const slitWidthMm = finiteClamp(params.slitWidthMm, DEFAULT_SLIT_WIDTH_MM, 0.05, 0.5);
  const screenDistanceM = finiteClamp(params.screenDistanceM, DEFAULT_SCREEN_DISTANCE_M, 0.03, 0.5);
  const input = { wavelengthM: wavelengthNm * 1e-9, slitWidthM: slitWidthMm * 1e-3, screenDistanceM };
  const p = finiteClamp(progress, 0.5, 0, 1);
  const scanHalfWidthM = 3 * Math.sqrt(input.wavelengthM * screenDistanceM);
  const xM = (2 * p - 1) * scanHalfWidthM;
  const state = fresnelSlitState(xM, input);
  const samples = useMemo(() => Array.from({ length: SAMPLE_COUNT }, (_, index) => {
    const sampleX = -scanHalfWidthM + (index / (SAMPLE_COUNT - 1)) * 2 * scanHalfWidthM;
    return { x: sampleX, state: fresnelSlitState(sampleX, input), screenY: 183 - (sampleX / scanHalfWidthM) * 92 };
  }), [scanHalfWidthM, wavelengthNm, slitWidthMm, screenDistanceM]);
  const maxIntensity = Math.max(1, ...samples.map(({ state: sample }) => sample.intensity));
  const screenY = 183 - (xM / scanHalfWidthM) * 92;
  const accessible = `单缝菲涅耳近场/过渡衍射：单色均匀平面波、无限长缝、傍轴标量模型；波长 ${wavelengthNm.toFixed(0)} 纳米，缝宽 ${slitWidthMm.toFixed(3)} 毫米，屏距 ${screenDistanceM.toFixed(3)} 米；扫描屏上横向位置 x=${(xM * 1000).toFixed(3)} 毫米（不是时间）；相对轴上强度 ${(state.intensity * 100).toFixed(1)}%。`;
  const classification = state.fresnelNumber < 0.1 ? '远场渐近区' : state.fresnelNumber < 1 ? '过渡区' : '近场区';

  return <div className="senior-physics-stage fresnel-single-slit-stage" data-testid="fresnel-single-slit-stage" data-x-mm={(xM * 1000).toFixed(6)} data-intensity={state.intensity.toFixed(8)} data-fresnel-number={state.fresnelNumber.toFixed(8)} role="region" tabIndex={0} aria-label="单缝菲涅耳衍射示意图；进度扫描屏上位置">
    <svg className="senior-physics-svg fresnel-single-slit-svg" viewBox="0 0 760 330" role="img" aria-label={accessible}>
      <title>{accessible}</title>
      <defs><marker id="fresnel-slit-ray-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#70d8c0" /></marker></defs>
      <text x="24" y="27" className="senior-physics-title">单缝菲涅耳近场 / 过渡衍射</text>
      <text x="24" y="48" className="senior-physics-small">进度扫描屏上 x（不是时间）；条带长度与明暗按采样最大值缩放</text>
      <line data-testid="fresnel-slit-upper" x1="105" y1="84" x2="105" y2="167" className="senior-physics-track" /><line data-testid="fresnel-slit-lower" x1="105" y1="199" x2="105" y2="279" className="senior-physics-track" /><text x="62" y="92" className="senior-physics-small">无限长缝 a</text><text x="68" y="188" className="senior-physics-small">缺口</text>
      <line data-testid="fresnel-slit-ray" x1="108" y1="183" x2="600" y2={screenY} className="young-path-ray" markerEnd="url(#fresnel-slit-ray-arrow)" />
      <line data-testid="fresnel-screen" x1="600" y1="72" x2="600" y2="294" className="senior-physics-track" />
      <g data-testid="fresnel-single-slit-fringes" aria-label="相对轴上强度剖面">
        {samples.map(({ x, state: sample, screenY: sampleScreenY }) => <rect key={x} data-testid="fresnel-single-slit-fringe" data-x-mm={(x * 1000).toFixed(4)} data-intensity={sample.intensity.toFixed(8)} x="607" y={sampleScreenY - 0.23} width={12 + 38 * Math.min(1, sample.intensity / maxIntensity)} height="0.46" fill="#70d8c0" opacity={0.12 + 0.82 * Math.min(1, sample.intensity / maxIntensity)} />)}
      </g>
      <circle cx="600" cy={screenY} r="8" fill="none" stroke="#edc879" strokeWidth="2" /><circle cx="600" cy={screenY} r="4" fill="#70d8c0" opacity={0.15 + 0.7 * Math.min(1, state.intensity / maxIntensity)} /><text x="653" y={screenY + 4} className="senior-physics-small">P(x)</text><text x="573" y="315" className="senior-physics-small">屏幕</text>
      <text x="225" y="101" className="senior-physics-small">U(x,D) ∝ ∫₋ₐ⧸₂ᵃ⧸₂ exp[iπ(x−ξ)²/(λD)]dξ</text><text x="225" y="122" className="senior-physics-small">Iₙ(x)=|U(x,D)|² / |U(0,D)|²（不截断，轴上仅作基准）</text><text x="225" y="273" className="senior-physics-small">NF=a²/(λD)={state.fresnelNumber.toFixed(3)} · {classification}</text><text x="225" y="293" className="senior-physics-caption">无限长缝、傍轴标量 Fresnel 近似；图形不按实际尺度</text>
    </svg>
    <div className="senior-physics-readouts fresnel-single-slit-readouts" data-testid="fresnel-single-slit-readout"><div><span>屏上位置 x</span><strong>{(xM * 1000).toFixed(3)} mm</strong></div><div><span>NF（全缝宽定义）</span><strong>{state.fresnelNumber.toFixed(3)}</strong></div><div><span>相对轴上强度</span><strong>{(state.intensity * 100).toFixed(1)}%</strong></div><div><span>场区</span><strong>{classification}</strong></div></div>
    <p className="senior-physics-note">模型为单色均匀平面波照明、无限长缝的傍轴标量 Fresnel 积分 U(x,D)∝∫exp[iπ(x−ξ)²/(λD)]dξ。归一化明确取 Iₙ(x)=|U(x,D)|²/|U(0,D)|²，因此轴上值只是参考基准，不能把中心点总标为全局最大；数值剖面可能出现超过 100% 的值。NF=a²/(λD) 使用全缝宽 a 定义；NF≪1 时趋向 Fraunhofer 的 sinc² 角分布，但本动画始终使用近轴积分，傍轴近似，不是任意近距离的精确 Maxwell 解。近轴约束要求 |x|、a 相对 D 足够小；不模拟有限缝长、矢量/偏振效应、边缘厚度、绝对强度或时间传播过程（进度扫描不表示时间）。</p>
  </div>;
}

export { finiteClamp };
