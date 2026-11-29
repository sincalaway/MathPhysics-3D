import { seriesParallelCircuitState, type SeriesParallelCircuitMode } from '../lib/physics';
import type { AnimationProps } from './types';

const arrowId = 'series-parallel-current-arrow';

function Resistor({ x, y, vertical = false }: { x: number; y: number; vertical?: boolean }) {
  const points = vertical
    ? `M ${x} ${y} l 0 10 l -10 8 l 20 12 l -20 12 l 20 12 l -20 12 l 20 12 l -10 8 l 0 10`
    : `M ${x} ${y} l 12 0 l 8 -10 l 15 20 l 15 -20 l 15 20 l 15 -20 l 15 20 l 15 -20 l 8 10 l 12 0`;
  return <path d={points} className="series-parallel-resistor" />;
}

export default function SeriesParallelCircuitAnimation({ params, progress }: AnimationProps) {
  const mode: SeriesParallelCircuitMode = params.connectionMode === 1 ? 'parallel' : 'series';
  const voltage = params.voltage ?? 6;
  const resistance1 = params.resistance1 ?? 20;
  const resistance2 = params.resistance2 ?? 30;
  const state = seriesParallelCircuitState(mode, voltage, resistance1, resistance2);
  const dashOffset = (1 - progress) * 24;
  const modeLabel = mode === 'series' ? '串联' : '并联';

  return (
    <div className="senior-physics-stage series-parallel-stage">
      <svg
        className="senior-physics-svg series-parallel-svg"
        viewBox="0 0 700 286"
        role="img"
        aria-label={`${modeLabel}电路：电源电压 ${voltage.toFixed(1)} 伏，电阻一 ${resistance1.toFixed(0)} 欧姆，电阻二 ${resistance2.toFixed(0)} 欧姆；总电流 ${state.sourceCurrent.toFixed(2)} 安培，电阻一电压 ${state.voltage1.toFixed(2)} 伏、电流 ${state.current1.toFixed(2)} 安培，电阻二电压 ${state.voltage2.toFixed(2)} 伏、电流 ${state.current2.toFixed(2)} 安培；外电路常规电流由电源正极流向负极`}
      >
        <defs>
          <marker id={arrowId} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#70d8c0" />
          </marker>
        </defs>
        <text x="350" y="24" textAnchor="middle" className="senior-physics-title">{modeLabel}电路 · 理想直流电源</text>
        {mode === 'series' ? (
          <>
            <path d="M 112 113 V 68 H 213 M 327 68 H 373 M 493 68 H 570 V 226 H 112 V 183" className="series-parallel-wire" />
            <path d="M 112 113 V 68 H 213 M 327 68 H 373 M 493 68 H 570 V 226 H 112 V 183" className="series-parallel-current-trace" style={{ strokeDashoffset: dashOffset }} />
            <Resistor x={213} y={68} />
            <Resistor x={373} y={68} />
            <line x1="92" y1="113" x2="132" y2="113" className="series-parallel-battery series-parallel-battery--positive" />
            <line x1="101" y1="183" x2="123" y2="183" className="series-parallel-battery" />
            <text x="137" y="117" className="series-parallel-polarity">+</text>
            <text x="128" y="188" className="series-parallel-polarity">−</text>
            <text x="42" y="151" className="senior-physics-small">电源 {voltage.toFixed(1)} V</text>
            <text x="270" y="120" textAnchor="middle" className="series-parallel-label">R₁={resistance1.toFixed(0)} Ω · U₁={state.voltage1.toFixed(2)} V</text>
            <text x="430" y="120" textAnchor="middle" className="series-parallel-label">R₂={resistance2.toFixed(0)} Ω · U₂={state.voltage2.toFixed(2)} V</text>
            <line x1="155" y1="68" x2="190" y2="68" className="series-parallel-direction" markerEnd={`url(#${arrowId})`} />
            <text x="170" y="53" textAnchor="middle" className="series-parallel-current-label">I=I₁=I₂</text>
            <line x1="550" y1="112" x2="550" y2="148" className="series-parallel-direction" markerEnd={`url(#${arrowId})`} />
            <line x1="508" y1="226" x2="470" y2="226" className="series-parallel-direction" markerEnd={`url(#${arrowId})`} />
            <text x="350" y="266" textAnchor="middle" className="series-parallel-caption">单一路径：电流处处相同；电源电压分配到各电阻</text>
          </>
        ) : (
          <>
            <path d="M 112 113 V 70 H 585 M 112 183 V 226 H 585 M 294 70 V 103 M 294 199 V 226 M 467 70 V 103 M 467 199 V 226" className="series-parallel-wire" />
            <path d="M 112 113 V 70 H 585 M 112 183 V 226 H 585 M 294 70 V 103 M 294 199 V 226 M 467 70 V 103 M 467 199 V 226" className="series-parallel-current-trace" style={{ strokeDashoffset: dashOffset }} />
            <Resistor x={294} y={103} vertical />
            <Resistor x={467} y={103} vertical />
            <line x1="92" y1="113" x2="132" y2="113" className="series-parallel-battery series-parallel-battery--positive" />
            <line x1="101" y1="183" x2="123" y2="183" className="series-parallel-battery" />
            <text x="137" y="117" className="series-parallel-polarity">+</text>
            <text x="128" y="188" className="series-parallel-polarity">−</text>
            <text x="42" y="151" className="senior-physics-small">电源 {voltage.toFixed(1)} V</text>
            <text x="294" y="98" textAnchor="middle" className="series-parallel-label">R₁={resistance1.toFixed(0)} Ω</text>
            <text x="467" y="98" textAnchor="middle" className="series-parallel-label">R₂={resistance2.toFixed(0)} Ω</text>
            <line x1="185" y1="70" x2="226" y2="70" className="series-parallel-direction" markerEnd={`url(#${arrowId})`} />
            <text x="205" y="53" textAnchor="middle" className="series-parallel-current-label">I</text>
            <line x1="294" y1="112" x2="294" y2="138" className="series-parallel-direction" markerEnd={`url(#${arrowId})`} />
            <text x="315" y="141" className="series-parallel-current-label">I₁</text>
            <line x1="467" y1="112" x2="467" y2="138" className="series-parallel-direction" markerEnd={`url(#${arrowId})`} />
            <text x="488" y="141" className="series-parallel-current-label">I₂</text>
            <text x="294" y="218" textAnchor="middle" className="series-parallel-label">U₁={state.voltage1.toFixed(2)} V</text>
            <text x="467" y="218" textAnchor="middle" className="series-parallel-label">U₂={state.voltage2.toFixed(2)} V</text>
            <line x1="555" y1="226" x2="516" y2="226" className="series-parallel-direction" markerEnd={`url(#${arrowId})`} />
            <text x="350" y="266" textAnchor="middle" className="series-parallel-caption">同两节点：各支路电压等于电源电压；总电流为支路电流之和</text>
          </>
        )}
      </svg>
      <div className="senior-physics-readouts series-parallel-readouts" data-testid="series-parallel-readout" aria-live="polite">
        <div><span>等效电阻 R{mode === 'series' ? 'ₛ' : 'ₚ'}</span><strong>{state.equivalentResistance.toFixed(2)} Ω</strong></div>
        <div><span>电源总电流 I</span><strong>{state.sourceCurrent.toFixed(2)} A</strong></div>
        <div><span>电阻一 · U₁ / I₁</span><strong>{state.voltage1.toFixed(2)} V / {state.current1.toFixed(2)} A</strong></div>
        <div><span>电阻二 · U₂ / I₂</span><strong>{state.voltage2.toFixed(2)} V / {state.current2.toFixed(2)} A</strong></div>
      </div>
      <p className="senior-physics-note">虚线与箭头表示电源外常规电流方向，不表示真实电荷漂移速度；假设两个欧姆电阻工作条件不变，忽略导线电阻和电源内阻。动画进度只控制方向示意，不改变电学读数。</p>
    </div>
  );
}
