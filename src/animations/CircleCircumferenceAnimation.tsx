import type { AnimationProps } from './types';

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function format(value: number, digits = 2) {
  return value.toFixed(digits);
}

export function CircleCircumferenceAnimation({ params, progress }: AnimationProps) {
  const diameter = Math.round(clamp(params.diameter ?? 8, 4, 12));
  const readingError = Math.round(clamp(params.readingError ?? 0, -0.2, 0.2) * 10) / 10;
  const stepProgress = clamp(progress, 0, 1);
  const radius = diameter / 2;
  const exactCircumference = Math.PI * diameter;
  const measuredCircumference = exactCircumference + readingError;
  const measuredRatio = measuredCircumference / diameter;
  const center = { x: 132, y: 139 };
  const radiusPx = 46 + ((diameter - 4) / 8) * 12;
  const diameterPx = radiusPx * 2;
  const exactLineLength = Math.PI * diameterPx;
  const lineStart = 382;
  const lineReveal = clamp((stepProgress - 0.18) / 0.62, 0, 1);
  const visibleLineLength = exactLineLength * lineReveal;
  const arcLength = 2 * Math.PI * radiusPx;
  const arcReveal = arcLength * stepProgress;
  const markerAngle = -Math.PI / 2 + Math.PI * 2 * stepProgress;
  const marker = {
    x: center.x + radiusPx * Math.cos(markerAngle),
    y: center.y + radiusPx * Math.sin(markerAngle),
  };
  const stepLabel = stepProgress < 0.25
    ? '第一步：看清穿过圆心的直径 d'
    : stepProgress < 0.68
      ? '第二步：沿圆边走一整圈，周长摊成直线'
      : '第三步：把直线与一个个直径比较';
  const progressDescription = stepProgress < 0.25
    ? '标出圆心、半径和直径'
    : stepProgress < 0.68
      ? '周长正在沿直线展开'
      : '展开的长度约等于 3.14 个直径';

  return (
    <div className="primary-animation-stage">
      <svg
        className="primary-svg circle-circumference-svg"
        viewBox="0 0 800 340"
        role="img"
        aria-label={`圆周长与直径关系示意：直径 ${diameter} 厘米，半径 ${format(radius)} 厘米；精确圆周长 C=πd=2πr，约 ${format(exactCircumference)} 厘米；周长展开后约含 ${format(Math.PI)} 个直径；模拟测量读数 ${format(measuredCircumference)} 厘米，比值约 ${format(measuredRatio)}；${progressDescription}`}
      >
        <text x="25" y="25" className="primary-svg-kicker">绕圆一周，再把周长摊开与直径比一比</text>

        <text x={center.x} y="55" textAnchor="middle" className="primary-svg-small">一个圆：直径 d = {diameter} cm</text>
        <circle cx={center.x} cy={center.y} r={radiusPx} fill="rgba(112,216,192,.035)" stroke="rgba(216,233,243,.55)" strokeWidth="2" />
        <circle cx={center.x} cy={center.y} r={radiusPx} fill="none" stroke="#70d8c0" strokeWidth="4" strokeDasharray={`${arcReveal} ${arcLength}`} transform={`rotate(-90 ${center.x} ${center.y})`} />
        <line x1={center.x - radiusPx} y1={center.y} x2={center.x + radiusPx} y2={center.y} stroke="#f0c66f" strokeWidth="2" strokeDasharray="5 4" />
        <line x1={center.x} y1={center.y} x2={center.x + radiusPx} y2={center.y} stroke="#a299ff" strokeWidth="2" />
        <circle cx={center.x} cy={center.y} r="4" fill="#f0c66f" />
        <circle cx={marker.x} cy={marker.y} r="5" fill="#70d8c0" stroke="#111d2c" strokeWidth="2" />
        <text x={center.x} y={center.y + 20} textAnchor="middle" className="primary-svg-small">d = 2r</text>
        <text x={center.x + radiusPx / 2} y={center.y - 9} textAnchor="middle" className="primary-svg-small">r = {format(radius)} cm</text>
        <text x={center.x} y="236" textAnchor="middle" className="primary-svg-caption">圆边绕一整圈的长度就是 C</text>

        <path d="M 242 139 H 330" stroke="rgba(210,225,240,.7)" strokeWidth="2" opacity={stepProgress > 0.15 ? 1 : 0.35} />
        <path d="M 320 132 L 331 139 L 320 146" fill="none" stroke="rgba(210,225,240,.7)" strokeWidth="2" opacity={stepProgress > 0.15 ? 1 : 0.35} />
        <text x="286" y="124" textAnchor="middle" className="primary-svg-small">摊开</text>

        <text x={lineStart + exactLineLength / 2} y="92" textAnchor="middle" className="primary-svg-small">周长线段：C = πd ≈ 3.14d</text>
        <line x1={lineStart} y1="143" x2={lineStart + exactLineLength} y2="143" stroke="rgba(190,213,239,.22)" strokeWidth="8" strokeLinecap="round" />
        {visibleLineLength > 0 && (
          <line x1={lineStart} y1="143" x2={lineStart + visibleLineLength} y2="143" stroke="#70d8c0" strokeWidth="8" strokeLinecap="round" />
        )}
        {[1, 2, 3].map((count) => {
          const tickX = lineStart + diameterPx * count;
          return visibleLineLength >= diameterPx * count ? (
            <g key={count}>
              <line x1={tickX} y1="127" x2={tickX} y2="167" stroke="#f0c66f" strokeWidth="1.5" strokeDasharray="3 3" />
              <text x={lineStart + diameterPx * (count - 0.5)} y="184" textAnchor="middle" className="primary-svg-small">{count} 个 d</text>
            </g>
          ) : null;
        })}
        {lineReveal > 0 && (
          <>
            <circle cx={lineStart + visibleLineLength} cy="143" r="5" fill="#70d8c0" />
            <text x={lineStart + exactLineLength} y="120" textAnchor="end" className="primary-svg-small">约 3.14 个 d</text>
          </>
        )}
        <text x={lineStart} y="216" textAnchor="start" className="primary-svg-caption">0</text>
        <text x={lineStart + visibleLineLength} y="216" textAnchor="end" className="primary-svg-caption">展开进度</text>
        <text x="400" y="254" textAnchor="middle" className="primary-svg-caption">{stepLabel}</text>
        <text x="400" y="279" textAnchor="middle" className="primary-svg-caption">播放进度：先认识圆，再展开一圈，最后比较直径</text>
        <text x="400" y="303" textAnchor="middle" className="primary-svg-small">实验想法：量不同圆的 C 和 d，再看 C ÷ d 是否接近同一个数 π</text>
      </svg>
      <div className="primary-animation-readout">
        <span>精确关系<strong>C = πd = 2πr</strong></span>
        <span>理想圆模型<strong>C = π × {diameter} ≈ {format(exactCircumference)} cm</strong></span>
        <span>模拟测量比值<strong>Ĉ ÷ d ≈ {format(measuredRatio)}（ε = {readingError >= 0 ? '+' : ''}{format(readingError, 1)} cm）</strong></span>
      </div>
      <p className="primary-animation-note">图中按理想圆的几何关系精确计算周长并作展开示意；它不是实际测量，也不表示画面按真实尺度制作。真实实验可用细绳绕圆一周并量出长度 C，再量直径 d；有限精度下 C ÷ d 只是接近 π。滑块中的 ε 仅模拟读数误差。π 是精确常数，3.14 是近似值。</p>
    </div>
  );
}
