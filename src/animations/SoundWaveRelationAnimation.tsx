import { soundWaveRelationState } from '../lib/soundWaveRelation';
import type { AnimationProps } from './types';

const SVG_WIDTH = 360;
const WAVE_START_X = 76;
const WAVE_END_X = 336;
const PIXELS_PER_METER = 16;

const lessonSteps = [
  '第 1 步：声源频率 f 表示每秒振动次数。',
  '第 2 步：介质与温度给定后，模型采用对应波速 v。',
  '第 3 步：相邻压缩区之间的距离就是波长 λ。',
  '第 4 步：v=fλ；固定介质时，f 越大，λ 越短。',
];

function format(value: number, digits = 3): string {
  return value.toFixed(digits);
}

export default function SoundWaveRelationAnimation({ params, progress }: AnimationProps) {
  const soundSpeedMPerS = params.soundSpeedMPerS ?? 343;
  const frequencyHz = params.frequencyHz ?? 500;
  const state = soundWaveRelationState(soundSpeedMPerS, frequencyHz);
  const wavelengthPx = state.wavelengthM * PIXELS_PER_METER;
  const safeProgress = Number.isFinite(progress) ? Math.max(0, Math.min(1, progress)) : 0;
  const focusStep = Math.min(lessonSteps.length - 1, Math.floor(safeProgress * lessonSteps.length));
  const mediumName = soundSpeedMPerS === 1480 ? '淡水（约 20°C）' : soundSpeedMPerS === 343 ? '空气（约 20°C）' : '所选介质';
  const compressionXs = Array.from(
    { length: Math.floor((WAVE_END_X - WAVE_START_X) / wavelengthPx) + 1 },
    (_, index) => WAVE_START_X + index * wavelengthPx,
  );
  const particleCount = 58;
  const particles = Array.from({ length: particleCount }, (_, index) => {
    const restX = WAVE_START_X + (index / (particleCount - 1)) * (WAVE_END_X - WAVE_START_X);
    const phase = (2 * Math.PI * (restX - WAVE_START_X)) / wavelengthPx;
    return { x: restX - 0.12 * wavelengthPx * Math.sin(phase), y: 160 };
  });
  const ariaLabel = `纵向声波示意，${mediumName}，声速 ${format(state.soundSpeedMPerS, 0)} 米每秒，声源频率 ${format(state.frequencyHz, 0)} 赫兹，波长 ${format(state.wavelengthM)} 米；纵向疏密表示压缩与疏松，不是上下振动曲线；进度仅控制公式讲解步骤。`;

  return (
    <section className="sound-wave-stage" aria-label="声音波速、频率与波长互动示意">
      <svg
        className="sound-wave-svg"
        viewBox={`0 0 ${SVG_WIDTH} 270`}
        role="img"
        aria-label={ariaLabel}
        data-testid="sound-wave-relation-svg"
      >
        <text x="180" y="23" textAnchor="middle" className="sound-wave-heading">声音的纵波：压缩与疏松</text>
        <text x="180" y="42" textAnchor="middle" className="sound-wave-caption">沿传播方向观察介质质点的疏密；不是上下振幅图</text>

        <g className={focusStep === 0 ? 'sound-wave-focused' : undefined} data-testid="sound-wave-source">
          <rect x="22" y="125" width="34" height="52" rx="5" className="sound-wave-speaker" />
          <path d="M29 143h6l8-7v30l-8-7h-6z" className="sound-wave-speaker-cone" />
          <text x="39" y="197" textAnchor="middle" className="sound-wave-small-label">声源 f</text>
        </g>

        <rect x="68" y="108" width="270" height="100" rx="10" className="sound-wave-medium" />
        <text x="203" y="99" textAnchor="middle" className={focusStep === 1 ? 'sound-wave-medium-label sound-wave-focused' : 'sound-wave-medium-label'}>
          {mediumName} · v={format(state.soundSpeedMPerS, 0)} m/s
        </text>
        <line x1={WAVE_START_X} y1="118" x2={WAVE_END_X} y2="118" className="sound-wave-direction" />
        <path d="M330 114l7 4-7 4" className="sound-wave-direction-arrow" />
        <line x1={WAVE_START_X} y1="160" x2={WAVE_END_X} y2="160" className="sound-wave-axis" />

        <g aria-label="沿传播方向排列的介质质点">
          {particles.map((particle, index) => (
            <circle key={index} cx={particle.x} cy={particle.y} r="2.1" className="sound-wave-particle" />
          ))}
        </g>
        <g aria-label="相邻压缩区">
          {compressionXs.map((x, index) => (
            <g key={index} data-testid="sound-wave-compression">
              <line x1={x} y1="132" x2={x} y2="184" className="sound-wave-compression-mark" />
              <circle cx={x} cy="160" r="4" className="sound-wave-compression-core" />
            </g>
          ))}
        </g>

        <g className={focusStep === 2 ? 'sound-wave-focused' : undefined} data-testid="sound-wave-dimension">
          <line x1={WAVE_START_X} y1="222" x2={WAVE_START_X + wavelengthPx} y2="222" className="sound-wave-dimension" />
          <line x1={WAVE_START_X} y1="215" x2={WAVE_START_X} y2="228" className="sound-wave-dimension-tick" />
          <line x1={WAVE_START_X + wavelengthPx} y1="215" x2={WAVE_START_X + wavelengthPx} y2="228" className="sound-wave-dimension-tick" />
        </g>
        <text x="202" y="241" textAnchor="middle" className={focusStep === 2 ? 'sound-wave-wavelength sound-wave-focused' : 'sound-wave-wavelength'}>
          相邻压缩区间距 λ = {format(state.wavelengthM)} m
        </text>
        <text x="180" y="261" textAnchor="middle" className={focusStep === 3 ? 'sound-wave-formula sound-wave-focused' : 'sound-wave-formula'}>v = fλ</text>
      </svg>

      <div className="sound-wave-readouts" data-testid="sound-wave-readouts" aria-live="polite">
        <div><span>波速 v</span><strong>{format(state.soundSpeedMPerS, 0)} m/s</strong></div>
        <div><span>声源频率 f</span><strong>{format(state.frequencyHz, 0)} Hz</strong></div>
        <div><span>波长 λ</span><strong>{format(state.wavelengthM)} m</strong></div>
      </div>
      <p className="sound-wave-note" data-testid="sound-wave-lesson-step">{lessonSteps[focusStep]}</p>
      <p className="sound-wave-note">保持同一介质时，声速近似不变，频率增大使波长变短；换介质比较时，声源频率保持不变而波速和波长会改变。空气与淡水速度只作约 20°C 的代表值。</p>
    </section>
  );
}
