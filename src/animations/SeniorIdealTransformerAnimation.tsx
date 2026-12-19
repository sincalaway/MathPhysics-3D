import { seniorIdealTransformerState } from '../lib/seniorIdealTransformer';
import type { AnimationProps } from './types';

const TAU = 2 * Math.PI;
const GRAPH_X = 622;
const GRAPH_WIDTH = 224;
const GRAPH_BASELINE_Y = 330;

const cleanZero = (number: number, threshold = 1e-10) => Math.abs(number) < threshold ? 0 : number;
const f = (number: number, digits = 2) => cleanZero(number, 0.5 * 10 ** -digits).toFixed(digits).replace('-', '−');
const parameter = (params: Record<string, number>, key: string, fallback: number, min: number, max: number) => {
  const raw = Number.isFinite(params[key]) ? params[key] : fallback;
  return Math.max(min, Math.min(max, raw));
};

function wavePath(amplitude: number) {
  return Array.from({ length: 65 }, (_, index) => {
    const angle = (index / 64) * TAU;
    const x = GRAPH_X + (index / 64) * GRAPH_WIDTH;
    const y = GRAPH_BASELINE_Y - Math.sin(angle) * amplitude;
    return `${index === 0 ? 'M' : 'L'}${x.toFixed(2)} ${y.toFixed(2)}`;
  }).join(' ');
}

