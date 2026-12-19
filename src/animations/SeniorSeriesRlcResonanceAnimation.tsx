import { seniorSeriesRlcResonanceState } from '../lib/seniorSeriesRlcResonance';
import type { AnimationProps } from './types';

const clamp = (value: number | undefined, fallback: number, min: number, max: number) => {
  const number = Number.isFinite(value) ? value as number : fallback;
  return Math.min(max, Math.max(min, number));
};
const format = (value: number, digits = 3) => (Math.abs(value) < 0.5 * 10 ** -digits ? '0' : value.toFixed(digits).replace('-', '−'));
const signed = (value: number, digits = 2) => {
  if (Math.abs(value) < 0.5 * 10 ** -digits) return '0';
  return `${value > 0 ? '+' : '−'}${Math.abs(value).toFixed(digits)}`;
};
const normalizedProgress = (value: number) => Math.min(1, Math.max(0, Number.isFinite(value) ? value : 0));
const responseX = (ratio: number) => 100 + ((ratio - 0.2) / 1.8) * 820;
const responseY = (currentFraction: number) => 353 - 130 * currentFraction;

function responsePath(parameters: { inductanceH: number; capacitanceF: number; resistanceOhm: number; sourceVoltageRmsV: number }) {
  return Array.from({ length: 181 }, (_, index) => {
    const ratio = 0.2 + (1.8 * index) / 180;
    const state = seniorSeriesRlcResonanceState({ ...parameters, frequencyRatio: ratio }, 0);
    const x = responseX(ratio);
    const y = responseY(state.currentRmsA / state.resonantCurrentRmsA);
    return `${index === 0 ? 'M' : 'L'}${x.toFixed(2)} ${y.toFixed(2)}`;
  }).join(' ');
}

function wavePath(component: 'source' | 'current', sourceVoltageRmsV: number, stateAt: (progress: number) => ReturnType<typeof seniorSeriesRlcResonanceState>) {
  return Array.from({ length: 161 }, (_, index) => {
    const progress = index / 160;
    const state = stateAt(progress);
    const normalized = component === 'source'
      ? state.sourceVoltageInstantaneousV / (Math.SQRT2 * sourceVoltageRmsV)
      : state.currentInstantaneousA / state.currentPeakA;
    const x = 100 + 820 * progress;
    const y = 523 - 48 * normalized;
    return `${index === 0 ? 'M' : 'L'}${x.toFixed(2)} ${y.toFixed(2)}`;
  }).join(' ');
}

