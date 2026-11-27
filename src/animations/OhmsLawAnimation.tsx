import { ohmicCurrent } from '../lib/physics';
import type { AnimationProps } from './types';

export default function OhmsLawAnimation({ params, progress }: AnimationProps) {
  const voltage = params.voltage ?? 6;
  const resistance = params.resistance ?? 20;
  const current = ohmicCurrent(voltage, resistance);
  const meterFraction = Math.min(1, Math.max(0, current / 0.6));
  const dashOffset = (1 - progress) * 24;

  return (
    <div className="physics-model-stage ohms-stage">
      <svg className="physics-visual ohms-visual" viewBox="0 0 620 236" role="img" aria-label={`欧姆定律简单电路：电压 ${voltage.toFixed(1)} 伏，电阻 ${resistance.toFixed(0)} 欧姆，电流 ${current.toFixed(2)} 安培；电源外常规电流从正极经电阻流向负极`}>
        <defs>
          <marker id="ohm-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" fill="#70d8c0" /></marker>
        </defs>
        <path d="M 142 63 H 237 M 383 63 H 457 V 172 H 142 V 129 M 142 94 V 63" className="ohms-wire" />
        <path d="M 142 63 H 237 M 383 63 H 457 V 172 H 142 V 129 M 142 94 V 63" className="ohms-current-trace" style={{ strokeDashoffset: dashOffset }} />
        <path d="M 237 63 L 250 63 L 260 49 L 274 77 L 288 49 L 302 77 L 316 49 L 330 77 L 344 49 L 358 77 L 370 63 L 383 63" className="ohms-resistor" />
        <line x1="121" y1="94" x2="163" y2="94" className="ohms-battery ohms-battery--positive" />
        <line x1="130" y1="129" x2="154" y2="129" className="ohms-battery ohms-battery--negative" />
        <text x="165" y="97" className="ohms-polarity">+</text>
        <text x="158" y="133" className="ohms-polarity">−</text>
        <text x="89" y="114" className="physics-svg-label">电源 U</text>
        <text x="310" y="39" textAnchor="middle" className="physics-svg-label">欧姆电阻 R = {resistance.toFixed(0)} Ω</text>
        <line x1="181" y1="63" x2="218" y2="63" className="ohms-direction" markerEnd="url(#ohm-arrow)" />
        <line x1="456" y1="91" x2="456" y2="126" className="ohms-direction" markerEnd="url(#ohm-arrow)" />
        <line x1="411" y1="172" x2="372" y2="172" className="ohms-direction" markerEnd="url(#ohm-arrow)" />
        <text x="310" y="205" textAnchor="middle" className="ohms-caption">闭合直流回路 · 外电路常规电流：正极 → 电阻 → 负极</text>
      </svg>
      <div className="ohms-readouts" aria-live="polite">
        <div><span>电压 U</span><strong>{voltage.toFixed(1)} V</strong></div>
        <div><span>电阻 R</span><strong>{resistance.toFixed(0)} Ω</strong></div>
        <div><span>电流 I = U/R</span><strong>{current.toFixed(2)} A</strong></div>
      </div>
      <div className="ohms-meter" aria-label={`相对演示量程电流条 ${(meterFraction * 100).toFixed(0)}%`}>
        <span>电流读数（演示量程 0–0.60 A）</span>
        <div className="ohms-meter-track"><div className="ohms-meter-fill" style={{ width: `${meterFraction * 100}%` }} /></div>
        <strong>{current.toFixed(2)} A</strong>
      </div>
      <p className="physics-caption">移动虚线仅表示电流方向，进度不表示真实电荷漂移速度；数值严格按当前 U/R 计算，默认忽略导线电阻与电源内阻。</p>
    </div>
  );
}
