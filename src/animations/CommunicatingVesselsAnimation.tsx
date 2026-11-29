import type { AnimationProps } from './types';
import { communicatingVesselsState } from '../lib/communicatingVessels';

const stepLabels = [
  '① 选同一水平基准面',
  '② 比较同深度压强',
  '③ 代入静液压强关系',
  '④ 得出液面等高条件',
];

const number = (value: number) => new Intl.NumberFormat('en-US').format(value);

export default function CommunicatingVesselsAnimation({ params, progress }: AnimationProps) {
  const liquidDensity = params.liquidDensity ?? 1000;
  const depth = params.depth ?? 2;
  const state = communicatingVesselsState(liquidDensity, depth);
  const step = Math.min(3, Math.floor(Math.max(0, Math.min(1, progress)) * 4));
  const surfaceY = 212 - 30 * depth;
  const slopeFraction = Math.max(0, (surfaceY - 145) / 66);
  const leftSurfaceX = 348 + 20 * slopeFraction;
  const rightSurfaceX = 417 - 20 * slopeFraction;
  const slopedLiquidPath = surfaceY <= 145
    ? `M348 ${surfaceY} V145 L368 211 H374 V241 H390 V211 H397 L417 145 V${surfaceY} Z`
    : `M${leftSurfaceX} ${surfaceY} L368 211 H374 V241 H390 V211 H397 L${rightSurfaceX} ${surfaceY} Z`;
  const depthText = depth.toFixed(1);
  const pressureText = number(state.gaugePressurePa);
  const stepText = [
    '比较点 A、B、C 处于同一水平面',
    '同种静止液体中：pA = pB = pC',
    `p = p₀ + ρgh；ρgh = ${pressureText} Pa`,
    `外压相同 ⇒ hA = hB = hC = ${depthText} m`,
  ][step];
  const ariaLabel = `连通器静态示意：窄管、宽管和斜壁管内装同一种静止液体，三个自由液面均通大气并等高。液体密度 ${liquidDensity} 千克每立方米，至同一水平基准面的深度 ${depthText} 米，基准面处表压增量 ${pressureText} 帕。图示为静态推导，不模拟液体流动。`;

  return (
    <div className="physics-model-stage communicating-vessels-stage">
      <div className="senior-physics-stage communicating-vessels-scroll" role="region" tabIndex={0} aria-label="连通器静态示意图；可横向滚动，聚焦后使用左右方向键查看" onKeyDown={(event) => {
        if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
          event.preventDefault();
          event.currentTarget.scrollLeft += event.key === 'ArrowRight' ? 48 : -48;
        }
      }}>
        <svg className="senior-physics-svg communicating-vessels-svg" viewBox="0 0 760 286" role="img" aria-label={ariaLabel}>
          <text x="28" y="24" className="senior-physics-title">连通器 · 静止液体平衡</text>
          <text x="28" y="43" className="senior-physics-small">同种液体 · 自由液面承受相同外压 p₀</text>

          <line x1="31" y1={surfaceY} x2="429" y2={surfaceY} className="communicating-vessels-level" />
          <text x="32" y={surfaceY - 9} className="communicating-vessels-label">等高液面</text>
          <line x1="35" y1={surfaceY} x2="35" y2="212" className="communicating-vessels-dimension" />
          <text x="24" y={(surfaceY + 212) / 2} className="communicating-vessels-dimension-label">h</text>

          <path d={`M58 ${surfaceY} H122 V211 H100 V241 H80 V211 H58 Z`} className="communicating-vessels-liquid" />
          <path d={`M183 ${surfaceY} H287 V211 H246 V241 H226 V211 H183 Z`} className="communicating-vessels-liquid" />
          <path d={slopedLiquidPath} className="communicating-vessels-liquid" data-testid="sloped-vessel-liquid" />
          <rect x="80" y="235" width="310" height="13" rx="6" className="communicating-vessels-pipe-liquid" />

          <path d="M55 57 V214 H80 M100 214 H125 V57" className="communicating-vessels-outline" />
          <path d="M180 57 V214 H226 M246 214 H290 V57" className="communicating-vessels-outline" />
          <path d="M345 57 V145 L365 214 H374 M390 214 H399 L420 145 V57" className="communicating-vessels-outline" />
          <path d="M90 211 V242 H385 V211" className="communicating-vessels-outline" />
          <path d="M236 211 V242" className="communicating-vessels-outline" />

          <path d={`M56 ${surfaceY} H124 M181 ${surfaceY} H289 M${leftSurfaceX} ${surfaceY} H${rightSurfaceX}`} className="communicating-vessels-waterline" />
          <text x="90" y={surfaceY - 12} textAnchor="middle" className="communicating-vessels-small">p₀</text>
          <text x="235" y={surfaceY - 12} textAnchor="middle" className="communicating-vessels-small">p₀</text>
          <text x="382" y={surfaceY - 12} textAnchor="middle" className="communicating-vessels-small">p₀</text>

          <line x1="45" y1="205" x2="430" y2="205" className="communicating-vessels-pressure-line" />
          <circle cx="111" cy="205" r="5" className="communicating-vessels-pressure-point" />
          <circle cx="236" cy="205" r="5" className="communicating-vessels-pressure-point" />
          <circle cx="383" cy="205" r="5" className="communicating-vessels-pressure-point" />
          <text x="111" y="197" textAnchor="middle" className="communicating-vessels-point-label">A</text>
          <text x="236" y="197" textAnchor="middle" className="communicating-vessels-point-label">B</text>
          <text x="383" y="197" textAnchor="middle" className="communicating-vessels-point-label">C</text>
          <text x="90" y="269" textAnchor="middle" className="communicating-vessels-small">窄直管</text>
          <text x="235" y="269" textAnchor="middle" className="communicating-vessels-small">宽直管</text>
          <text x="383" y="269" textAnchor="middle" className="communicating-vessels-small">斜壁管</text>

          <rect x="448" y="40" width="282" height="208" rx="11" className="object-buoyancy-panel" />
          <text x="468" y="67" className="senior-physics-title">同一水平面处</text>
          <text x="468" y="95" className="communicating-vessels-equation">pA = pB = pC</text>
          <text x="468" y="122" className="senior-physics-small">p = p₀ + ρgh</text>
          <text x="468" y="153" className="communicating-vessels-equation">Δp = ρgh</text>
          <text x="468" y="177" className="communicating-vessels-result">{pressureText} Pa</text>
          <line x1="468" y1="190" x2="708" y2="190" className="communicating-vessels-divider" />
          <text x="468" y="213" className="communicating-vessels-result-small">hA = hB = hC = {depthText} m</text>
          <text x="468" y="234" className="communicating-vessels-small">{stepText}</text>
        </svg>
      </div>
      <div className="buoyancy-condition-steps communicating-vessels-steps" aria-label="讲解步骤">
        {stepLabels.map((label, index) => <span key={label} data-testid={index === step ? 'communicating-vessels-step' : undefined} className={index === step ? 'buoyancy-condition-step is-active' : 'buoyancy-condition-step'} aria-current={index === step ? 'step' : undefined}>{label}</span>)}
      </div>
      <div className="senior-physics-readouts communicating-vessels-readouts" data-testid="communicating-vessels-readout">
        <div><span>液体密度 ρ</span><strong>{liquidDensity} kg/m³</strong></div>
        <div><span>液面至同一基准面深度 h</span><strong>{depthText} m</strong></div>
        <div><span>基准面处表压增量 Δp</span><strong>{pressureText} Pa</strong></div>
      </div>
      <p className="senior-physics-note">液面等高要求同种静止液体且各自由液面承受相同外压（本示意均通大气）。进度只切换推导说明，不表示流动时间；不同液体、不同外压和毛细效应不在本模型范围内。</p>
    </div>
  );
}
