import { mixedSeriesParallelCircuitState } from '../lib/mixedSeriesParallelCircuit';
import type { AnimationProps } from './types';

const arrowId = 'mixed-series-parallel-current-arrow';

function Resistor({ x, y, vertical = false }: { x: number; y: number; vertical?: boolean }) {
  const points = vertical
    ? `M ${x} ${y} v 8 l -10 8 l 20 12 l -20 12 l 20 12 l -20 12 l 20 12 l -10 8 v 8`
    : `M ${x} ${y} h 10 l 8 -10 l 15 20 l 15 -20 l 15 20 l 15 -20 l 15 20 l 15 -20 l 8 10 h 10`;
  return <path d={points} className="series-parallel-resistor" />;
}

export default function MixedSeriesParallelCircuitAnimation({ params, progress }: AnimationProps) {
  const voltage = params.voltage ?? 12;
  const resistance1 = params.resistance1 ?? 20;
  const resistance2 = params.resistance2 ?? 30;
  const resistance3 = params.resistance3 ?? 60;
  const state = mixedSeriesParallelCircuitState(voltage, resistance1, resistance2, resistance3);
  const dashOffset = (1 - progress) * 24;
  const wirePath = 'M 112 115 V 68 H 205 M 331 68 H 380 M 380 68 H 610 M 430 68 V 106 M 545 68 V 106 M 430 210 V 230 M 545 210 V 230 M 610 230 H 380 M 380 230 H 112 V 185';

  return (
    <div className="senior-physics-stage series-parallel-stage mixed-series-parallel-stage">
      <svg
        className="senior-physics-svg series-parallel-svg mixed-series-parallel-svg"
        viewBox="0 0 720 310"
        role="img"
        aria-label={`R1 串联 R2 与 R3 并联的理想直流电路；电源端电压 ${voltage.toFixed(1)} 伏，R1 ${resistance1.toFixed(0)} 欧姆，R2 ${resistance2.toFixed(0)} 欧姆，R3 ${resistance3.toFixed(0)} 欧姆；并联等效电阻 ${state.parallelResistance.toFixed(2)} 欧姆，总等效电阻 ${state.equivalentResistance.toFixed(2)} 欧姆；总电流和 R1 电流 ${state.sourceCurrent.toFixed(2)} 安培，R2 支路电流 ${state.currentR2.toFixed(2)} 安培，R3 支路电流 ${state.currentR3.toFixed(2)} 安培；外电路常规电流从电源正端经 R1 向右，再经并联支路向下流向负端`}
      >
        <defs>
          <marker id={arrowId} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#70d8c0" />
          </marker>
        </defs>
        <text x="360" y="24" textAnchor="middle" className="senior-physics-title">R₁ 串联（R₂ ∥ R₃）· 理想直流电路</text>
        <path d={wirePath} className="series-parallel-wire" data-testid="mixed-circuit-wire" />
        <path d={wirePath} className="series-parallel-current-trace" style={{ strokeDashoffset: dashOffset }} />
        <Resistor x={205} y={68} />
        <Resistor x={430} y={106} vertical />
        <Resistor x={545} y={106} vertical />
        <line x1="92" y1="115" x2="132" y2="115" className="series-parallel-battery series-parallel-battery--positive" />
        <line x1="101" y1="185" x2="123" y2="185" className="series-parallel-battery" />
        <text x="137" y="119" className="series-parallel-polarity">+</text>
        <text x="128" y="190" className="series-parallel-polarity">−</text>
        <text x="28" y="154" className="senior-physics-small">U={voltage.toFixed(1)} V</text>

        <text x="260" y="43" textAnchor="middle" className="series-parallel-label">R₁={resistance1.toFixed(0)} Ω</text>
        <text x="260" y="101" textAnchor="middle" className="series-parallel-current-label">＋ U₁ −</text>
        <text x="430" y="50" textAnchor="middle" className="series-parallel-label">R₂</text>
        <text x="545" y="50" textAnchor="middle" className="series-parallel-label">R₃</text>
        <text x="453" y="154" className="series-parallel-current-label">＋ U₂ −</text>
        <text x="568" y="154" className="series-parallel-current-label">＋ U₃ −</text>
        <text x="430" y="252" textAnchor="middle" className="series-parallel-label">{resistance2.toFixed(0)} Ω</text>
        <text x="545" y="252" textAnchor="middle" className="series-parallel-label">{resistance3.toFixed(0)} Ω</text>

        <line x1="151" y1="68" x2="190" y2="68" className="series-parallel-direction" markerEnd={`url(#${arrowId})`} />
        <text x="171" y="53" textAnchor="middle" className="series-parallel-current-label">I=I₁</text>
        <line x1="430" y1="75" x2="430" y2="98" className="series-parallel-direction" markerEnd={`url(#${arrowId})`} />
        <text x="409" y="126" textAnchor="end" className="series-parallel-current-label">I₂</text>
        <line x1="545" y1="75" x2="545" y2="98" className="series-parallel-direction" markerEnd={`url(#${arrowId})`} />
        <text x="524" y="126" textAnchor="end" className="series-parallel-current-label">I₃</text>
        <line x1="315" y1="230" x2="274" y2="230" className="series-parallel-direction" markerEnd={`url(#${arrowId})`} />
        <text x="360" y="290" textAnchor="middle" className="series-parallel-caption">分流节点：I=I₂+I₃；串联回路：U=U₁+U₂₃</text>
      </svg>

      <div className="senior-physics-readouts series-parallel-readouts mixed-series-parallel-readouts" data-testid="mixed-series-parallel-readout" aria-live="polite">
        <div><span>并联等效电阻 R₂₃</span><strong>{state.parallelResistance.toFixed(2)} Ω</strong></div>
        <div><span>全电路等效电阻 R_eq</span><strong>{state.equivalentResistance.toFixed(2)} Ω</strong></div>
        <div><span>总电流 I=I₁</span><strong>{state.sourceCurrent.toFixed(2)} A</strong></div>
        <div><span>R₁ · U₁ / I₁</span><strong>{state.voltageR1.toFixed(2)} V / {state.currentR1.toFixed(2)} A</strong></div>
        <div><span>R₂ · U₂ / I₂</span><strong>{state.parallelVoltage.toFixed(2)} V / {state.currentR2.toFixed(2)} A</strong></div>
        <div><span>R₃ · U₃ / I₃</span><strong>{state.parallelVoltage.toFixed(2)} V / {state.currentR3.toFixed(2)} A</strong></div>
      </div>
      <p className="senior-physics-note">箭头表示电源外常规电流方向，电子漂移方向相反；各电阻按电流进入端为正、离开端为负读取电压降。R₂₃ 是等效值而非实体元件。仅适用于图示理想稳态直流欧姆电阻网络，忽略导线电阻和电源内阻；并非任意网络都能作串并联化简。动画进度只控制方向示意。</p>
    </div>
  );
}
