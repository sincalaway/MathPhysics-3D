import { seniorParallelPlateCapacitorState } from '../lib/seniorParallelPlateCapacitor';
import type { AnimationProps } from './types';

const clamp = (value: number | undefined, fallback: number, min: number, max: number) => {
  const n = Number.isFinite(value) ? (value as number) : fallback;
  return Math.min(max, Math.max(min, n));
};

const format = (value: number, digits = 3) => {
  if (Math.abs(value) < 0.0005) return '0';
  return value.toFixed(digits).replace('-', '−');
};

export default function SeniorParallelPlateCapacitorAnimation({ params, progress: _progress }: AnimationProps) {
  const areaM2 = clamp(params.areaM2, 0.1, 0.02, 0.2);
  const separationMm = clamp(params.separationMm, 1, 0.5, 5);
  const voltageV = clamp(params.voltageV, 10, 0, 100);
  const state = seniorParallelPlateCapacitorState(areaM2, separationMm, voltageV);
  const energized = voltageV > 0;
  const separationPx = 46 + ((separationMm - 0.5) / 4.5) * 54;
  const negativeX = 250 + separationPx;
  const fieldMidX = (250 + negativeX) / 2;
  const arrows = [110, 150, 190, 230].map((y) => (
    <line key={y} data-testid="capacitor-field-arrow" x1={250 + 18} y1={y} x2={negativeX - 18} y2={y} />
  ));

  return (
    <div
      className="senior-physics-stage parallel-plate-capacitor-stage"
      role="region"
      aria-label="理想平行板电容器静态示意；可横向滚动，聚焦后使用左右方向键查看；间距和图示不按比例"
      tabIndex={0}
      data-testid="senior-parallel-plate-capacitor-2d"
      data-voltage={voltageV}
      data-voltage-sign={Math.sign(voltageV)}
    >
      <svg className="senior-physics-svg" viewBox="0 0 700 330" role="img" aria-label={`平行板电容器：面积 ${format(areaM2, 2)} m²，间距 ${format(separationMm, 2)} mm，电压 ${format(voltageV)} V；${energized ? '电场从正板指向负板' : '电场为零，无极板电荷'}`}>
        <defs>
          <marker id="capacitor-field-arrowhead" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0 0L10 5L0 10z" fill="#70d8c0" />
          </marker>
        </defs>
        <text x="24" y="28" className="senior-physics-title">理想平行板电容器 · C、Q、U 与匀强电场</text>
        <rect x="232" y="72" width="36" height="184" rx="4" fill={energized ? '#e39b63' : '#8492a3'} stroke={energized ? '#ffd8a8' : '#d0d8e0'} strokeWidth="2" data-testid="capacitor-positive-plate" />
        <rect x={negativeX - 18} y="72" width="36" height="184" rx="4" fill={energized ? '#668cc7' : '#8492a3'} stroke={energized ? '#b9d2ff' : '#d0d8e0'} strokeWidth="2" data-testid="capacitor-negative-plate" />
        {energized && <>
          <text x="241" y="61" className="senior-physics-small" data-testid="capacitor-positive-sign">+</text>
          <text x={negativeX - 5} y="61" className="senior-physics-small" data-testid="capacitor-negative-sign">−</text>
          <g className="capacitor-field-lines" stroke="#70d8c0" strokeWidth="2" markerEnd="url(#capacitor-field-arrowhead)" aria-label="从正板指向负板的电场线">{arrows}</g>
        </>}
        <text x="232" y="278" className="senior-physics-small">{energized ? '正板' : '左极板'}</text>
        <text x={negativeX - 18} y="278" className="senior-physics-small">{energized ? '负板' : '右极板'}</text>
        <line x1="268" y1="294" x2={negativeX - 18} y2="294" stroke="#92a4b6" strokeDasharray="4 3" />
        <text x={fieldMidX - 28} y="313" className="senior-physics-small">d={format(separationMm, 2)} mm</text>
        <text x="410" y="100" className="senior-physics-small">V={format(voltageV)} V</text>
        <text x="410" y="126" className="senior-physics-small">A={format(areaM2, 2)} m²</text>
        <text x="410" y="152" className="senior-physics-small">C=ε₀A/d</text>
        <text x="410" y="178" className="senior-physics-small">E=V/d</text>
        <text x="24" y="300" className="senior-physics-caption">{energized ? '电场线仅示意方向与均匀性，不按电场强度缩放。' : 'V=0：无电荷符号与电场箭头；电容器仍保留几何示意。'}</text>
      </svg>
      <div className="senior-physics-readouts" aria-live="polite">
        <div><span>电容 C</span><strong data-testid="capacitor-capacitance">{format(state.capacitanceF * 1e12)} pF</strong></div>
        <div><span>带电量 |Q|</span><strong data-testid="capacitor-charge">{format(Math.abs(state.chargeC) * 1e9)} nC</strong></div>
        <div><span>能量 U</span><strong data-testid="capacitor-energy">{format(state.energyJ * 1e9)} nJ</strong></div>
        <div><span>电场 E</span><strong data-testid="capacitor-field">{format(state.fieldVPerM)} V/m</strong></div>
      </div>
      <p className="senior-physics-note">参数范围：A=0.02–0.2 m²，d=0.5–5 mm，V=0–100 V；数值均由 SI 模型计算后换算显示。该图是静态理想模型，不表示充电、放电或时间响应；无需播放进度。板间距与几何图示均不按比例。</p>
    </div>
  );
}
