import { photoelectricState } from '../lib/physics.photoelectric';
import type { AnimationProps } from './types';

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));
const format = (value: number, digits = 3) => (Math.abs(value) < 0.0005 ? '0' : value.toFixed(digits));
const formatHz = (value: number) => value.toExponential(3);

export default function PhotoelectricEffectAnimation({ params, progress }: AnimationProps) {
  const workFunctionEv = clamp(Number.isFinite(params.workFunctionEv) ? params.workFunctionEv : 2.46, 1.5, 6.5);
  const wavelengthNm = clamp(Number.isFinite(params.wavelengthNm) ? params.wavelengthNm : 400, 180, 800);
  const safeProgress = clamp(Number.isFinite(progress) ? progress : 0, 0, 1);
  const state = photoelectricState(workFunctionEv, wavelengthNm);
  const photonShown = safeProgress > 0.02;
  const electronShown = photonShown && state.emitted && safeProgress > 0.45;
  const status = !state.emitted ? '低于阈值：无光电子' : state.atThreshold ? '理想临界：Kmax=0，电子刚好逸出' : '高于阈值：发生光电发射';
  const accessible = `单色光照射单一金属的光电效应草稿示意。逸出功 ${format(workFunctionEv, 2)} eV，波长 ${format(wavelengthNm, 1)} nm，单个光子能量 ${format(state.photonEnergyEv, 4)} eV；${status}。阈波长 ${format(state.thresholdWavelengthNm, 4)} nm，阈频率 ${formatHz(state.thresholdFrequencyHz)} Hz。${state.emitted ? `最大初动能 ${format(state.maxKineticEnergyEv ?? 0, 4)} eV，截止电压大小 ${format(state.stoppingVoltageV ?? 0, 4)} V。` : '最大初动能和截止电压不适用。'}图示不暗示真实尺度、时间或光强。`;
  return (
    <div className="senior-physics-stage photoelectric-stage" role="region" tabIndex={0}
      aria-label="光电效应草稿示意图；图示不暗示真实尺度和时间；聚焦后使用左右方向键"
      data-testid="photoelectric-effect-stage" data-progress={safeProgress.toFixed(3)}
      data-emitted={String(state.emitted)} data-at-threshold={String(state.atThreshold)}
      data-photon-energy-ev={state.photonEnergyEv.toFixed(8)} data-threshold-wavelength-nm={state.thresholdWavelengthNm.toFixed(8)}
      data-threshold-frequency-hz={state.thresholdFrequencyHz.toExponential(8)}
      data-max-kinetic-energy-ev={state.maxKineticEnergyEv?.toFixed(8) ?? 'not-applicable'}
      data-stopping-voltage-v={state.stoppingVoltageV?.toFixed(8) ?? 'not-applicable'}>
      <svg className="senior-physics-svg photoelectric-svg" viewBox="0 0 720 390" role="img" aria-label={accessible}>
        <defs>
          <marker id="photoelectric-photon-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" /></marker>
          <marker id="photoelectric-electron-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" /></marker>
        </defs>
        <text x="26" y="30" className="senior-physics-title">光电效应 · 单色光 × 单一金属 <tspan className="photoelectric-draft">DRAFT</tspan></text>
        <text x="26" y="52" className="photoelectric-subtitle">一光子能量收支：E = h f = hc/λ；图示不按真实尺度、时间或光强绘制</text>
        <rect x="275" y="82" width="18" height="220" rx="3" className="photoelectric-metal" />
        <text x="257" y="327" className="photoelectric-label">单一金属</text>
        <text x="307" y="111" className="photoelectric-label">逸出功 φ = {format(workFunctionEv, 2)} eV</text>
        {photonShown && <g data-testid="photoelectric-photon">
          <line x1="80" y1="150" x2="258" y2="150" className="photoelectric-photon-line" markerEnd="url(#photoelectric-photon-arrow)" />
          <path d="M92 150 q12 -20 24 0 t24 0 t24 0 t24 0 t24 0" className="photoelectric-wave" />
          <text x="78" y="126" className="photoelectric-label">入射单色光</text>
          <text x="80" y="181" className="photoelectric-label">λ = {format(wavelengthNm, 1)} nm</text>
          <text x="80" y="202" className="photoelectric-label">E = {format(state.photonEnergyEv, 4)} eV</text>
        </g>}
        {electronShown && <g data-testid="photoelectric-electron">
          <circle cx="350" cy="150" r="8" className="photoelectric-electron-dot" />
          <line x1="362" y1="150" x2="548" y2="150" className="photoelectric-electron-line" markerEnd="url(#photoelectric-electron-arrow)" />
          <text x="351" y="126" className="photoelectric-label">光电子</text>
          <text x="355" y="181" className="photoelectric-label">Kmax = {format(state.maxKineticEnergyEv ?? 0, 4)} eV</text>
        </g>}
        {!state.emitted && photonShown && <text x="330" y="214" className="photoelectric-status photoelectric-status--off">{status}</text>}
        {state.atThreshold && photonShown && <text x="320" y="214" className="photoelectric-status photoelectric-status--threshold">{status}</text>}
        <line x1="55" y1="255" x2="665" y2="255" className="photoelectric-divider" />
        <text x="55" y="281" className="photoelectric-formula">E = hc/λ</text>
        <text x="235" y="281" className="photoelectric-formula">λ₀ = hc/φ</text>
        <text x="435" y="281" className="photoelectric-formula">f₀ = φ/h</text>
        <text x="55" y="307" className="photoelectric-small">阈波长 λ₀ = {format(state.thresholdWavelengthNm, 4)} nm</text>
        <text x="235" y="307" className="photoelectric-small">阈频率 f₀ = {formatHz(state.thresholdFrequencyHz)} Hz</text>
        <text x="435" y="307" className="photoelectric-small">f = {formatHz(state.photonFrequencyHz)} Hz</text>
        <text x="55" y="355" className="photoelectric-caption">状态：{status}　|　截止电压大小 Vs = {state.stoppingVoltageV === null ? '不适用' : `${format(state.stoppingVoltageV, 4)} V`}</text>
      </svg>
      <div className="senior-physics-readouts photoelectric-readouts" aria-live="polite">
        <div><span>光子能量 E</span><strong>{format(state.photonEnergyEv, 4)} eV</strong></div>
        <div><span>阈波长 λ₀</span><strong>{format(state.thresholdWavelengthNm, 4)} nm</strong></div>
        <div><span>阈频率 f₀</span><strong>{formatHz(state.thresholdFrequencyHz)} Hz</strong></div>
        <div><span>最大初动能 Kmax</span><strong>{state.maxKineticEnergyEv === null ? '不适用' : `${format(state.maxKineticEnergyEv, 4)} eV`}</strong></div>
        <div><span>截止电压大小 Vs</span><strong>{state.stoppingVoltageV === null ? '不适用' : `${format(state.stoppingVoltageV, 4)} V`}</strong></div>
        <div><span>发射状态</span><strong>{status}</strong></div>
      </div>
      <p className="senior-physics-note">草稿范围：单色光、单一金属、单光子能量收支；不模拟光强、光电流或多光子过程。低于阈值时无电子，Kmax 与 Vs 均不适用；等于阈值时理想 Kmax=0。进度仅控制讲解显现，不表示真实时间。</p>
    </div>
  );
}