export default function SeniorSeriesRlcResonanceAnimation({ params, progress }: AnimationProps) {
  const inductanceH = clamp(params.inductanceH, 0.01, 0.005, 0.05);
  const capacitanceF = clamp(params.capacitanceF, 0.0001, 0.00001, 0.0001);
  const resistanceOhm = clamp(params.resistanceOhm, 10, 2, 20);
  const sourceVoltageRmsV = clamp(params.sourceVoltageRmsV, 12, 6, 24);
  const frequencyRatio = clamp(params.frequencyRatio, 1, 0.2, 2);
  const normalized = normalizedProgress(progress);
  const parameters = { inductanceH, capacitanceF, resistanceOhm, sourceVoltageRmsV, frequencyRatio };
  const state = seniorSeriesRlcResonanceState(parameters, normalized);
  const stateAt = (phaseProgress: number) => seniorSeriesRlcResonanceState(parameters, phaseProgress);
  const phaseDegrees = (state.phaseAngleRad * 180) / Math.PI;
  const phaseType = state.netReactanceOhm > 0 ? 'inductive' : state.netReactanceOhm < 0 ? 'capacitive' : 'resonance';
  const phaseLabel = phaseType === 'inductive' ? '感性：电源电压超前电流' : phaseType === 'capacitive' ? '容性：电流超前电源电压' : '共振：电压与电流同相';
  const waveCursorX = 100 + 820 * normalized;
  const currentFraction = state.currentRmsA / state.resonantCurrentRmsA;
  const markerX = Number(responseX(frequencyRatio).toFixed(2));
  const markerY = Number(responseY(currentFraction).toFixed(2));
  const phasor = { x: 825, y: 137, scale: 76 };
  const currentPhase = state.phaseRad - state.phaseAngleRad;
  const resistorEnd = {
    x: phasor.x + phasor.scale * state.powerFactor * Math.cos(currentPhase),
    y: phasor.y - phasor.scale * state.powerFactor * Math.sin(currentPhase),
  };
  const sourceEnd = {
    x: phasor.x + phasor.scale * Math.cos(state.phaseRad),
    y: phasor.y - phasor.scale * Math.sin(state.phaseRad),
  };
  const phasorLabel = `受迫串联 RLC 正弦稳态：驱动频率 ${format(state.frequencyHz, 3)} Hz，固有共振频率 ${format(state.resonantFrequencyHz, 3)} Hz，频率比 f/f₀=${format(frequencyRatio, 2)}；阻抗 ${format(state.impedanceOhm, 3)} 欧姆，RMS 电流 ${format(state.currentRmsA, 3)} 安，净电抗 ${signed(state.netReactanceOhm, 2)} 欧姆，相位角 φ=${signed(phaseDegrees, 2)} 度，${phaseLabel}；功率因数 ${format(state.powerFactor, 3)}，平均有功功率 ${format(state.averagePowerW, 3)} 瓦；相位进度 ${format(normalized * 100, 0)}%，当前电源电压 ${format(state.sourceVoltageInstantaneousV, 3)} 伏、电流 ${format(state.currentInstantaneousA, 3)} 安。`;

  return (
    <div className="senior-series-rlc-resonance-stage" role="region" tabIndex={0} data-testid="senior-series-rlc-resonance-2d"
      data-frequency-ratio={frequencyRatio.toFixed(6)} data-resonant-frequency-hz={state.resonantFrequencyHz.toFixed(6)} data-frequency-hz={state.frequencyHz.toFixed(6)}
      data-x-l-ohm={state.inductiveReactanceOhm.toFixed(6)} data-x-c-ohm={state.capacitiveReactanceOhm.toFixed(6)} data-net-reactance-ohm={state.netReactanceOhm.toFixed(6)}
      data-impedance-ohm={state.impedanceOhm.toFixed(6)} data-current-rms-a={state.currentRmsA.toFixed(6)} data-resonance-current-rms-a={state.resonantCurrentRmsA.toFixed(6)}
      data-phase-angle-rad={state.phaseAngleRad.toFixed(6)} data-phase-type={phaseType} data-power-factor={state.powerFactor.toFixed(6)}
      data-average-power-w={state.averagePowerW.toFixed(6)} data-phase-progress={normalized.toFixed(6)} data-time-s={state.timeS.toFixed(9)}
      data-source-v={state.sourceVoltageInstantaneousV.toFixed(9)} data-current-a={state.currentInstantaneousA.toFixed(9)} data-kvl-error-v={state.instantaneousKvlErrorV.toFixed(12)}
      aria-label="受迫串联 RLC 正弦稳态与共振图，可横向滚动；聚焦后使用左右方向键查看">
      <svg className="senior-series-rlc-resonance-svg" viewBox="0 0 1040 650" role="img" aria-label={phasorLabel}>
        <defs>
          <marker id="series-rlc-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 0 L 10 5 L 0 10 z" /></marker>
        </defs>
        <text x="28" y="30" className="series-rlc-title">受迫串联 RLC 正弦稳态 · 扫频与共振</text>
        <text x="28" y="53" className="series-rlc-formula">Xₗ=ωL　X꜀=1/(ωC)　Z=√[R²+(Xₗ−X꜀)²]　Iᵣₘₛ=Vᵣₘₛ/Z　ω₀=1/√(LC)</text>
        <text x="28" y="73" className="series-rlc-formula">φ=atan2(Xₗ−X꜀, R)　cosφ=R/Z　P̄=VᵣₘₛIᵣₘₛcosφ=Iᵣₘₛ²R</text>

        <g aria-hidden="true">
          <text x="34" y="103" className="series-rlc-subtitle">理想受迫串联回路</text>
          <line x1="79" y1="120" x2="79" y2="178" className="series-rlc-wire" />
          <circle cx="79" cy="149" r="23" className="series-rlc-source" />
          <path d="M64 149 C68 137 73 137 77 149 C81 161 86 161 90 149" className="series-rlc-source-wave" />
          <text x="34" y="192" className="series-rlc-small">vₛ(t)</text>
          <line x1="102" y1="120" x2="151" y2="120" className="series-rlc-wire" />
          <path d="M151 120 L164 120 L174 106 L190 134 L206 106 L222 134 L238 106 L254 134 L264 120 L280 120" className="series-rlc-resistor" />
          <line x1="280" y1="120" x2="323" y2="120" className="series-rlc-wire" />
          <path d="M323 120 C323 101 345 101 345 120 C345 139 367 139 367 120 C367 101 389 101 389 120 C389 139 411 139 411 120" className="series-rlc-inductor" />
          <line x1="411" y1="120" x2="450" y2="120" className="series-rlc-wire" />
          <line x1="450" y1="104" x2="450" y2="136" className="series-rlc-capacitor" />
          <line x1="462" y1="104" x2="462" y2="136" className="series-rlc-capacitor" />
          <line x1="462" y1="120" x2="505" y2="120" className="series-rlc-wire" />
          <line x1="505" y1="120" x2="505" y2="178" className="series-rlc-wire" />
          <line x1="505" y1="178" x2="79" y2="178" className="series-rlc-wire" />
          <line x1="114" y1="111" x2="145" y2="111" className="series-rlc-current-arrow" markerEnd="url(#series-rlc-arrow)" />
          <text x="118" y="101" className="series-rlc-small">i(t)</text>
          <text x="198" y="99" className="series-rlc-small">R={format(resistanceOhm, 1)} Ω</text>
          <text x="342" y="93" className="series-rlc-small">L={format(inductanceH * 1000, 1)} mH</text>
          <text x="431" y="158" className="series-rlc-small">C={format(capacitanceF * 1e6, 1)} μF</text>
          <text x="525" y="124" className="series-rlc-small">f={format(state.frequencyHz, 2)} Hz</text>

          <text x="676" y="90" className="series-rlc-subtitle">旋转相量：播放进度改变绝对相位</text>
          <line x1={phasor.x - 82} y1={phasor.y} x2={phasor.x + 82} y2={phasor.y} className="series-rlc-axis" />
          <line x1={phasor.x} y1={phasor.y - 67} x2={phasor.x} y2={phasor.y + 67} className="series-rlc-axis" />
          <line x1={phasor.x} y1={phasor.y} x2={resistorEnd.x} y2={resistorEnd.y} className="series-rlc-vector-resistor" markerEnd="url(#series-rlc-arrow)" />
          {phaseType !== 'resonance' && <line x1={resistorEnd.x} y1={resistorEnd.y} x2={sourceEnd.x} y2={sourceEnd.y} className="series-rlc-vector-reactive" markerEnd="url(#series-rlc-arrow)" />}
          <line x1={phasor.x} y1={phasor.y} x2={sourceEnd.x} y2={sourceEnd.y} className="series-rlc-vector-source" markerEnd="url(#series-rlc-arrow)" />
          <text x="682" y="185" className="series-rlc-legend-resistor">Vᵣ 与 I 同相</text>
          <text x="801" y="185" className="series-rlc-legend-reactive">Vₗ−V꜀</text>
          <text x="900" y="185" className="series-rlc-legend-source">Vₛ</text>
          <text x="927" y="139" className="series-rlc-small">φ={signed(phaseDegrees, 1)}°</text>
        </g>

        <g aria-hidden="true">
          <text x="28" y="220" className="series-rlc-subtitle">频率响应：RMS 电流 / 共振时最大 RMS 电流</text>
          <line x1="100" y1="353" x2="920" y2="353" className="series-rlc-axis" />
          <line x1="100" y1="235" x2="100" y2="353" className="series-rlc-axis" />
          <line x1="100" y1="223" x2="920" y2="223" className="series-rlc-guide" />
          <line x1="464.44" y1="223" x2="464.44" y2="353" className="series-rlc-resonance-line" />
          <text x="73" y="228" className="series-rlc-axis-label">1</text><text x="77" y="357" className="series-rlc-axis-label">0</text>
          <text x="92" y="372" className="series-rlc-axis-label">0.2</text><text x="454" y="372" className="series-rlc-axis-label">1.0</text><text x="908" y="372" className="series-rlc-axis-label">2.0</text>
          <text x="422" y="239" className="series-rlc-axis-label">共振 f=f₀</text>
          <path data-testid="rlc-resonance-response-curve" d={responsePath({ inductanceH, capacitanceF, resistanceOhm, sourceVoltageRmsV })} className="series-rlc-response-curve" />
          <line data-testid="rlc-resonance-response-cursor" x1={markerX} y1={markerY} x2={markerX} y2="353" className="series-rlc-response-cursor" />
          <circle data-testid="rlc-resonance-response-point" cx={markerX} cy={markerY} r="6" className="series-rlc-response-point" />
          <text x={Math.min(760, Math.max(110, markerX - 54))} y={Math.max(245, markerY - 13)} className="series-rlc-axis-label">f/f₀={format(frequencyRatio, 2)}</text>
          <text x="815" y="241" className="series-rlc-axis-label">驱动频率比 f/f₀</text>
        </g>

        <g aria-hidden="true">
          <text x="28" y="414" className="series-rlc-subtitle">一个交流周期内的瞬时波形（分别按各自峰值归一化）</text>
          <line x1="100" y1="523" x2="920" y2="523" className="series-rlc-axis" />
          <line x1="100" y1="465" x2="100" y2="581" className="series-rlc-axis" />
          <line x1="100" y1="475" x2="920" y2="475" className="series-rlc-guide" />
          <line x1="100" y1="571" x2="920" y2="571" className="series-rlc-guide" />
          <text x="77" y="480" className="series-rlc-axis-label">+1</text><text x="82" y="527" className="series-rlc-axis-label">0</text><text x="77" y="575" className="series-rlc-axis-label">−1</text>
          <path data-testid="rlc-source-wave" d={wavePath('source', sourceVoltageRmsV, stateAt)} className="series-rlc-wave-source" />
          <path data-testid="rlc-current-wave" d={wavePath('current', sourceVoltageRmsV, stateAt)} className="series-rlc-wave-current" />
          <line data-testid="rlc-resonance-wave-cursor" x1={waveCursorX} y1="463" x2={waveCursorX} y2="583" className="series-rlc-wave-cursor" />
          <text x="100" y="598" className="series-rlc-axis-label">0</text><text x="503" y="598" className="series-rlc-axis-label">T/2</text><text x="899" y="598" className="series-rlc-axis-label">T</text>
          <line x1="662" y1="433" x2="687" y2="433" className="series-rlc-wave-source" /><text x="694" y="437" className="series-rlc-legend-source">vₛ/V̂ₛ</text>
          <line x1="767" y1="433" x2="792" y2="433" className="series-rlc-wave-current" /><text x="799" y="437" className="series-rlc-legend-current">i/Î</text>
          <text x="28" y="631" className="series-rlc-small">相量箭头随相位旋转；频率响应点随 f/f₀ 移动。进度 p 映射 θ=2πp 的单周期相位，模型时间 t=p/f；播放速度不代表真实时间。</text>
        </g>
      </svg>

      <div className="senior-series-rlc-resonance-readouts">
        <div><span>驱动频率 f / 共振频率 f₀</span><strong data-testid="rlc-frequency-readout">{format(state.frequencyHz, 3)} / {format(state.resonantFrequencyHz, 3)} Hz</strong></div>
        <div><span>电抗差 Xₗ−X꜀ / 阻抗 Z</span><strong data-testid="rlc-impedance-readout">{signed(state.netReactanceOhm, 2)} / {format(state.impedanceOhm, 3)} Ω</strong></div>
        <div><span>RMS 电流 I / 共振峰值 Vᵣₘₛ/R</span><strong data-testid="rlc-current-readout">{format(state.currentRmsA, 3)} / {format(state.resonantCurrentRmsA, 3)} A</strong></div>
        <div><span>相位 φ / 功率因数 cosφ</span><strong data-testid="rlc-phase-readout">{signed(phaseDegrees, 2)}° / {format(state.powerFactor, 3)}</strong></div>
        <div><span>平均有功功率 P̄</span><strong data-testid="rlc-power-readout">{format(state.averagePowerW, 3)} W</strong></div>
        <div><span>当前瞬时 vₛ / i</span><strong data-testid="rlc-instantaneous-readout">{format(state.sourceVoltageInstantaneousV, 3)} V / {format(state.currentInstantaneousA, 3)} A</strong></div>
      </div>
      <p className="senior-series-rlc-resonance-note">{phaseLabel}。R、L、C 视为理想元件，所列电压与电流读数注明 RMS 或瞬时值；只展示正弦稳态，不模拟接通、断开时的暂态响应。低于共振时 X꜀&gt;Xₗ，高于共振时 Xₗ&gt;X꜀；共振时 Z=R，电流达到 Vᵣₘₛ/R。</p>
    </div>
  );
}
