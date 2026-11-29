import {
  atmosphericPressureBarometerState,
  STANDARD_GRAVITY_M_PER_S2,
} from '../lib/atmosphericPressure';
import type { AnimationProps } from './types';

const steps = [
  '大气压作用于槽内自由液面',
  '管顶近似真空，顶部压强近似为零',
  '液柱静压平衡大气压',
  '比较水银柱与等效水柱高度',
];

function formatNumber(value: number, digits: number): string {
  return value.toLocaleString('en-US', { minimumFractionDigits: digits, maximumFractionDigits: digits });
}

export default function AtmosphericPressureAnimation({ params, progress }: AnimationProps) {
  const pressureKPa = Number.isFinite(params.atmosphericPressureKPa) ? params.atmosphericPressureKPa : 101.325;
  const liquidMode = params.liquidMode === 1 ? 1 : 0;
  const state = atmosphericPressureBarometerState(pressureKPa * 1000);
  const selectedHeightM = liquidMode === 0 ? state.mercuryColumnHeightM : state.waterEquivalentHeightM;
  const selectedName = liquidMode === 0 ? '水银' : '水（等效比较）';
  const fraction = Number.isFinite(progress) ? Math.max(0, Math.min(1, progress)) : 0;
  const stepIndex = Math.min(steps.length - 1, Math.floor(fraction * steps.length));
  const fluidClass = liquidMode === 0 ? 'atmospheric-pressure-mercury' : 'atmospheric-pressure-water';
  const pressureText = formatNumber(pressureKPa, 3);
  const mercuryText = formatNumber(state.mercuryColumnHeightM * 1000, 2);
  const waterText = formatNumber(state.waterEquivalentHeightM, 2);

  return (
    <div className="physics-model-stage atmospheric-pressure-stage">
      <svg
        className="physics-visual atmospheric-pressure-svg"
        viewBox="0 0 620 264"
        role="img"
        data-testid="atmospheric-pressure-barometer-svg"
        aria-label={`托里拆利气压计示意：大气绝对压强 ${pressureText} 千帕；管顶近似真空；当前${selectedName}柱高 ${selectedHeightM.toFixed(5)} 米；标准参数下水银柱 ${mercuryText} 毫米、等效水柱 ${waterText} 米；高度为水银槽自由液面与管内液面间的垂直距离；图示不按比例绘制`}
      >
        <defs>
          <linearGradient id="atmospheric-pressure-mercury-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#d7e4ed" stopOpacity=".94" />
            <stop offset="100%" stopColor="#899eae" stopOpacity=".82" />
          </linearGradient>
          <linearGradient id="atmospheric-pressure-water-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#73c8ff" stopOpacity=".78" />
            <stop offset="100%" stopColor="#398bb9" stopOpacity=".66" />
          </linearGradient>
        </defs>

        <text x="26" y="24" className="atmospheric-pressure-title">托里拆利液柱气压计</text>
        <text x="27" y="44" className="atmospheric-pressure-label">封闭管顶：近似真空（p<tspan baselineShift="sub" fontSize="8">top</tspan>≈0）</text>
        <rect x="122" y="54" width="54" height="160" rx="7" className="atmospheric-pressure-tube" />
        <rect x="129" y="65" width="40" height="139" className={fluidClass} />
        <rect x="67" y="188" width="164" height="34" rx="5" className="atmospheric-pressure-reservoir" />
        <rect x="73" y="192" width="152" height="26" className={fluidClass} />
        <line x1="73" y1="192" x2="225" y2="192" className="atmospheric-pressure-free-surface" />
        <line x1="129" y1="65" x2="169" y2="65" className="atmospheric-pressure-column-surface" />

        <line x1="54" y1="68" x2="54" y2="190" className="atmospheric-pressure-height-line" />
        <line x1="48" y1="68" x2="61" y2="68" className="atmospheric-pressure-height-tick" />
        <line x1="48" y1="190" x2="61" y2="190" className="atmospheric-pressure-height-tick" />
        <text x="38" y="133" className="atmospheric-pressure-height-symbol">h</text>
        <text x="69" y="240" className="atmospheric-pressure-label">槽内自由液面</text>
        <text x="120" y="177" className="atmospheric-pressure-liquid-label">{selectedName}</text>
        <path d="M 244 112 v 30 m -6 -8 l 6 8 l 6 -8" className="atmospheric-pressure-air-arrow" />
        <path d="M 270 112 v 30 m -6 -8 l 6 8 l 6 -8" className="atmospheric-pressure-air-arrow" />
        <text x="236" y="162" className="atmospheric-pressure-label">大气压</text>
        <text x="25" y="258" className="atmospheric-pressure-small-note">液柱高度：两液面间的垂直高度差</text>

        <line x1="300" y1="34" x2="300" y2="242" className="atmospheric-pressure-divider" />
        <text x="322" y="35" className="atmospheric-pressure-title">静止液柱的压强平衡</text>
        <text x="322" y="70" className="atmospheric-pressure-equation">p<tspan baselineShift="sub" fontSize="11">atm</tspan> = p<tspan baselineShift="sub" fontSize="11">top</tspan> + ρgh ≈ ρgh</text>
        <text x="322" y="101" className="atmospheric-pressure-label">当前液体：{selectedName}　ρ = {liquidMode === 0 ? '13,600' : '1,000'} kg/m³</text>
        <text x="322" y="129" className="atmospheric-pressure-label">p<tspan baselineShift="sub" fontSize="8">atm</tspan> = {pressureText} kPa　　g = {STANDARD_GRAVITY_M_PER_S2.toFixed(2)} m/s²</text>
        <text x="322" y="164" className="atmospheric-pressure-result">h = {selectedHeightM.toFixed(5)} m</text>
        <text x="322" y="190" className="atmospheric-pressure-label">水银：{mercuryText} mm　·　等效水柱：{waterText} m</text>
        <text x="322" y="219" className="atmospheric-pressure-label">ρ<tspan baselineShift="sub" fontSize="8">Hg</tspan>/ρ<tspan baselineShift="sub" fontSize="8">water</tspan> = {state.mercuryToWaterDensityRatio.toFixed(1)}</text>
        <text x="322" y="245" className="atmospheric-pressure-small-note">示意高度不按比例；实际气压计还受读数与物性影响</text>
      </svg>

      <div className="atmospheric-pressure-steps" aria-label="大气压测量讲解步骤">
        {steps.map((step, index) => (
          <span
            key={step}
            className={stepIndex === index ? 'atmospheric-pressure-step is-active' : 'atmospheric-pressure-step'}
            data-testid={stepIndex === index ? 'atmospheric-pressure-lesson-step' : undefined}
          >
            第 {index + 1} 步 · {step}
          </span>
        ))}
      </div>
      <div className="atmospheric-pressure-readout" data-testid="atmospheric-pressure-readout" aria-live="polite">
        <div><span>大气绝对压强 p_atm</span><strong>{pressureText} kPa</strong></div>
        <div><span>水银柱高度 h_Hg</span><strong>{mercuryText} mm（{state.mercuryColumnHeightM.toFixed(5)} m）</strong></div>
        <div><span>等效水柱高度 h_water</span><strong>{waterText} m</strong></div>
        <div><span>当前选择：{selectedName}柱高</span><strong>{selectedHeightM.toFixed(5)} m</strong></div>
      </div>
      <p className="physics-caption">这是大气绝对压强的理想测量示意，不是表压读数。只有管顶压强近似为零时，才有 p_atm≈ρgh；一般液体关系为 p_bottom=p_surface+ρgΔh。汞柱高度指槽内自由液面与管内液面之间的垂直差；忽略汞蒸气压、毛细效应、温度和读数误差。图示不按真实高度比例绘制。</p>
    </div>
  );
}
