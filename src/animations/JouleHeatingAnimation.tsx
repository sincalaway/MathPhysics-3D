import { jouleHeatingState } from '../lib/jouleHeating';
import type { AnimationProps } from './types';

const significant = new Intl.NumberFormat('en-US', {
  minimumSignificantDigits: 3,
  maximumSignificantDigits: 3,
});

const steps = [
  '第 1 步 / 3 · 研究对象：稳态电流通过恒定欧姆电阻',
  '第 2 步 / 3 · 电阻耗散功率：P = I²R',
  '第 3 步 / 3 · 恒功率区间：Q = PΔt = I²RΔt',
];

export default function JouleHeatingAnimation({ params, progress }: AnimationProps) {
  const currentA = params.currentA ?? 0.5;
  const resistanceOhm = params.resistanceOhm ?? 20;
  const durationMinutes = params.durationMinutes ?? 1;
  const durationSeconds = durationMinutes * 60;
  const state = jouleHeatingState(currentA, resistanceOhm, durationSeconds);
  const boundedProgress = Math.min(1, Math.max(0, progress));
  const stepIndex = Math.min(2, Math.floor(boundedProgress * 3));
  const stepEquation = [
    `恒定 I = ${significant.format(currentA)} A，R = ${resistanceOhm.toFixed(1)} Ω`,
    `电阻功率：P = I²R = ${significant.format(state.powerW)} W`,
    `产生热量：Q = PΔt = ${significant.format(state.heatJ)} J`,
  ][stepIndex];
  const selectedX = 92 + 430 * durationMinutes / 10;
  const selectedY = 266 - 100 * durationMinutes / 10;
  const ariaLabel = `焦耳定律示意：理想稳态直流电流 ${significant.format(currentA)} 安培通过恒定欧姆电阻 ${resistanceOhm.toFixed(1)} 欧姆，持续 ${durationMinutes} 分钟即 ${durationSeconds} 秒；电阻耗散功率 ${significant.format(state.powerW)} 瓦，产生热量 ${significant.format(state.heatJ)} 焦耳，等于 ${significant.format(state.heatWh)} 瓦时。下方图表为归一化示意，表示固定电流和电阻时热量与持续时间成正比，不表示温度变化。`;

  return (
    <div className="physics-model-stage joule-heating-stage">
      <svg className="physics-visual joule-heating-visual" viewBox="0 0 620 320" role="img" aria-label={ariaLabel}>
        <defs>
          <marker id="joule-heating-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto">
            <path d="M 0 0 L 10 5 L 0 10 z" fill="#70d8c0" />
          </marker>
        </defs>
        <text x="310" y="22" textAnchor="middle" className="joule-heading">焦耳定律 · 理想稳态直流电阻</text>
        <path d="M 108 65 H 218 M 398 65 H 496 V 124 H 108 V 92 M 108 75 V 65" className="joule-wire" />
        <path d="M 218 65 L 232 65 L 242 52 L 256 78 L 270 52 L 284 78 L 298 52 L 312 78 L 326 52 L 340 78 L 354 52 L 368 78 L 382 52 L 398 65" className="joule-resistor" />
        <line x1="92" y1="75" x2="124" y2="75" className="joule-battery joule-battery--positive" />
        <line x1="99" y1="92" x2="117" y2="92" className="joule-battery" />
        <text x="128" y="80" className="joule-polarity">+</text>
        <text x="123" y="98" className="joule-polarity">−</text>
        <text x="52" y="88" textAnchor="middle" className="joule-label">直流源</text>
        <text x="308" y="43" textAnchor="middle" className="joule-label">恒定电阻 R = {resistanceOhm.toFixed(1)} Ω</text>
        <line x1="146" y1="65" x2="187" y2="65" className="joule-current" markerEnd="url(#joule-heating-arrow)" />
        <line x1="496" y1="78" x2="496" y2="108" className="joule-current" markerEnd="url(#joule-heating-arrow)" />
        <line x1="450" y1="124" x2="410" y2="124" className="joule-current" markerEnd="url(#joule-heating-arrow)" />
        <path d="M 265 44 C 258 37 272 34 265 27 M 309 44 C 302 37 316 34 309 27 M 353 44 C 346 37 360 34 353 27" className="joule-heat-waves" />
        <text x="308" y="145" textAnchor="middle" className="joule-caption">外电路常规电流方向；橙色波纹只示意电能转化为内能</text>
        <text x="310" y="174" textAnchor="middle" className="joule-equation" data-testid="joule-heating-equation">{stepEquation}</text>

        <line x1="92" y1="266" x2="522" y2="266" className="joule-axis" />
        <line x1="92" y1="266" x2="92" y2="198" className="joule-axis" />
        <line x1="92" y1="266" x2="522" y2="166" className="joule-graph-line" />
        <line x1={selectedX} y1={selectedY} x2={selectedX} y2="266" className="joule-graph-guide" />
        <circle cx={selectedX} cy={selectedY} r="5" className="joule-graph-point" />
        <text x="72" y="204" textAnchor="end" className="joule-axis-label">Q（示意）</text>
        <text x="92" y="285" textAnchor="middle" className="joule-axis-label">0</text>
        <text x="522" y="285" textAnchor="middle" className="joule-axis-label">10 min</text>
        <text x="310" y="307" textAnchor="middle" className="joule-caption">固定 I、R 时，Q 随持续时间 Δt 线性增加；纵轴为归一化示意比例，不对应读数数值</text>
      </svg>

      <div className="joule-heating-readouts" data-testid="joule-heating-readout" aria-live="polite">
        <div><span>稳定电流 I</span><strong>{significant.format(currentA)} A</strong></div>
        <div><span>恒定电阻 R</span><strong>{resistanceOhm.toFixed(1)} Ω</strong></div>
        <div><span>持续时间 Δt</span><strong>{durationMinutes} min（{durationSeconds} s）</strong></div>
        <div><span>电阻功率 P = I²R</span><strong>{significant.format(state.powerW)} W</strong></div>
        <div><span>产生热量 Q</span><strong>{significant.format(state.heatJ)} J</strong></div>
        <div><span>热量换算</span><strong>{significant.format(state.heatWh)} Wh</strong></div>
      </div>
      <p className="joule-heating-step" data-testid="joule-heating-step" aria-live="polite">{steps[stepIndex]}</p>
      <p className="joule-heating-note">动画进度只切换公式讲解，不代表真实通电时间；本模型固定电流和电阻，不预测温度、热容量或散热。焦耳定律中的 Q 是热量，不是电荷量。</p>
    </div>
  );
}
