import { densityGramsPerCubicCentimeter } from '../lib/physics';
import type { AnimationProps } from './types';

const initialCylinderReading = 100;
const cylinderBottom = 190;
const cylinderHeight = 112;
const cylinderMaximum = 700;

function levelY(reading: number): number {
  return cylinderBottom - reading / cylinderMaximum * cylinderHeight;
}

export default function DensityMeasurementAnimation({ params, progress }: AnimationProps) {
  const massGram = params.massGram ?? 270;
  const volumeCm3 = params.volumeCm3 ?? 100;
  const density = densityGramsPerCubicCentimeter(massGram, volumeCm3);
  const step = progress < 1 / 3 ? 0 : progress < 2 / 3 ? 1 : 2;
  const immersion = Math.min(1, Math.max(0, (progress - 0.25) / 0.45));
  const currentReading = initialCylinderReading + volumeCm3 * immersion;
  const beforeY = levelY(initialCylinderReading);
  const currentY = levelY(currentReading);
  const fullY = levelY(initialCylinderReading + volumeCm3);

  return (
    <div className="physics-model-stage density-stage">
      <svg className="physics-visual density-visual" viewBox="0 0 620 238" role="img" aria-label={`密度测量示意：质量 ${massGram.toFixed(0)} 克，排水前读数 100 立方厘米，物体体积 ${volumeCm3.toFixed(0)} 立方厘米，平均密度 ${density.toFixed(2)} 克每立方厘米`}>
        <defs>
          <linearGradient id="density-water" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#73c8ff" stopOpacity=".75" /><stop offset="100%" stopColor="#398bb9" stopOpacity=".35" /></linearGradient>
          <linearGradient id="density-sample" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stopColor="#a299ff" /><stop offset="100%" stopColor="#5f70c5" /></linearGradient>
        </defs>
        <text x="115" y="25" className="physics-svg-title">① 天平测质量</text>
        <text x="385" y="25" className="physics-svg-title">② 排水法测体积</text>

        <line x1="54" y1="91" x2="203" y2="91" className="density-beam" />
        <line x1="128" y1="91" x2="128" y2="154" className="density-stand" />
        <path d="M98 154 L158 154 L148 170 L108 170 Z" className="density-base" />
        <line x1="76" y1="91" x2="76" y2="120" className="density-string" />
        <line x1="183" y1="91" x2="183" y2="120" className="density-string" />
        <path d="M57 120 Q129 148 202 120" className="density-pan" />
        <rect x="102" y="105" width="52" height="33" rx="5" className="density-object" />
        <text x="128" y="126" textAnchor="middle" className="density-object-label">m</text>
        <rect x="83" y="179" width="90" height="27" rx="5" className="density-readout" />
        <text x="128" y="197" textAnchor="middle" className="density-readout-text">m = {massGram.toFixed(0)} g</text>

        <rect x="296" y="61" width="91" height="139" rx="10" className="density-cylinder" />
        <rect x="301" y={currentY} width="81" height={cylinderBottom - currentY} fill="url(#density-water)" className="density-liquid" />
        <line x1="301" y1={beforeY} x2="382" y2={beforeY} className="density-before-line" />
        <line x1="301" y1={currentY} x2="382" y2={currentY} className="density-after-line" />
        <rect x="322" y={90 + 61 * immersion} width="41" height="24" rx="3" fill="url(#density-sample)" opacity={0.25 + immersion * 0.75} className="density-immersed-object" />
        {Array.from({ length: 7 }, (_, index) => {
          const reading = (index + 1) * 100;
          const y = levelY(reading);
          return <g key={reading}><line x1="386" y1={y} x2={index % 2 === 0 ? 400 : 394} y2={y} className="density-tick" /><text x="405" y={y + 3} className="density-scale-label">{reading}</text></g>;
        })}
        <line x1="425" y1={beforeY} x2="425" y2={fullY} className="density-delta-line" />
        <text x="438" y={(beforeY + fullY) / 2} className="density-delta-label">ΔV = {volumeCm3.toFixed(0)}</text>
        <text x="302" y="218" className="density-small-label">V₀ = 100 cm³</text>
        <text x="421" y="218" className="density-small-label">浸入后 V₁ = {initialCylinderReading + volumeCm3} cm³</text>
      </svg>

      <div className="density-steps" aria-label="密度测量步骤">
        <span className={step === 0 ? 'density-step is-active' : 'density-step'}>01 读取质量 m</span>
        <span className={step === 1 ? 'density-step is-active' : 'density-step'}>02 求体积 V₁−V₀</span>
        <span className={step === 2 ? 'density-step is-active' : 'density-step'}>03 计算 ρ=m/V</span>
      </div>
      <div className="physics-readouts density-readouts" aria-live="polite">
        <div><span>排水前 V₀</span><strong>100 cm³</strong></div>
        <div><span>物体体积 V₁−V₀</span><strong>{volumeCm3.toFixed(0)} cm³</strong></div>
        <div><span>平均密度 ρ=m/V</span><strong>{density.toFixed(2)} g/cm³</strong></div>
      </div>
      <p className="physics-caption">排水前后读数之差才是物体体积；换算：{density.toFixed(2)} g/cm³ = {(density * 1000).toFixed(0)} kg/m³。液面和器材为示意模型。</p>
    </div>
  );
}
