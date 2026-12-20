import { describe, expect, it } from 'vitest';
import { DEFAULT_AMOUNT_MOL, DEFAULT_PRESSURE_KPA, DEFAULT_INITIAL_TEMPERATURE_K, DEFAULT_FINAL_TEMPERATURE_K, GAS_CONSTANT_J_PER_MOL_K, idealGasIsobaricProcess, isobaricState } from './seniorIdealGasIsobaricFirstLaw';

describe('单原子理想气体准静态等压过程模型',()=>{
  it('默认升温满足 pV=nRT、W=pΔV、ΔU=3nRΔT/2、Q=5nRΔT/2',()=>{
    const s=idealGasIsobaricProcess(DEFAULT_AMOUNT_MOL,DEFAULT_PRESSURE_KPA,DEFAULT_INITIAL_TEMPERATURE_K,DEFAULT_FINAL_TEMPERATURE_K,1);
    expect(s.initial.volumeL).toBeCloseTo(12.471693927,8); expect(s.final.volumeL).toBeCloseTo(18.707540891,8);
    expect(s.initial.pressurePa*s.initial.volumeM3).toBeCloseTo(DEFAULT_AMOUNT_MOL*GAS_CONSTANT_J_PER_MOL_K*DEFAULT_INITIAL_TEMPERATURE_K,10);
    expect(s.final.pressurePa*s.final.volumeM3).toBeCloseTo(DEFAULT_AMOUNT_MOL*GAS_CONSTANT_J_PER_MOL_K*DEFAULT_FINAL_TEMPERATURE_K,10);
    expect(s.workBy_J).toBeCloseTo(623.58469635,6); expect(s.deltaU_J).toBeCloseTo(935.377044525,6); expect(s.heat_J).toBeCloseTo(1558.961740875,6);
    expect(s.heat_J).toBeCloseTo(2.5*DEFAULT_AMOUNT_MOL*GAS_CONSTANT_J_PER_MOL_K*150,6);
    expect(s.heat_J-s.deltaU_J-s.workBy_J).toBeCloseTo(0,10);
  });

  it('降温给出负的 ΔV、W_by、ΔU 和 Q',()=>{ const s=idealGasIsobaricProcess(.5,100,400,250,1); expect(s.deltaVolumeM3).toBeLessThan(0); expect(s.workBy_J).toBeLessThan(0); expect(s.deltaU_J).toBeLessThan(0); expect(s.heat_J).toBeLessThan(0); });
  it('零温变是零体积功、零内能变化和零热量',()=>{ const s=idealGasIsobaricProcess(.5,100,300,300,1); expect(s.deltaVolumeM3).toBe(0); expect(s.workBy_J).toBe(0); expect(s.deltaU_J).toBe(0); expect(s.heat_J).toBe(0); });

  it('进度钳位且拒绝非法状态',()=>{
    expect(idealGasIsobaricProcess(.5,100,300,450,-1).current.temperatureK).toBe(300); expect(idealGasIsobaricProcess(.5,100,300,450,2).current.temperatureK).toBe(450);
    expect(()=>idealGasIsobaricProcess(.5,100,300,450,Number.NaN)).toThrow(RangeError);
    expect(()=>idealGasIsobaricProcess(0,100,300,450,0)).toThrow(RangeError); expect(()=>idealGasIsobaricProcess(.5,0,300,450,0)).toThrow(RangeError);
  });

  it('拒绝无法表示的压力、体积和过程能量，不返回 Infinity/NaN',()=>{
    expect(()=>isobaricState(1,Number.MAX_VALUE,300)).toThrow(RangeError); // kPa 转 Pa 溢出
    expect(()=>isobaricState(Number.MIN_VALUE,1,Number.MIN_VALUE)).toThrow(RangeError); // m³ 下溢为零
    expect(()=>idealGasIsobaricProcess(Number.MAX_VALUE,Number.MAX_VALUE/1000,1,2,1)).toThrow(RangeError); // 能量不可表示
  });

  it('支持结果可表示但 n×T 中间乘法会溢出的状态',()=>{
    const s=isobaricState(Number.MAX_VALUE,Number.MAX_VALUE/1000,2);
    expect(Number.isFinite(s.volumeM3)).toBe(true); expect(s.volumeM3).toBeCloseTo(2*GAS_CONSTANT_J_PER_MOL_K,12);
    expect(s.volumeM3/(2*GAS_CONSTANT_J_PER_MOL_K)).toBeCloseTo(Number.MAX_VALUE/s.pressurePa,12);
  });

  it('极端可表示过程仍保持状态与第一定律恒等式',()=>{
    const s=idealGasIsobaricProcess(Number.MAX_VALUE,Number.MAX_VALUE/1000,1,1+Number.EPSILON,0.5);
    for(const state of [s.initial,s.current,s.final]) { expect(Number.isFinite(state.pressurePa)&&state.pressurePa>0).toBe(true); expect(Number.isFinite(state.volumeM3)&&state.volumeM3>0).toBe(true); expect(Number.isFinite(state.volumeL)&&state.volumeL>0).toBe(true); }
    expect(Number.isFinite(s.deltaU_J)&&Number.isFinite(s.workBy_J)&&Number.isFinite(s.heat_J)).toBe(true);
    expect(s.deltaVolumeM3).toBeGreaterThan(0);
    expect((s.deltaVolumeM3*s.initial.pressurePa)/s.workBy_J).toBeCloseTo(1,12);
    expect(Math.abs(s.heat_J-s.deltaU_J-s.workBy_J)/Math.abs(s.heat_J)).toBeLessThan(1e-14);
  });
});
