import { echoDistanceState } from '../lib/echoDistance';
import type { AnimationProps } from './types';

const formatValue = new Intl.NumberFormat('zh-CN', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

function clampProgress(progress: number) {
  return Number.isFinite(progress) ? Math.min(1, Math.max(0, progress)) : 0;
}

export default function EchoDistanceAnimation({ params, progress }: AnimationProps) {
  const speedOfSoundMPerS = params.speedOfSoundMPerS ?? 343;
  const echoTimeS = params.echoTimeS ?? 0.4;
  const safeProgress = clampProgress(progress);
  const state = echoDistanceState(speedOfSoundMPerS, echoTimeS);
  const sourceX = 72;
  const reflectorX = 548;
  const pulseX = safeProgress <= 0.5
    ? sourceX + (reflectorX - sourceX) * (safeProgress * 2)
    : reflectorX - (reflectorX - sourceX) * ((safeProgress - 0.5) * 2);
  const progressPercent = Math.round(safeProgress * 100);
  const oneWayDistance = formatValue.format(state.oneWayDistanceM);
  const roundTripDistance = formatValue.format(state.roundTripDistanceM);
  const echoTime = formatValue.format(echoTimeS);
  const speed = formatValue.format(speedOfSoundMPerS);
  const ariaLabel = `回声测距示意图。左侧为声源，右侧为反射面。声脉冲位于演示进度 ${progressPercent}%。声音速度为 ${speed} 米每秒，回声往返时间为 ${echoTime} 秒，单程距离 d 为 ${oneWayDistance} 米，往返总路程 2d 为 ${roundTripDistance} 米。关系式：d 等于 v 乘 tₑ 再除以 2。进度仅是讲解步骤，不代表实际时间；图示不按比例绘制。`;

  return (
    <div className="echo-distance-stage">
      <svg
        className="echo-distance-svg"
        viewBox="0 0 620 310"
        role="img"
        aria-label={ariaLabel}
      >
        <title>回声测距：声音往返路径</title>
        <desc>
          声源位于左侧，反射面位于右侧。声脉冲在进度 0% 到 50% 向右传播，在 50% 到 100% 返回。
        </desc>
        <defs>
          <marker id="echo-distance-arrow-start" markerWidth="7" markerHeight="7" refX="2" refY="3.5" orient="auto">
            <path d="M7 0 L0 3.5 L7 7 Z" fill="#70d8c0" />
          </marker>
          <marker id="echo-distance-arrow-end" markerWidth="7" markerHeight="7" refX="5" refY="3.5" orient="auto">
            <path d="M0 0 L7 3.5 L0 7 Z" fill="#70d8c0" />
          </marker>
        </defs>
        <text x="310" y="25" textAnchor="middle" className="echo-distance-heading">回声测距 · 声音往返路径</text>
        <text x="310" y="46" textAnchor="middle" className="echo-distance-caption">示意图，不按比例绘制 · 进度仅表示讲解步骤</text>

        <line x1={sourceX} y1="133" x2={reflectorX} y2="133" className="echo-distance-track" />
        <line x1={sourceX} y1="162" x2={reflectorX} y2="162" className="echo-distance-dimension" data-testid="echo-distance-distance" />
        <text x={(sourceX + reflectorX) / 2} y="153" textAnchor="middle" className="echo-distance-label">单程距离 d = {oneWayDistance} m</text>
        <line x1={sourceX} y1="194" x2={reflectorX} y2="194" className="echo-distance-round-trip" />
        <text x="310" y="214" textAnchor="middle" className="echo-distance-label">往返总路程 2d = {roundTripDistance} m</text>

        <g className="echo-distance-source" aria-label="静止声源">
          <rect x="38" y="105" width="34" height="56" rx="5" />
          <path d="M72 116 L92 104 L92 162 L72 150 Z" />
          <path d="M99 116 Q116 133 99 150 M108 107 Q133 133 108 159" className="echo-distance-wave" />
          <text x="64" y="186" textAnchor="middle" className="echo-distance-label">声源</text>
        </g>

        <g className="echo-distance-reflector" aria-label="固定反射面">
          <rect x="548" y="78" width="18" height="83" rx="2" />
          <path d="M566 83 l13 13 M566 103 l13 13 M566 123 l13 13 M566 143 l13 13" />
          <text x="557" y="186" textAnchor="middle" className="echo-distance-label">反射面</text>
        </g>

        <circle
          cx={pulseX}
          cy="133"
          r="9"
          className="echo-distance-pulse"
          data-testid="echo-distance-pulse"
          aria-label={`声脉冲位于演示进度 ${progressPercent}%`}
        />
        <text x="310" y="242" textAnchor="middle" className="echo-distance-formula">d = v tₑ / 2</text>
        <text x="310" y="265" textAnchor="middle" className="echo-distance-caption">v ≈ {speed} m/s · tₑ = {echoTime} s</text>
      </svg>

      <div className="echo-distance-readouts" data-testid="echo-distance-readouts" aria-live="polite">
        <div><span>单程距离 d</span><strong>{oneWayDistance} m</strong></div>
        <div><span>往返总路程 2d</span><strong>{roundTripDistance} m</strong></div>
        <div><span>回声往返时间 tₑ</span><strong>{echoTime} s</strong></div>
        <div><span>演示进度</span><strong>{progressPercent}%</strong></div>
      </div>
      <p className="echo-distance-note">20°C 左右的空气中，声音速度约为 343 m/s；声速会随介质和温度变化。动画进度是讲解步骤，不代表实际时间。</p>
    </div>
  );
}