export default function SeniorIdealTransformerAnimation({ params, progress }: AnimationProps) {
  const primaryTurns = Math.round(parameter(params, 'primaryTurns', 200, 20, 200));
  const secondaryTurns = Math.round(parameter(params, 'secondaryTurns', 25, 20, 200));
  const primaryVoltageRmsV = parameter(params, 'primaryVoltageRmsV', 120, 12, 120);
  const loadResistanceOhm = parameter(params, 'loadResistanceOhm', 12, 12, 120);
  const safeProgress = Math.max(0, Math.min(1, Number.isFinite(progress) ? progress : 0));
  const phaseRad = safeProgress * TAU;
  const phaseSignal = cleanZero(Math.sin(phaseRad));
  const fluxSignal = cleanZero(Math.cos(phaseRad));
  const state = seniorIdealTransformerState(primaryTurns, secondaryTurns, primaryVoltageRmsV, loadResistanceOhm);
  const rootTwo = Math.sqrt(2);
  const primaryVoltageInstantV = cleanZero(rootTwo * primaryVoltageRmsV * phaseSignal);
  const secondaryVoltageInstantV = cleanZero(rootTwo * state.secondaryVoltageRmsV * phaseSignal);
  const primaryCurrentInstantA = cleanZero(rootTwo * state.primaryCurrentRmsA * phaseSignal);
  const secondaryCurrentInstantA = cleanZero(rootTwo * state.secondaryCurrentRmsA * phaseSignal);
  const phaseDegrees = safeProgress * 360;
  const ratioLabel = state.mode === 'step-up'
    ? `升压 ${f(state.turnsRatio, 3)}:1`
    : state.mode === 'step-down'
      ? `降压 1:${f(1 / state.turnsRatio, 3)}`
      : '1:1 等匝';
  const halfCycleLabel = phaseSignal > 0
    ? '正半周：初级电流流入同名端，次级电流流向负载'
    : phaseSignal < 0
      ? '负半周：电压与电流方向反转，有功功率仍由初级传至负载'
      : '电压与电流瞬时值为零；RMS 读数仍表示整周期有效值';
  const primaryWaveAmplitude = 42 * primaryVoltageRmsV / Math.max(primaryVoltageRmsV, state.secondaryVoltageRmsV);
  const secondaryWaveAmplitude = 42 * state.secondaryVoltageRmsV / Math.max(primaryVoltageRmsV, state.secondaryVoltageRmsV);
  const cursorX = GRAPH_X + safeProgress * GRAPH_WIDTH;
  const primaryWaveY = GRAPH_BASELINE_Y - Math.sin(phaseRad) * primaryWaveAmplitude;
  const secondaryWaveY = GRAPH_BASELINE_Y - Math.sin(phaseRad) * secondaryWaveAmplitude;
  const currentIsVisible = Math.abs(phaseSignal) > 1e-10;
  const primaryArrow = phaseSignal >= 0 ? { x1: 222, x2: 270 } : { x1: 270, x2: 222 };
  const secondaryArrow = phaseSignal >= 0 ? { x1: 435, x2: 483 } : { x1: 483, x2: 435 };
  const fluxArrow = fluxSignal >= 0 ? { x1: 350, x2: 379 } : { x1: 379, x2: 350 };
  const fluxIsVisible = Math.abs(fluxSignal) > 1e-10;
  const fluxDirectionLabel = fluxSignal > 0 ? '正向' : fluxSignal < 0 ? '反向' : '零';

  return (
    <div
      className="senior-physics-stage senior-ideal-transformer-stage"
      role="region"
      tabIndex={0}
      aria-label="理想交流变压器示意图，可横向滚动查看；聚焦后使用左右方向键"
      data-testid="senior-ideal-transformer-2d"
      data-turns-ratio={state.turnsRatio.toFixed(6)}
      data-primary-voltage-rms-v={primaryVoltageRmsV.toFixed(6)}
      data-secondary-voltage-rms-v={state.secondaryVoltageRmsV.toFixed(6)}
      data-primary-current-rms-a={state.primaryCurrentRmsA.toFixed(6)}
      data-secondary-current-rms-a={state.secondaryCurrentRmsA.toFixed(6)}
      data-input-power-w={state.inputPowerW.toFixed(6)}
      data-output-power-w={state.outputPowerW.toFixed(6)}
      data-power-balance-error-w={state.powerBalanceErrorW.toFixed(9)}
      data-phase-rad={phaseRad.toFixed(6)}
      data-phase-deg={phaseDegrees.toFixed(3)}
      data-instant-primary-voltage-v={primaryVoltageInstantV.toFixed(6)}
      data-instant-secondary-voltage-v={secondaryVoltageInstantV.toFixed(6)}
      data-instant-primary-current-a={primaryCurrentInstantA.toFixed(6)}
      data-instant-secondary-current-a={secondaryCurrentInstantA.toFixed(6)}
      data-flux-direction={fluxDirectionLabel}
    >
      <svg
        className="senior-physics-svg senior-ideal-transformer-svg"
        viewBox="0 0 870 410"
        role="img"
        aria-label={`理想变压器：初级 ${primaryTurns} 匝、${f(primaryVoltageRmsV)} 伏有效值；次级 ${secondaryTurns} 匝、${f(state.secondaryVoltageRmsV)} 伏有效值；${ratioLabel}；输入与负载有功功率均为 ${f(state.inputPowerW)} 瓦`}
      >
        <defs>
          <marker id="ideal-transformer-current-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#70d8c0" /></marker>
          <marker id="ideal-transformer-flux-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="#73c8ff" /></marker>
        </defs>
        <text x="22" y="27" className="senior-physics-title">理想交流变压器 · 共享磁通与匝数比</text>
        <text x="26" y="52" className="senior-physics-small">稳态正弦交流 · 有效值关系 · 理想无损耦合</text>

        <circle cx="66" cy="153" r="23" className="ideal-transformer-source" />
        <path d="M50 153 C54 143 59 143 63 153 C67 163 72 163 76 153 C80 143 84 143 87 153" className="ideal-transformer-source-wave" />
        <line x1="66" y1="130" x2="66" y2="105" className="ideal-transformer-wire" />
        <line x1="66" y1="176" x2="66" y2="202" className="ideal-transformer-wire" />
        <path d="M66 105 H274 V91 H330 M66 202 H274 V215 H330" className="ideal-transformer-wire" />
        <text x="30" y="235" className="senior-physics-small">交流源 Vₚ,rms={f(primaryVoltageRmsV, 0)} V</text>
        <text x="235" y="77" className="senior-physics-small">初级 Nₚ={primaryTurns}</text>
        <text x="313" y="84" className="senior-physics-small">•</text>

        <rect x="346" y="78" width="38" height="14" className="ideal-transformer-core" />
        <rect x="346" y="92" width="11" height="120" className="ideal-transformer-core" />
        <rect x="373" y="92" width="11" height="120" className="ideal-transformer-core" />
        <rect x="346" y="212" width="38" height="14" className="ideal-transformer-core" />
        {[96, 123, 150, 177, 204].map((y) => (
          <ellipse key={`primary-${y}`} cx="330" cy={y} rx="18" ry="11" className="ideal-transformer-primary-coil" />
        ))}
        {[96, 123, 150, 177, 204].map((y) => (
          <ellipse key={`secondary-${y}`} cx="400" cy={y} rx="18" ry="11" className="ideal-transformer-secondary-coil" />
        ))}
        {fluxIsVisible && <line {...fluxArrow} y1="85" y2="85" className="ideal-transformer-flux" markerEnd="url(#ideal-transformer-flux-arrow)" data-testid="transformer-flux-arrow" />}
        <text x="345" y="245" className="senior-physics-small">共享铁芯磁通 Φ(t)</text>
        {currentIsVisible && <line {...primaryArrow} y1="105" y2="105" className="ideal-transformer-current" markerEnd="url(#ideal-transformer-current-arrow)" data-testid="transformer-primary-current-arrow" />}

        <path d="M400 91 H557 V132 M557 184 V215 H418" className="ideal-transformer-wire ideal-transformer-wire--secondary" />
        <path d="M557 132 L547 138 L567 146 L547 154 L567 162 L547 170 L557 184" className="ideal-transformer-load" />
        <text x="571" y="162" className="senior-physics-small">R_L={f(loadResistanceOhm, 0)} Ω</text>
        <text x="407" y="77" className="senior-physics-small">次级 Nₛ={secondaryTurns}</text>
        <text x="390" y="84" className="senior-physics-small">•</text>
        <text x="475" y="107" className="senior-physics-small">Vₛ,rms={f(state.secondaryVoltageRmsV, 2)} V</text>
        {currentIsVisible && <line {...secondaryArrow} y1="91" y2="91" className="ideal-transformer-current" markerEnd="url(#ideal-transformer-current-arrow)" data-testid="transformer-secondary-current-arrow" />}
        <text x="26" y="267" className="ideal-transformer-formula">Vₛ/Vₚ=Nₛ/Nₚ · |Iₛ|/|Iₚ|=Nₚ/Nₛ · 平均有功功率相等</text>

        <text x="624" y="53" className="senior-physics-small">同名端电压波形（幅值按比例缩放）</text>
        <line x1={GRAPH_X} y1={GRAPH_BASELINE_Y} x2={GRAPH_X + GRAPH_WIDTH} y2={GRAPH_BASELINE_Y} className="ideal-transformer-graph-axis" />
        <line x1={GRAPH_X} y1="280" x2={GRAPH_X} y2="380" className="ideal-transformer-graph-axis" />
        <path d={wavePath(primaryWaveAmplitude)} className="ideal-transformer-primary-wave" data-testid="transformer-primary-wave" />
        <path d={wavePath(secondaryWaveAmplitude)} className="ideal-transformer-secondary-wave" data-testid="transformer-secondary-wave" />
        <line x1={cursorX} y1="278" x2={cursorX} y2="382" className="ideal-transformer-phase-cursor" />
        <circle cx={cursorX} cy={primaryWaveY} r="4" className="ideal-transformer-primary-point" data-testid="transformer-primary-point" />
        <circle cx={cursorX} cy={secondaryWaveY} r="4" className="ideal-transformer-secondary-point" data-testid="transformer-secondary-point" />
        <text x={GRAPH_X} y="399" className="senior-physics-caption">0</text>
        <text x={GRAPH_X + GRAPH_WIDTH - 20} y="399" className="senior-physics-caption">2π</text>
        <text x="692" y="245" className="senior-physics-caption">φ={f(phaseDegrees, 1)}°</text>
      </svg>

      <div className="senior-physics-readouts" aria-live="polite">
        <div><span>匝数比 Nₛ/Nₚ</span><strong>{f(state.turnsRatio, 4)}（{ratioLabel}）</strong></div>
        <div><span>次级电压 Vₛ,rms</span><strong>{f(state.secondaryVoltageRmsV)} V</strong></div>
        <div><span>次级电流 Iₛ,rms</span><strong>{f(state.secondaryCurrentRmsA, 3)} A</strong></div>
        <div><span>初级电流 Iₚ,rms</span><strong>{f(state.primaryCurrentRmsA, 4)} A</strong></div>
        <div><span>输入平均有功功率</span><strong>{f(state.inputPowerW)} W</strong></div>
        <div><span>负载平均有功功率</span><strong>{f(state.outputPowerW)} W</strong></div>
        <div><span>初级瞬时电压 vₚ</span><strong>{f(primaryVoltageInstantV, 2)} V</strong></div>
        <div><span>次级瞬时电压 vₛ</span><strong>{f(secondaryVoltageInstantV, 2)} V</strong></div>
        <div><span>初级瞬时电流 iₚ</span><strong>{f(primaryCurrentInstantA, 3)} A</strong></div>
        <div><span>次级瞬时电流 iₛ</span><strong>{f(secondaryCurrentInstantA, 3)} A</strong></div>
        <div><span>交流相位与方向</span><strong>{f(phaseDegrees, 1)}°；{halfCycleLabel}</strong></div>
        <div><span>共享磁通方向（示意）</span><strong>{fluxDirectionLabel}</strong></div>
      </div>
      <p className="senior-physics-note">理想变压器假设初、次级各匝共享同一变化磁通；忽略励磁电流、漏磁、绕组电阻、磁滞、涡流、饱和及其他损耗。次级连接纯电阻，电压与负载电流同相。所有 V、I 的稳态读数均为 RMS 有效值，瞬时量按 v=√2 Vᵣₘₛ sinφ、i=√2 Iᵣₘₛ sinφ 计算；Iₛ/Iₚ表示电流大小比，箭头按同名端和向负载的正方向约定。动画进度 p∈[0,1] 只代表一周交流的相位 φ=2πp，不代表物理时间、频率或周期；磁通箭头仅示方向，绕组圈数与电压波形仅示意。输出电压是理想模型读数，不代表现实器件的安全等级或可实现性。稳态直流没有持续变化磁通，不能持续在次级感应电压。</p>
    </div>
  );
}
