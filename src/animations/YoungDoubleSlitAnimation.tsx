import type { AnimationProps } from './types';

const WAVELENGTH_NM = 550;
const SLIT_MM = 0.5;
const SCREEN_M = 1;
const SCREEN_HALF_MM = 6.6;
const FRINGE_SAMPLE_COUNT = 401;

function finiteClamp(value: number | undefined, fallback: number, min: number, max: number) {
  return Number.isFinite(value) ? Math.max(min, Math.min(max, value as number)) : fallback;
}

function stateAt(yMm: number, wavelengthNm: number, slitMm: number, screenM: number) {
  const y = yMm / 1000;
  const d = slitMm / 1000;
  const lambda = wavelengthNm * 1e-9;
  const rUpper = Math.sqrt(screenM ** 2 + (y - d / 2) ** 2);
  const rLower = Math.sqrt(screenM ** 2 + (y + d / 2) ** 2);
  const exactPathDifferenceM = rLower - rUpper;
  const sinTheta = y / Math.sqrt(screenM ** 2 + y ** 2);
  const farPathDifferenceM = d * sinTheta;
  const phaseRad = (2 * Math.PI * exactPathDifferenceM) / lambda;
  const intensity = Math.cos(phaseRad / 2) ** 2;
  return { exactPathDifferenceM, farPathDifferenceM, phaseRad, intensity };
}

function formatNm(valueM: number) { return `${(valueM * 1e9).toFixed(3)} nm`; }

function betaMm(wavelengthNm: number, slitMm: number, screenM: number) {
  return (wavelengthNm * 1e-9 * screenM / (slitMm * 1e-3)) * 1000;
}

