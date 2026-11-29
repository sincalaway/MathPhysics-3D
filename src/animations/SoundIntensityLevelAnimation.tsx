import { soundIntensityLevelState } from '../lib/soundIntensityLevel';
import type { AnimationProps } from './types';

const CENTER_X = 180;
const CENTER_Y = 144;
const PIXELS_PER_METER = 12;
const SUPER_SCRIPTS: Record<string, string> = {
  '-': '⁻',
  '0': '⁰',
  '1': '¹',
  '2': '²',
  '3': '³',
  '4': '⁴',
  '5': '⁵',
  '6': '⁶',
  '7': '⁷',
  '8': '⁸',
  '9': '⁹',
};

const lessonSteps = [
  '第 1 步：同一声源的功率向外传递，球面面积随距离平方增大。',
  '第 2 步：I=P/A；自由场中距离加倍，单位面积分到的声功率变为四分之一。',
  '第 3 步：β=10log₁₀(I/I₀)，分贝用对数表示相对参考声强的比值。',
  '第 4 步：距离加倍时声强级约降低 6.02 dB；这是声强级变化，不是主观响度判断。',
];

function formatIntensity(value: number): string {
  const [coefficient, exponentText] = value.toExponential(2).split('e');
  const exponent = Number(exponentText);
  const superscript = String(exponent).split('').map((character) => SUPER_SCRIPTS[character] ?? character).join('');
  return `${coefficient} × 10${superscript}`;
}

export default function SoundIntensityLevelAnimation({ params, progress }: AnimationProps) {
  const referenceLevelDb = params.referenceLevelDb ?? 60;
  const distanceM = params.distanceM ?? 1;
  const state = soundIntensityLevelState(referenceLevelDb, distanceM);
  const currentRadius = distanceM * PIXELS_PER_METER;
  const referenceRadius = state.referenceDistanceM * PIXELS_PER_METER;
  const safeProgress = Number.isFinite(progress) ? Math.max(0, Math.min(1, progress)) : 0;
  const focusStep = Math.min(lessonSteps.length - 1, Math.floor(safeProgress * lessonSteps.length));
  const readoutIntensity = `${formatIntensity(state.intensityWPerM2)} W/m²`;
  const ariaLabel = `理想自由场点声源的球面扩散截面示意；参考距离 ${state.referenceDistanceM.toFixed(2)} 米处声强级 ${referenceLevelDb.toFixed(1)} 分贝，观察距离 ${distanceM.toFixed(2)} 米处声强 ${formatIntensity(state.intensityWPerM2)} 瓦每平方米、声强级 ${state.intensityLevelDb.toFixed(2)} 分贝。声强级不是主观响度；动画进度只控制讲解步骤。`;

  return (
    <section className="sound-intensity-stage" aria-label="声强、分贝与距离平方反比互动示意">
      <svg
        className="sound-intensity-svg"
        viewBox="0 0 360 286"
        role="img"
        aria-label={ariaLabel}
        data-testid="sound-intensity-level-svg"
      >
        <defs>
          <marker id="sound-intensity-arrow" markerWidth="7" markerHeight="7" refX="5.5" refY="3.5" orient="auto">
            <path d="M0 0L7 3.5L0 7z" className="sound-intensity-arrowhead" />
          </marker>
        </defs>
        <text x="180" y="22" textAnchor="middle" className="sound-intensity-heading">自由场中的球面扩散</text>
        <text x="180" y="41" textAnchor="middle" className="sound-intensity-caption">二维截面示意 · 固定声功率 · 忽略反射与吸收</text>

        <g className={focusStep === 0 ? 'sound-intensity-focused' : undefined} data-testid="sound-intensity-surface">
          <circle cx={CENTER_X} cy={CENTER_Y} r={referenceRadius} className="sound-intensity-reference-ring" />
          <text x="197" y="130" className="sound-intensity-small-label">参考 r₁=1.00 m</text>
        </g>
        <circle
          cx={CENTER_X}
          cy={CENTER_Y}
          r={currentRadius}
          className={focusStep === 1 ? 'sound-intensity-current-ring sound-intensity-focused' : 'sound-intensity-current-ring'}
          data-testid="sound-intensity-current-wavefront"
        />
        {currentRadius > 22 && [0, 45, 90, 135, 180, 225, 270, 315].map((degrees) => {
          const angle = (degrees * Math.PI) / 180;
          const startRadius = Math.min(16, currentRadius * 0.45);
          return (
            <line
              key={degrees}
              x1={CENTER_X + Math.cos(angle) * startRadius}
              y1={CENTER_Y + Math.sin(angle) * startRadius}
              x2={CENTER_X + Math.cos(angle) * (currentRadius - 5)}
              y2={CENTER_Y + Math.sin(angle) * (currentRadius - 5)}
              className="sound-intensity-ray"
              markerEnd="url(#sound-intensity-arrow)"
            />
          );
        })}

        <g className="sound-intensity-source" aria-label="理想点声源">
          <circle cx={CENTER_X} cy={CENTER_Y} r="7" />
          <text x={CENTER_X} y={CENTER_Y + 3} textAnchor="middle">S</text>
        </g>
        <line x1={CENTER_X} y1={CENTER_Y + 19} x2={CENTER_X + currentRadius} y2={CENTER_Y + 19} className="sound-intensity-dimension" />
        <line x1={CENTER_X} y1={CENTER_Y + 15} x2={CENTER_X} y2={CENTER_Y + 24} className="sound-intensity-tick" />
        <line x1={CENTER_X + currentRadius} y1={CENTER_Y + 15} x2={CENTER_X + currentRadius} y2={CENTER_Y + 24} className="sound-intensity-tick" />
        <text x={CENTER_X + currentRadius / 2} y={CENTER_Y + 34} textAnchor="middle" className="sound-intensity-distance">r = {distanceM.toFixed(2)} m</text>

        <text x="180" y="268" textAnchor="middle" className={focusStep === 2 || focusStep === 3 ? 'sound-intensity-formula sound-intensity-focused' : 'sound-intensity-formula'}>
          I = P / (4πr²)　　β = 10 log₁₀(I/I₀)
        </text>
      </svg>

      <div className="sound-intensity-readouts" data-testid="sound-intensity-readouts" aria-live="polite">
        <div><span>观察距离 r</span><strong>{distanceM.toFixed(2)} m</strong></div>
        <div><span>声强 I</span><strong>{readoutIntensity}</strong></div>
        <div><span>声强级 β</span><strong>{state.intensityLevelDb.toFixed(2)} dB</strong></div>
      </div>
      <p className="sound-intensity-step" data-testid="sound-intensity-lesson-step">{lessonSteps[focusStep]}</p>
      <p className="sound-intensity-note">I₀ = 1.0×10⁻¹² W/m²。声强级是物理量的对数表示，不等同于声压级或主观响度；实际房间的反射、吸收和背景声会使结果偏离理想模型。</p>
    </section>
  );
}
