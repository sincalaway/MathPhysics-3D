import { comptonScatteringState } from '../lib/comptonScattering';
import type { AnimationProps } from './types';

const clamp = (value: number, min: number, max: number) => Math.max(min, Math.min(max, value));
const format = (value: number, digits = 3) => (Math.abs(value) < 0.5 * 10 ** -digits ? 0 : value).toFixed(digits);
const formatAngle = (value: number) => `${value > 0 ? '+' : ''}${format(value, 2)}°`;

const ORIGIN_X = 286;
const ORIGIN_Y = 186;
const PIXELS_PER_KEV_C = 6.2;

export function ComptonScatteringAnimation({ params, progress }: AnimationProps) {
  const incidentWavelengthPm = clamp(Number.isFinite(params.incidentWavelengthPm) ? params.incidentWavelengthPm : 71, 60, 100);
  const scatteringAngleDeg = clamp(Number.isFinite(params.scatteringAngleDeg) ? params.scatteringAngleDeg : 90, 0, 180);
  const safeProgress = clamp(Number.isFinite(progress) ? progress : 0, 0, 1);
  const step = Math.min(3, Math.floor(safeProgress * 4));
  const state = comptonScatteringState({ incidentWavelengthPm, scatteringAngleDeg });
  const theta = scatteringAngleDeg * Math.PI / 180;
  const scatteredX = ORIGIN_X + PIXELS_PER_KEV_C * state.scatteredPhotonEnergyKeV * Math.cos(theta);
  const scatteredY = ORIGIN_Y - PIXELS_PER_KEV_C * state.scatteredPhotonEnergyKeV * Math.sin(theta);
  const electronX = ORIGIN_X + PIXELS_PER_KEV_C * state.electronMomentumXKeVc;
  const electronY = ORIGIN_Y - PIXELS_PER_KEV_C * state.electronMomentumYKeVc;
  const incidentStartX = ORIGIN_X - PIXELS_PER_KEV_C * state.incidentPhotonEnergyKeV;
  const hasRecoil = state.electronRecoilMomentumKeVc > 1e-8;
  const showScatteredPhoton = step >= 1;
  const showElectron = step >= 2 && hasRecoil;
  const showComponents = step >= 3 && hasRecoil;
  const angleArcX = ORIGIN_X + 48 * Math.cos(theta);
  const angleArcY = ORIGIN_Y - 48 * Math.sin(theta);
  const angleLabelX = ORIGIN_X + 64 * Math.cos(theta / 2);
  const angleLabelY = ORIGIN_Y - 64 * Math.sin(theta / 2);
  const recoilDirection = !hasRecoil ? '无反冲，方向未定义' : scatteringAngleDeg === 180 ? '电子沿 +x 方向反冲' : `电子沿入射方向下方反冲，角度 ${formatAngle(state.electronRecoilAngleDeg)}`;
  const explanation = [
    '① 入射光子撞上初始静止的自由电子；总能量和总动量守恒。',
    `② 光子散射角 θ=${scatteringAngleDeg}°，波长增加 Δλ=λC(1−cosθ)=${format(state.wavelengthShiftPm, 4)} pm。`,
    `③ 出射光子能量减少 ${format(state.electronKineticEnergyKeV * 1000, 3)} eV，转化为电子反冲动能。`,
    `④ 动量矢量守恒：${recoilDirection}。`,
  ][step];
  const accessibleName = `初始静止自由电子的康普顿散射示意；入射波长 ${format(incidentWavelengthPm, 1)} 皮米，光子散射角 ${scatteringAngleDeg} 度；波长位移 ${format(state.wavelengthShiftPm, 4)} 皮米，出射波长 ${format(state.scatteredWavelengthPm, 4)} 皮米；入射和出射光子能量分别为 ${format(state.incidentPhotonEnergyKeV, 4)} 和 ${format(state.scatteredPhotonEnergyKeV, 4)} 千电子伏；电子反冲动能 ${format(state.electronKineticEnergyKeV * 1000, 3)} 电子伏；${recoilDirection}。`;

  return (
    <div
      className="senior-physics-stage compton-stage"
      data-testid="compton-scattering-stage"
      data-step={step}
      data-incident-wavelength-pm={state.incidentWavelengthPm.toFixed(8)}
      data-scattering-angle-deg={state.scatteringAngleDeg.toFixed(8)}
      data-wavelength-shift-pm={state.wavelengthShiftPm.toFixed(10)}
      data-scattered-wavelength-pm={state.scatteredWavelengthPm.toFixed(10)}
      data-incident-photon-energy-kev={state.incidentPhotonEnergyKeV.toFixed(10)}
      data-scattered-photon-energy-kev={state.scatteredPhotonEnergyKeV.toFixed(10)}
      data-electron-kinetic-energy-ev={(state.electronKineticEnergyKeV * 1000).toFixed(8)}
      data-electron-recoil-momentum-kev-c={state.electronRecoilMomentumKeVc.toFixed(10)}
      data-electron-recoil-angle-deg={state.electronRecoilAngleDeg.toFixed(8)}
      role="region"
      tabIndex={0}
      aria-label="康普顿散射示意图，可横向滚动查看；聚焦后使用左右方向键"
    >
      <svg className="compton-svg" viewBox="0 0 760 390" role="img" aria-label={accessibleName}>
        <title>康普顿散射：光子波长位移与电子反冲</title>
        <defs>
          <marker id="compton-photon-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M0 0L10 5L0 10z" fill="#73c8ff" />
          </marker>
          <marker id="compton-electron-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M0 0L10 5L0 10z" fill="#f0c66f" />
          </marker>
          <marker id="compton-component-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0 0L10 5L0 10z" fill="#b9a5ff" />
          </marker>
        </defs>
        <text x="26" y="29" className="compton-kicker">光子 + 初始静止自由电子 · 相对论能量与动量守恒</text>
        <line x1="52" y1={ORIGIN_Y} x2="714" y2={ORIGIN_Y} className="compton-axis" />
        <text x="64" y="160" className="compton-small">入射方向 +x</text>
        <path d={`M ${Math.max(55, incidentStartX - 58)} ${ORIGIN_Y} q 10 -14 20 0 t 20 0 t 20 0`} className="compton-wave" />
        <line x1={incidentStartX} y1={ORIGIN_Y} x2={ORIGIN_X} y2={ORIGIN_Y} className="compton-incident" markerEnd="url(#compton-photon-arrow)" data-testid="compton-incident-photon" />
        <text x={Math.max(62, incidentStartX - 35)} y="115" className="compton-label">入射光子 γ</text>
        <text x={Math.max(62, incidentStartX - 35)} y="136" className="compton-small">λ = {format(incidentWavelengthPm, 1)} pm</text>

        <circle cx={ORIGIN_X} cy={ORIGIN_Y} r="15" className="compton-electron-target" />
        <text x={ORIGIN_X - 9} y={ORIGIN_Y + 5} className="compton-target-label">e⁻</text>
        <text x={ORIGIN_X - 40} y={ORIGIN_Y + 36} className="compton-small">相互作用点</text>

        {showScatteredPhoton && <g data-testid="compton-scattered-photon">
          <line x1={ORIGIN_X} y1={ORIGIN_Y} x2={scatteredX} y2={scatteredY} className="compton-scattered" markerEnd="url(#compton-photon-arrow)" />
          <text x={scatteredX + 8 * Math.cos(theta)} y={scatteredY - 8 * Math.sin(theta) - 9} className="compton-label">出射光子 γ′</text>
          <text x={scatteredX + 8 * Math.cos(theta)} y={scatteredY - 8 * Math.sin(theta) + 10} className="compton-small">λ′ = {format(state.scatteredWavelengthPm, 4)} pm</text>
          <path d={`M ${ORIGIN_X + 48} ${ORIGIN_Y} A 48 48 0 0 0 ${angleArcX} ${angleArcY}`} className="compton-angle-arc" />
          <text x={angleLabelX} y={angleLabelY} className="compton-angle-label">θ = {scatteringAngleDeg}°</text>
        </g>}

        {showElectron && <g data-testid="compton-recoil-electron">
          <line x1={ORIGIN_X} y1={ORIGIN_Y} x2={electronX} y2={electronY} className="compton-recoil" markerEnd="url(#compton-electron-arrow)" />
          <text x={electronX + 8} y={electronY + 2} className="compton-label">电子反冲</text>
          <text x={electronX + 8} y={electronY + 21} className="compton-small">φₑ = {formatAngle(state.electronRecoilAngleDeg)}</text>
        </g>}

        {showComponents && <g data-testid="compton-momentum-components">
          <line x1={ORIGIN_X} y1={electronY} x2={electronX} y2={electronY} className="compton-component" markerEnd="url(#compton-component-arrow)" />
          <line x1={electronX} y1={ORIGIN_Y} x2={electronX} y2={electronY} className="compton-component" markerEnd="url(#compton-component-arrow)" />
          <text x={ORIGIN_X + (electronX - ORIGIN_X) / 2} y={electronY + 15} textAnchor="middle" className="compton-component-label">pₑₓ</text>
          <text x={electronX + 8} y={ORIGIN_Y + (electronY - ORIGIN_Y) / 2} className="compton-component-label">pₑᵧ</text>
        </g>}

        {!hasRecoil && step >= 2 && <text x="410" y="238" className="compton-boundary">θ=0°：无波长位移与电子反冲</text>}
        <text x="28" y="316" className="compton-explanation" data-testid="compton-explanation">{explanation}</text>
        <text x="28" y="342" className="compton-formula">Δλ = λ′ − λ = λC(1 − cos θ)　　λC = h/(mₑc) = 2.42631 pm</text>
        <text x="28" y="367" className="compton-note">矢量箭头按同一动量比例绘制；讲解进度只切换说明，不代表真实时间。图示非真实尺度。</text>
      </svg>

      <div className="compton-readouts" data-testid="compton-readouts">
        <div><span>波长位移 Δλ</span><strong>{format(state.wavelengthShiftPm, 4)} pm</strong></div>
        <div><span>出射波长 λ′</span><strong>{format(state.scatteredWavelengthPm, 4)} pm</strong></div>
        <div><span>入射 / 出射光子能量</span><strong>{format(state.incidentPhotonEnergyKeV, 4)} / {format(state.scatteredPhotonEnergyKeV, 4)} keV</strong></div>
        <div><span>电子反冲动能 Kₑ</span><strong>{format(state.electronKineticEnergyKeV * 1000, 3)} eV</strong></div>
        <div><span>电子反冲动量大小</span><strong>{format(state.electronRecoilMomentumKeVc, 4)} keV/c</strong></div>
        <div><span>电子反冲方向 φₑ（相对 +x）</span><strong>{hasRecoil ? formatAngle(state.electronRecoilAngleDeg) : '未定义'}</strong></div>
      </div>
      <p className="compton-note">假设电子初始静止且可视为自由/弱束缚；不含显著电子初始动量、原子整体反冲或多体效应。θ=180° 时 Δλ 达最大值 2λC。</p>
    </div>
  );
}
