import { dopplerEffectState } from '../lib/dopplerEffect';
import type { AnimationProps } from './types';

const sourceX = 108;
const observerX = 620;
const firstWavefrontX = 165;
const maximumSourceSpeedMPerS = 80;

function signedSpeed(value: number): string {
  return `${value > 0 ? '+' : ''}${value.toFixed(0)}`;
}

function direction(value: number): 'right' | 'left' | 'stationary' {
  return value > 0 ? 'right' : value < 0 ? 'left' : 'stationary';
}

export function DopplerEffectAnimation({ params, progress }: AnimationProps) {
  const soundSpeedMPerS = params.soundSpeedMPerS ?? 343;
  const sourceFrequencyHz = params.sourceFrequencyHz ?? 440;
  const sourceVelocityMPerS = params.sourceVelocityMPerS ?? 30;
  const observerVelocityMPerS = params.observerVelocityMPerS ?? -10;
  const state = dopplerEffectState({ soundSpeedMPerS, sourceFrequencyHz, sourceVelocityMPerS, observerVelocityMPerS });
  const step = Math.min(3, Math.floor(Math.max(0, Math.min(1, progress)) * 4));
  const visibleFronts = 2 + step * 2;
  const stationaryWavelengthRatio = state.forwardWavelengthM / state.stationarySourceWavelengthM;
  const waveSpacing = 38 * stationaryWavelengthRatio;
  const sourceDirection = direction(sourceVelocityMPerS);
  const observerDirection = direction(observerVelocityMPerS);
  const sourceArrowEnd = sourceX + (sourceVelocityMPerS / maximumSourceSpeedMPerS) * 48;
  const observerArrowEnd = observerX + (observerVelocityMPerS / maximumSourceSpeedMPerS) * 48;
  const explanation = [
    `静止声源的参考波长为 λ₀=v/fₛ=${state.stationarySourceWavelengthM.toFixed(3)} m。`,
    `声源速度改变前方波峰间距：λ₊=(v−vₛ)/fₛ=${state.forwardWavelengthM.toFixed(3)} m。`,
    `观察者与向右传播波峰的相对遇波速度为 v−vₒ=${state.observerRelativeWaveSpeedMPerS.toFixed(1)} m/s。`,
    `合并得到 fₒ=(v−vₒ)/λ₊=fₛ(v−vₒ)/(v−vₛ)=${state.observedFrequencyHz.toFixed(2)} Hz。`,
  ][step];
  const accessibleName = `声波向右传播；声源速度 ${signedSpeed(sourceVelocityMPerS)} 米每秒，观察者速度 ${signedSpeed(observerVelocityMPerS)} 米每秒；前方波长 ${state.forwardWavelengthM.toFixed(3)} 米，接收频率 ${state.observedFrequencyHz.toFixed(2)} 赫兹。`;

  return (
    <div
      className="senior-doppler-stage"
      data-testid="senior-doppler-effect-2d"
      data-step={step}
      data-sound-speed-m-per-s={soundSpeedMPerS.toString()}
      data-source-frequency-hz={sourceFrequencyHz.toString()}
      data-source-velocity-m-per-s={sourceVelocityMPerS.toString()}
      data-observer-velocity-m-per-s={observerVelocityMPerS.toString()}
      data-stationary-wavelength-m={state.stationarySourceWavelengthM.toString()}
      data-forward-wavelength-m={state.forwardWavelengthM.toString()}
      data-observed-frequency-hz={state.observedFrequencyHz.toString()}
      data-frequency-shift-hz={state.frequencyShiftHz.toString()}
      data-wavefront-spacing-ratio={stationaryWavelengthRatio.toString()}
      role="region"
      tabIndex={0}
      aria-label="多普勒效应示意图，可横向滚动查看；聚焦后使用左右方向键"
    >
      <svg className="senior-doppler-svg" viewBox="0 0 760 310" role="img" aria-label={accessibleName}>
        <title>静止介质中的一维声波多普勒效应</title>
        <defs>
          <marker id="doppler-arrowhead" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#f0c66f" />
          </marker>
          <marker id="doppler-dimension-arrowhead" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#73c8ff" />
          </marker>
        </defs>
        <text x="28" y="29" className="senior-doppler-kicker">静止均匀介质 · 声波沿 +x 传播</text>
        <line x1="58" y1="158" x2="704" y2="158" className="senior-doppler-axis" />
        <line x1="365" y1="139" x2="420" y2="139" className="senior-doppler-wave-direction" markerEnd="url(#doppler-arrowhead)" />
        <text x="373" y="125" className="senior-doppler-small">波传播方向 +x</text>

        <g data-testid="doppler-source-motion" data-direction={sourceDirection}>
          {sourceVelocityMPerS === 0 ? (
            <text x={sourceX} y="76" textAnchor="middle" className="senior-doppler-speed">vₛ = 0</text>
          ) : (
            <>
              <line x1={sourceX} y1="75" x2={sourceArrowEnd} y2="75" className="senior-doppler-source-arrow" markerEnd="url(#doppler-arrowhead)" />
              <text x={sourceX} y="58" textAnchor="middle" className="senior-doppler-speed">vₛ {signedSpeed(sourceVelocityMPerS)} m/s</text>
            </>
          )}
        </g>
        <g data-testid="doppler-observer-motion" data-direction={observerDirection}>
          {observerVelocityMPerS === 0 ? (
            <text x={observerX} y="76" textAnchor="middle" className="senior-doppler-speed">vₒ = 0</text>
          ) : (
            <>
              <line x1={observerX} y1="75" x2={observerArrowEnd} y2="75" className="senior-doppler-observer-arrow" markerEnd="url(#doppler-arrowhead)" />
              <text x={observerX} y="58" textAnchor="middle" className="senior-doppler-speed">vₒ {signedSpeed(observerVelocityMPerS)} m/s</text>
            </>
          )}
        </g>

        <rect x="78" y="132" width="58" height="52" rx="14" className="senior-doppler-source" />
        <text x="107" y="163" textAnchor="middle" className="senior-doppler-source-label">S</text>
        <text x="107" y="205" textAnchor="middle" className="senior-doppler-label">声源</text>
        {Array.from({ length: visibleFronts }, (_, index) => {
          const x = firstWavefrontX + index * waveSpacing;
          return <line key={index} data-testid="doppler-wavefront" data-index={index} x1={x} y1="120" x2={x} y2="196" className="senior-doppler-wavefront" />;
        })}
        <line x1={firstWavefrontX} y1="220" x2={firstWavefrontX + waveSpacing} y2="220" className="senior-doppler-wavelength" markerStart="url(#doppler-dimension-arrowhead)" markerEnd="url(#doppler-dimension-arrowhead)" />
        <text x={firstWavefrontX + waveSpacing / 2} y="241" textAnchor="middle" className="senior-doppler-wavelength-label">λ₊</text>

        <circle cx={observerX} cy="158" r="24" className="senior-doppler-observer" />
        <circle cx={observerX} cy="158" r="7" className="senior-doppler-observer-center" />
        <text x={observerX} y="205" textAnchor="middle" className="senior-doppler-label">观察者 O</text>
        <text x="28" y="270" className="senior-doppler-explanation" data-testid="doppler-explanation">{explanation}</text>
        <text x="28" y="294" className="senior-doppler-note">波峰间距按 λ₊ 归一化示意；讲解进度切换推理步骤，不代表物理时间或实际距离比例。</text>
      </svg>

      <div className="senior-doppler-readouts" data-testid="doppler-readouts">
        <div><span>静止声源参考波长 λ₀</span><strong>{state.stationarySourceWavelengthM.toFixed(3)} m</strong></div>
        <div><span>前方波长 λ₊</span><strong>{state.forwardWavelengthM.toFixed(3)} m</strong></div>
        <div><span>观察者相对遇波速度 v−vₒ</span><strong>{state.observerRelativeWaveSpeedMPerS.toFixed(1)} m/s</strong></div>
        <div><span>接收频率 fₒ</span><strong>{state.observedFrequencyHz.toFixed(2)} Hz</strong></div>
        <div><span>频移 fₒ−fₛ</span><strong>{state.frequencyShiftHz >= 0 ? '+' : ''}{state.frequencyShiftHz.toFixed(2)} Hz</strong></div>
      </div>
      <p className="senior-doppler-note">声源和观察者速度均以 +x 为正；观察者位于声源前方。仅适用于亚声速、恒速、经典声波模型。</p>
    </div>
  );
}
