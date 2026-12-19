import {
  MOTIONAL_EMF_INITIAL_POSITION_M,
  MOTIONAL_EMF_MAX_SPEED_M_PER_S,
  MOTIONAL_EMF_MODEL_DURATION_S,
  seniorMotionalEmfState,
} from '../lib/seniorMotionalEmf';
import type { AnimationProps } from './types';

const f = (number: number, digits = 3) => (Math.abs(number) < 0.0005 ? 0 : number).toFixed(digits).replace('-', '−');
const value = (params: Record<string, number>, key: string, fallback: number) => Number.isFinite(params[key]) ? params[key] : fallback;

export default function SeniorMotionalEmfAnimation({ params, progress }: AnimationProps) {
  const fieldMagnitudeT = Math.max(0, Math.min(1.5, value(params, 'fieldMagnitudeT', 0.5)));
  const fieldDirection = value(params, 'fieldDirection', -1) < 0 ? -1 : 1;
  const rodLengthM = Math.max(0.2, Math.min(0.8, value(params, 'rodLengthM', 0.4)));
  const speedMPerS = Math.max(0, Math.min(MOTIONAL_EMF_MAX_SPEED_M_PER_S, value(params, 'speedMPerS', 2)));
  const resistanceOhm = Math.max(1, Math.min(10, value(params, 'resistanceOhm', 4)));
  const safeProgress = Math.max(0, Math.min(1, Number.isFinite(progress) ? progress : 0));
  const state = seniorMotionalEmfState(fieldMagnitudeT, fieldDirection, rodLengthM, speedMPerS, resistanceOhm, safeProgress);
  const rodX = 240 + ((state.positionM - MOTIONAL_EMF_INITIAL_POSITION_M) / (MOTIONAL_EMF_MAX_SPEED_M_PER_S * MOTIONAL_EMF_MODEL_DURATION_S)) * 360;
  const directionLabel = state.currentDirection === 'counterclockwise'
    ? '逆时针（从屏幕正面观察）'
    : state.currentDirection === 'clockwise'
      ? '顺时针（从屏幕正面观察）'
      : '不存在（ε=I=0）';
  const fieldLabel = fieldMagnitudeT === 0 ? 'B=0，无方向符号' : fieldDirection > 0 ? 'B 出屏 ⊙' : 'B 入屏 ⊗';
  const fieldPositions = [
    [275, 185], [365, 185], [455, 185], [545, 185],
    [275, 225], [365, 225], [455, 225], [545, 225],
  ] as const;
  const dataCurrentDirection = state.currentDirection;

  return (
    <div
      className="senior-physics-stage senior-motional-emf-stage"
      role="region"
      tabIndex={0}
      aria-label="滑动导体棒动生电动势示意；可横向滚动，聚焦后使用左右方向键查看；图示不按比例"
      data-testid="senior-motional-emf-2d"
      data-current-direction={dataCurrentDirection}
      data-field-sign={fieldMagnitudeT === 0 ? 0 : fieldDirection}
      data-time-s={state.timeS.toFixed(6)}
      data-position-m={state.positionM.toFixed(6)}
      data-flux-wb={state.fluxWb.toFixed(6)}
      data-emf-v={state.emfV.toFixed(6)}
      data-current-a={state.currentA.toFixed(6)}
      data-input-power-w={state.mechanicalInputPowerW.toFixed(6)}
      data-electrical-power-w={state.electricalPowerW.toFixed(6)}
      data-force-direction={state.magneticForceDirection}
    >
      <svg
        className="senior-physics-svg motional-emf-svg"
        viewBox="0 0 760 370"
        role="img"
        aria-label={`动生电动势示意：${fieldLabel}，模型时间 ${f(state.timeS)} 秒，导体棒位置 ${f(state.positionM)} 米，磁通 ${f(state.fluxWb, 4)} 韦伯，电动势 ${f(state.emfV)} 伏，电流方向${directionLabel}`}
      >
        <defs>
          <marker id="motional-current-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#70d8c0" /></marker>
          <marker id="motional-motion-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#edc879" /></marker>
          <marker id="motional-force-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#ff907c" /></marker>
        </defs>
        <text x="24" y="30" className="senior-physics-title">动生电动势 · 滑动导体棒与楞次定律</text>
        <text x="500" y="62" className="senior-physics-small">{fieldLabel}</text>
        {fieldMagnitudeT > 0 && fieldPositions.map(([x, y]) => (
          <g key={`${x}-${y}`} data-testid="motional-field-symbol" className="motional-field-symbol">
            <circle cx={x} cy={y} r="7" className="motional-field-ring" />
            {fieldDirection > 0
              ? <circle cx={x} cy={y} r="2.4" className="motional-field-dot" />
              : <path d={`M${x - 3} ${y - 3}l6 6M${x + 3} ${y - 3}l-6 6`} className="motional-field-cross" />}
          </g>
        ))}
        <line x1="120" y1="145" x2="650" y2="145" className="motional-rail" data-testid="motional-top-rail" />
        <line x1="120" y1="265" x2="650" y2="265" className="motional-rail" data-testid="motional-bottom-rail" />
        <path d="M120 145L120 166L108 178L132 192L108 206L132 220L108 234L132 248L120 265" className="motional-resistor" data-testid="motional-resistor" />
        <text x="80" y="210" className="senior-physics-small">R</text>
        <text x="132" y="292" className="senior-physics-small">总电阻 R={f(resistanceOhm, 1)} Ω</text>
        <line x1={rodX} y1="145" x2={rodX} y2="265" className="motional-rod" data-testid="motional-rod" />
        <text x={rodX + 11} y="165" className="senior-physics-small">导体棒 ℓ={f(rodLengthM, 1)} m</text>
        {state.currentDirection !== 'none' && (
          <line
            x1={rodX + 13}
            y1={state.currentDirection === 'counterclockwise' ? 250 : 160}
            x2={rodX + 13}
            y2={state.currentDirection === 'counterclockwise' ? 180 : 250}
            className="motional-current"
            markerEnd="url(#motional-current-arrow)"
            data-testid="motional-current-arrow"
            data-direction={state.currentDirection}
          />
        )}
        {speedMPerS > 0 && <line x1={rodX + 45} y1="225" x2={rodX + 93} y2="225" className="motional-motion" markerEnd="url(#motional-motion-arrow)" data-testid="motional-motion-arrow" />}
        {state.magneticForceDirection !== 'none' && <line x1={rodX - 22} y1="200" x2={rodX - 68} y2="200" className="motional-force" markerEnd="url(#motional-force-arrow)" data-testid="motional-force-arrow" />}
        <text x="24" y="325" className="motional-formula">Φ=B_zℓx　　ε_CCW=−dΦ/dt=−B_zℓv　　I=ε/R</text>
        <text x="24" y="350" className="senior-physics-caption">匀强场垂直纸面；棒向右匀速，磁力向左；箭头不按数值比例</text>
      </svg>
      <div className="senior-physics-readouts" aria-live="polite">
        <div><span>模型时间 t</span><strong>{f(state.timeS)} s</strong></div>
        <div><span>棒位置 x</span><strong>{f(state.positionM)} m</strong></div>
        <div><span>扫掠面积 A=ℓx</span><strong>{f(state.sweptAreaM2)} m²</strong></div>
        <div><span>磁通 Φ</span><strong>{f(state.fluxWb, 4)} Wb</strong></div>
        <div><span>有符号电动势 ε</span><strong>{f(state.emfV)} V</strong></div>
        <div><span>有符号电流 I</span><strong>{f(state.currentA)} A</strong></div>
        <div><span>电流方向</span><strong>{directionLabel}</strong></div>
        <div><span>磁力方向与大小</span><strong>{state.magneticForceDirection === 'none' ? '无磁力' : `向左 ${f(state.magneticForceN)} N`}</strong></div>
        <div><span>功率核对</span><strong>F外v={f(state.mechanicalInputPowerW)} W；I²R={f(state.electricalPowerW)} W</strong></div>
      </div>
      <p className="senior-physics-note">磁场正方向为出屏，正电动势/电流方向为从屏幕正面看逆时针；进度映射 0–{f(MOTIONAL_EMF_MODEL_DURATION_S, 0)} s 模型时间，不是现实计时。总电阻集中在左侧示意电阻，忽略导轨、棒和接触点电阻；不含电感、加速度、摩擦、非均匀场或随时间变化的磁场。</p>
    </div>
  );
}
