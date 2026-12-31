import { seniorParallelPlateFieldEnergyDensityState } from '../lib/seniorParallelPlateFieldEnergyDensity';
import type { AnimationProps } from './types';

const clamp = (value: number | undefined, fallback: number, min: number, max: number) => {
  const n = Number.isFinite(value) ? (value as number) : fallback;
  return Math.min(max, Math.max(min, n));
};

const format = (value: number, digits = 3) => {
  if (value === 0) return '0';
  return value.toFixed(digits).replace(/\.0+$/, '').replace(/(\.\d*?)0+$/, '$1').replace('-', '−');
};

export default function SeniorParallelPlateFieldEnergyDensityAnimation({ params }: AnimationProps) {
  const areaM2 = clamp(params.areaM2, 0.1, 0.02, 0.2);
  const separationMm = clamp(params.separationMm, 1, 0.5, 5);
  const voltageV = clamp(params.voltageV, 10, 0, 100);
  const state = seniorParallelPlateFieldEnergyDensityState(areaM2, separationMm, voltageV);
  const energized = voltageV > 0;
  const separationPx = 82 + ((separationMm - 0.5) / 4.5) * 46;
  const positivePlateX = 216;
  const negativePlateX = positivePlateX + separationPx + 18;
  const fieldLeft = positivePlateX + 18;
  const fieldRight = negativePlateX;
  const fieldWidth = fieldRight - fieldLeft;
  const arrowYs = [112, 150, 188, 226];

  return (
    <div
      className="senior-physics-stage parallel-plate-field-energy-density-stage"
      role="region"
      aria-label="理想平行板间电场能量密度静态示意；可横向滚动，聚焦后使用左右方向键查看；间距和图示不按比例"
      tabIndex={0}
      data-testid="senior-parallel-plate-field-energy-density-2d"
      data-voltage={voltageV}
    >
      <svg
        className="senior-physics-svg"
        viewBox="0 0 760 340"
        role="img"
        aria-label={`理想真空平行板间均匀电场：A=${format(areaM2, 2)} m²，d=${format(separationMm, 2)} mm，V=${format(voltageV)} V，E=${format(state.fieldVPerM / 1000)} kV/m，u_E=${format(state.energyDensityJPerM3 * 1000)} mJ/m³，板间能量 U=${format(state.storedEnergyJ * 1e9)} nJ；${energized ? '能量密度在理想匀强场区域内处处相同，电场能量均匀分布在板间体积 Ad' : '零电压时场能量为零，板间体积仍存在'}`}
      >
        <defs>
          <marker id="field-energy-arrowhead" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
            <path d="M0 0L10 5L0 10z" fill="#70d8c0" />
          </marker>
          <linearGradient id="field-energy-region" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#70d8c0" stopOpacity="0.16" />
            <stop offset="0.5" stopColor="#70d8c0" stopOpacity="0.34" />
            <stop offset="1" stopColor="#70d8c0" stopOpacity="0.16" />
          </linearGradient>
        </defs>
        <text x="24" y="30" className="senior-physics-title">电场能量密度 · u_E 与板间总能量 U</text>
        <rect x={fieldLeft} y="76" width={fieldWidth} height="176" rx="5" fill={energized ? 'url(#field-energy-region)' : '#394653'} data-testid="field-energy-region" />
        <rect x={positivePlateX} y="72" width="18" height="184" rx="3" fill={energized ? '#e39b63' : '#8492a3'} stroke={energized ? '#ffd8a8' : '#d0d8e0'} strokeWidth="2" data-testid="field-energy-positive-plate" />
        <rect x={negativePlateX} y="72" width="18" height="184" rx="3" fill={energized ? '#668cc7' : '#8492a3'} stroke={energized ? '#b9d2ff' : '#d0d8e0'} strokeWidth="2" data-testid="field-energy-negative-plate" />
        {energized && <>
          <text x={positivePlateX + 5} y="62" className="senior-physics-small" data-testid="field-energy-positive-sign">+</text>
          <text x={negativePlateX + 5} y="62" className="senior-physics-small" data-testid="field-energy-negative-sign">−</text>
          <g stroke="#70d8c0" strokeWidth="2" markerEnd="url(#field-energy-arrowhead)" aria-label="正板到负板的均匀电场方向">
            {arrowYs.map((y) => <line key={y} data-testid="field-energy-arrow" x1={fieldLeft + 5} y1={y} x2={fieldRight - 5} y2={y} />)}
          </g>
        </>}
        <text x={positivePlateX - 3} y="278" className="senior-physics-small">{energized ? '正板' : '左板'}</text>
        <text x={negativePlateX - 3} y="278" className="senior-physics-small">{energized ? '负板' : '右板'}</text>
        <line x1={fieldLeft} y1="294" x2={fieldRight} y2="294" stroke="#92a4b6" strokeDasharray="4 3" />
        <line x1={fieldLeft} y1="287" x2={fieldLeft} y2="301" stroke="#92a4b6" />
        <line x1={fieldRight} y1="287" x2={fieldRight} y2="301" stroke="#92a4b6" />
        <text x={(fieldLeft + fieldRight) / 2 - 29} y="316" className="senior-physics-small">d={format(separationMm, 2)} mm</text>
        <text x="430" y="96" className="senior-physics-small">u_E = ½ ε₀ E²</text>
        <text x="430" y="128" className="senior-physics-small">U = u_E · (A d)</text>
        <text x="430" y="160" className="senior-physics-small">E = V / d</text>
        <text x="430" y="198" className="senior-physics-caption">板间均匀场区域</text>
        <text x="430" y="222" className="senior-physics-caption">阴影示意能量所在体积，非比例图</text>
        <text x="24" y="326" className="senior-physics-caption">{energized ? '箭头只示意电场方向；能量密度在理想匀强场区域内处处相同。' : 'V=0：E、u_E 与 U 均为零；几何体积 Ad 仍存在。'}</text>
      </svg>
      <div className="senior-physics-readouts" aria-live="polite">
        <div><span>电场强度 E</span><strong data-testid="field-energy-field">{format(state.fieldVPerM / 1000)} kV/m</strong></div>
        <div><span>能量密度 u_E</span><strong data-testid="field-energy-density">{format(state.energyDensityJPerM3 * 1000)} mJ/m³</strong></div>
        <div><span>板间体积 Ad</span><strong data-testid="field-energy-volume">{format(state.fieldVolumeM3 * 1e6)} cm³</strong></div>
        <div><span>总场能 U</span><strong data-testid="field-energy-total">{format(state.storedEnergyJ * 1e9)} nJ</strong></div>
      </div>
      <p className="senior-physics-note">参数范围：A=0.02–0.2 m²，d=0.5–5 mm，V=0–100 V。用 SI 单位计算 E、u_E 与 U；静态理想真空模型忽略边缘效应，不表示充放电过程或真实器件响应；无需播放进度。</p>
    </div>
  );
}