export default function YoungDoubleSlitAnimation({ params, progress }: AnimationProps) {
  const wavelengthNm = finiteClamp(params.wavelengthNm, WAVELENGTH_NM, 450, 650);
  const slitMm = finiteClamp(params.slitSeparationMm, SLIT_MM, 0.2, 1);
  const screenM = finiteClamp(params.screenDistanceM, SCREEN_M, 0.5, 2);
  const yMm = (finiteClamp(progress, 0, 0, 1) * 2 - 1) * SCREEN_HALF_MM;
  const state = stateAt(yMm, wavelengthNm, slitMm, screenM);
  const lambda = wavelengthNm * 1e-9;
  const order = state.exactPathDifferenceM / lambda;
  const roundedOrder = Math.round(order);
  const bright = Math.min(Math.abs(order - roundedOrder), Math.abs(order - roundedOrder - Math.sign(order))) < 0.08;
  const dark = Math.abs((order - 0.5) - Math.round(order - 0.5)) < 0.08;
  const classification = bright ? `亮纹附近（m≈${roundedOrder}）` : dark ? '暗纹附近' : '中间强度';
  const beta = betaMm(wavelengthNm, slitMm, screenM);
  const accessible = `杨氏双缝干涉：单色相干等振幅窄缝，初相位为零；波长 ${wavelengthNm.toFixed(0)} 纳米，缝距 ${slitMm.toFixed(2)} 毫米，屏距 ${screenM.toFixed(2)} 米；屏上位置 y=${yMm.toFixed(2)} 毫米，${classification}；精确路差 ${formatNm(state.exactPathDifferenceM)}，相位 ${(state.phaseRad / Math.PI).toFixed(3)}π，归一化强度 ${(state.intensity * 100).toFixed(1)}%，条纹间距 β≈λD/d=${beta.toFixed(2)} mm。`;
  const screenY = 183 - (yMm / SCREEN_HALF_MM) * 92;
  const intensityOpacity = 0.12 + state.intensity * 0.75;
  const fringeSampleHeight = Math.max(0.8, (SCREEN_HALF_MM * 2 / (FRINGE_SAMPLE_COUNT - 1)) * (184 / (SCREEN_HALF_MM * 2)) * 0.9);
  const fringeSamples = Array.from({ length: FRINGE_SAMPLE_COUNT }, (_, index) => {
    const sampleY = -SCREEN_HALF_MM + (index / (FRINGE_SAMPLE_COUNT - 1)) * SCREEN_HALF_MM * 2;
    const sampleState = stateAt(sampleY, wavelengthNm, slitMm, screenM);
    return { sampleY, sampleState, screenY: 183 - (sampleY / SCREEN_HALF_MM) * 92 };
  });

  return <div className="young-double-slit-stage" data-testid="young-double-slit-stage" data-y-mm={yMm.toFixed(3)} data-exact-path-difference-m={state.exactPathDifferenceM.toExponential(8)} data-far-path-difference-m={state.farPathDifferenceM.toExponential(8)} data-phase-rad={state.phaseRad.toFixed(8)} data-intensity={state.intensity.toFixed(8)} role="region" tabIndex={0} aria-label="杨氏双缝干涉示意图，可横向滚动查看；聚焦后使用左右方向键">
    <svg className="young-double-slit-svg" viewBox="0 0 760 330" role="img" aria-label={accessible}>
      <title>{accessible}</title>
      <defs><marker id="young-path-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10z" fill="#70d8c0" /></marker></defs>
      <text x="24" y="27" className="senior-physics-title">杨氏双缝干涉 · 远场窄缝模型</text>
      <text x="24" y="48" className="senior-physics-small">单色、相干、等振幅；点击进度条扫描屏上位置 y</text>
      <line x1="105" y1="84" x2="105" y2="279" className="senior-physics-track" /><line x1="105" y1="145" x2="105" y2="153" stroke="#70d8c0" strokeWidth="5" /><line x1="105" y1="207" x2="105" y2="215" stroke="#70d8c0" strokeWidth="5" />
      <text x="74" y="139" className="senior-physics-small">S₁</text><text x="74" y="202" className="senior-physics-small">S₂</text><text x="32" y="92" className="senior-physics-small">双缝</text>
      <line x1="108" y1="149" x2="600" y2={screenY} className="young-path-ray" markerEnd="url(#young-path-arrow)" /><line x1="108" y1="211" x2="600" y2={screenY} className="young-path-ray young-path-ray--second" markerEnd="url(#young-path-arrow)" />
      <line x1="600" y1="72" x2="600" y2="294" className="senior-physics-track" />
      <g data-testid="young-double-slit-fringes" aria-label="屏幕上的理想归一化强度条纹">
        {fringeSamples.map(({ sampleY, sampleState, screenY: sampleScreenY }) => <rect key={sampleY} data-testid="young-double-slit-fringe" data-y-mm={sampleY.toFixed(3)} data-intensity={sampleState.intensity.toFixed(8)} x="607" y={sampleScreenY - fringeSampleHeight / 2} width="38" height={fringeSampleHeight} rx="1" fill="#70d8c0" opacity={0.12 + sampleState.intensity * 0.82} />)}
      </g>
      <circle cx="600" cy={screenY} r="8" fill="none" stroke="#edc879" strokeWidth="2" /><circle cx="600" cy={screenY} r="4" fill="#70d8c0" opacity={intensityOpacity} /><text x="653" y={screenY + 4} className="senior-physics-small">P(y)</text><text x="573" y="315" className="senior-physics-small">屏幕</text>
      <text x="232" y="104" className="senior-physics-small">实际有限源点：Δl = r₂−r₁</text><text x="232" y="124" className="senior-physics-small">远场几何近似：Δl≈d sinθ</text><text x="232" y="273" className="senior-physics-small">I/I₀ = cos²(πΔl/λ)</text><text x="232" y="293" className="senior-physics-caption">理想归一化条纹（非真实几何比例；不含有限狭缝包络）</text>
    </svg>
    <div className="senior-physics-readouts young-double-slit-readouts" data-testid="young-double-slit-readout"><div><span>屏上位置 y</span><strong>{yMm.toFixed(2)} mm</strong></div><div><span>精确路差 Δl</span><strong>{formatNm(state.exactPathDifferenceM)}</strong></div><div><span>远场近似 d sinθ</span><strong>{formatNm(state.farPathDifferenceM)}</strong></div><div><span>相位 Δφ</span><strong>{(state.phaseRad / Math.PI).toFixed(3)}π</strong></div><div><span>归一化强度</span><strong>{(state.intensity * 100).toFixed(1)}%</strong></div><div><span>条纹间距 β≈λD/d</span><strong>{beta.toFixed(2)} mm</strong></div><div><span>纹位置判定</span><strong>{classification}</strong></div></div>
    <p className="senior-physics-note">路差的计算使用有限源点到屏上 P 的两条实际距离；Δl≈d sinθ 仅是远场几何近似。右侧条纹按同一理想 I/I₀=cos²(πΔl/λ) 离散采样，仅用于显示归一化明暗，不按真实几何比例绘制，也不包含有限狭缝包络。默认屏幕扫描范围 ±6.6 mm；动画进度是位置扫描，不表示传播时间。</p>
  </div>;
}

export { stateAt as youngDoubleSlitState };
