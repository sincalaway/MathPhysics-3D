import { liquidPressureState } from '../lib/physics';
import type { AnimationProps } from './types';

const gravity = 9.8;
const maximumDensity = 1500;
const maximumDepth = 10;
const maximumPressure = maximumDensity * gravity * maximumDepth;
const waterline = 55;
const depthScale = 15;

function formatPressure(value: number): string {
  return value.toLocaleString('en-US', { maximumFractionDigits: 0 });
}

export default function LiquidPressureAnimation({ params, progress }: AnimationProps) {
  const density = params.liquidDensity ?? 1000;
  const targetDepth = params.depth ?? 5;
  const fraction = Number.isFinite(progress) ? Math.max(0, Math.min(1, progress)) : 0;
  const currentDepth = targetDepth * fraction;
  const pressurePa = liquidPressureState(density, currentDepth, gravity).pressurePa;
  const probeY = waterline + currentDepth * depthScale;
  const pressureRatio = pressurePa / maximumPressure;
  const pressureBarWidth = 238 * pressureRatio;
  const step = fraction < 0.01 ? 0 : fraction < 0.99 ? 1 : 2;
  const pressureText = formatPressure(pressurePa);

  return (
    <div className="physics-model-stage liquid-pressure-stage">
      <svg
        className="physics-visual liquid-pressure-visual"
        viewBox="0 0 620 252"
        role="img"
        aria-label={`液体压强示意：液体密度 ${density.toFixed(0)} 千克每立方米，目标深度 ${targetDepth.toFixed(1)} 米，当前深度 ${currentDepth.toFixed(2)} 米，液柱压强增量 ${pressurePa.toFixed(0)} 帕；同种静止液体同一深度压强相同，重力加速度取 9.8 米每二次方秒`}
      >
        <defs>
          <linearGradient id="liquid-pressure-water" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#73c8ff" stopOpacity=".72" />
            <stop offset="100%" stopColor="#398bb9" stopOpacity=".42" />
          </linearGradient>
        </defs>

        <text x="42" y="25" className="physics-svg-title">同种静止液体 · 同一深度</text>
        <path d="M 48 48 H 136 L 116 219 H 70 Z" className="liquid-pressure-vessel" />
        <path d="M 52 55 H 132 L 115 215 H 71 Z" fill="url(#liquid-pressure-water)" />
        <path d="M 166 48 H 249 L 265 219 H 150 Z" className="liquid-pressure-vessel" />
        <path d="M 168 55 H 247 L 263 215 H 152 Z" fill="url(#liquid-pressure-water)" />
        <line x1="52" y1={waterline} x2="132" y2={waterline} className="liquid-pressure-surface" />
        <line x1="168" y1={waterline} x2="247" y2={waterline} className="liquid-pressure-surface" />
        <text x="57" y="47" className="liquid-pressure-label">液面</text>
        <text x="190" y="47" className="liquid-pressure-label">液面</text>

        <line x1="33" y1={waterline} x2="33" y2={probeY} className="liquid-pressure-depth-line" />
        <line x1="28" y1={waterline} x2="38" y2={waterline} className="liquid-pressure-depth-tick" />
        <line x1="28" y1={probeY} x2="38" y2={probeY} className="liquid-pressure-depth-tick" />
        <text x="17" y={(waterline + probeY) / 2 + 3} className="liquid-pressure-depth-label">h</text>
        <line x1="94" y1={probeY} x2="205" y2={probeY} className="liquid-pressure-same-depth" />
        <circle cx="94" cy={probeY} r="9" className="liquid-pressure-probe" />
        <circle cx="205" cy={probeY} r="9" className="liquid-pressure-probe" />
        <circle cx="94" cy={probeY} r="2.5" className="liquid-pressure-probe-core" />
        <circle cx="205" cy={probeY} r="2.5" className="liquid-pressure-probe-core" />
        <text x="82" y={probeY - 13} className="liquid-pressure-point-label">A</text>
        <text x="197" y={probeY - 13} className="liquid-pressure-point-label">B</text>
        <text x="45" y="240" className="liquid-pressure-vessel-label">窄底容器</text>
        <text x="172" y="240" className="liquid-pressure-vessel-label">宽底容器</text>

        <line x1="286" y1="34" x2="286" y2="225" className="liquid-pressure-divider" />
        <text x="310" y="34" className="physics-svg-title">液柱压强增量</text>
        <text x="310" y="68" className="liquid-pressure-equation">Δp = ρgh</text>
        <text x="310" y="92" className="liquid-pressure-value-label">ρ = {density.toFixed(0)} kg/m³　g = 9.8 m/s²</text>
        <text x="310" y="119" className="liquid-pressure-value-label">深度 h = {currentDepth.toFixed(2)} m</text>
        <text x="310" y="140" className="liquid-pressure-value-label">压强刻度（按模型范围线性显示）</text>
        <rect x="310" y="148" width="238" height="15" rx="4" className="liquid-pressure-bar-track" />
        <rect x="310" y="148" width={pressureBarWidth} height="15" rx="4" className="liquid-pressure-bar-fill" />
        <text x="310" y="188" className="liquid-pressure-result">Δp = {pressureText} Pa</text>
        <text x="310" y="210" className="liquid-pressure-value-label">目标深度：{targetDepth.toFixed(1)} m</text>
        <text x="310" y="234" className="liquid-pressure-note">液面以下同深处：pA = pB</text>
      </svg>

      <div className="density-steps" aria-label="液体压强演示步骤">
        <span className={step === 0 ? 'density-step is-active' : 'density-step'}>01 以液面定零点</span>
        <span className={step === 1 ? 'density-step is-active' : 'density-step'}>02 下移测点</span>
        <span className={step === 2 ? 'density-step is-active' : 'density-step'}>03 计算压强增量</span>
      </div>
      <div className="physics-readouts liquid-pressure-readouts" data-testid="liquid-pressure-readout" aria-live="polite">
        <div><span>测点深度 h</span><strong>{currentDepth.toFixed(2)} m</strong></div>
        <div><span>液体密度 ρ</span><strong>{density.toFixed(0)} kg/m³</strong></div>
        <div><span>液柱压强增量 Δp</span><strong>{pressureText} Pa</strong></div>
      </div>
      <p className="physics-caption">Δp=ρgh 只计算液面以上液柱带来的压强增量，1 Pa=1 N/m²；若计入液面处压强 p₀，则 p总=p₀+Δp。液体静止、密度均匀，g=9.8 m/s²；示意容器形状、测点和压强条不代表实际尺寸。</p>
    </div>
  );
}
