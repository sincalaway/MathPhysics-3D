export const GAS_CONSTANT_J_PER_MOL_K = 8.314462618;
export const DEFAULT_AMOUNT_MOL = 0.5;
export const DEFAULT_PRESSURE_KPA = 100;
export const DEFAULT_INITIAL_TEMPERATURE_K = 300;
export const DEFAULT_FINAL_TEMPERATURE_K = 450;

export interface IsobaricState { temperatureK:number; volumeL:number; volumeM3:number; pressurePa:number; }
export interface IsobaricProcessState { progress:number; initial:IsobaricState; final:IsobaricState; current:IsobaricState; deltaTemperatureK:number; deltaVolumeM3:number; deltaU_J:number; workBy_J:number; heat_J:number; }

function positive(value:number,name:string){ if(!Number.isFinite(value)||value<=0) throw new RangeError(`${name} must be positive and finite`); }
function finitePositive(value:number,name:string){ if(!Number.isFinite(value)||value<=0) throw new RangeError(`${name} outside finite numeric range`); return value; }

function multiplyThreeDividePositive(a:number,b:number,c:number,d:number,name:string):number {
  for(const [divided,left,right] of [[a,b,c],[b,a,c],[c,a,b]]) {
    const ratio=divided/d;
    if(Number.isFinite(ratio)&&ratio>0) {
      try { return productPositive(ratio,left,right,name); } catch { /* try another scaling */ }
    }
  }
  throw new RangeError(`${name} outside finite numeric range`);
}

function productPositive(a:number,b:number,c:number,name:string):number {
  const candidates=[a*b*c,a*c*b,b*a*c,b*c*a,c*a*b,c*b*a];
  for(const result of candidates) if(Number.isFinite(result)&&result>0) return result;
  throw new RangeError(`${name} outside finite numeric range`);
}

function pressureInPa(pressureKPa:number):number {
  const pressurePa=pressureKPa*1000;
  return finitePositive(pressurePa,'pressurePa');
}

export function isobaricState(amountMol:number, pressureKPa:number, temperatureK:number):IsobaricState {
  positive(amountMol,'amountMol'); positive(pressureKPa,'pressureKPa'); positive(temperatureK,'temperatureK');
  const pressurePa=pressureInPa(pressureKPa);
  // Compute nRT/p without forming n*R*T first; the final volume must be
  // representable in both cubic metres and litres because both are API fields.
  const volumeM3=multiplyThreeDividePositive(amountMol, GAS_CONSTANT_J_PER_MOL_K, temperatureK, pressurePa, 'volumeM3');
  const volumeL=finitePositive(volumeM3*1000,'volumeL');
  return {temperatureK, volumeL, volumeM3, pressurePa};
}

export function idealGasIsobaricProcess(amountMol:number, pressureKPa:number, initialTemperatureK:number, finalTemperatureK:number, progress:number):IsobaricProcessState {
  positive(amountMol,'amountMol'); positive(pressureKPa,'pressureKPa'); positive(initialTemperatureK,'initialTemperatureK'); positive(finalTemperatureK,'finalTemperatureK');
  if(!Number.isFinite(progress)) throw new RangeError('progress must be finite');
  const p=Math.max(0,Math.min(1,progress));
  const initial=isobaricState(amountMol,pressureKPa,initialTemperatureK);
  const final=isobaricState(amountMol,pressureKPa,finalTemperatureK);
  const currentTemperatureK=p===0 ? initialTemperatureK : p===1 ? finalTemperatureK : initialTemperatureK+(finalTemperatureK-initialTemperatureK)*p;
  const current=isobaricState(amountMol,pressureKPa,currentTemperatureK);
  const deltaTemperatureK=finalTemperatureK-initialTemperatureK;
  // Compute ΔV directly from ΔT rather than subtracting rounded endpoint volumes.
  const deltaVolumeM3=deltaTemperatureK===0 ? 0 : Math.sign(deltaTemperatureK)*multiplyThreeDividePositive(amountMol,GAS_CONSTANT_J_PER_MOL_K,Math.abs(deltaTemperatureK),initial.pressurePa,'deltaVolumeM3');
  if(!Number.isFinite(deltaVolumeM3)) throw new RangeError('deltaVolumeM3 outside finite numeric range');
  const magnitudeU=deltaTemperatureK===0 ? 0 : productPositive(amountMol,GAS_CONSTANT_J_PER_MOL_K,Math.abs(deltaTemperatureK),'deltaU_J')*1.5;
  const deltaU_J=Math.sign(deltaTemperatureK)*magnitudeU;
  // At extreme scales, final.volumeM3 - initial.volumeM3 can lose all useful
  // relative precision. The equivalent pΔV is nRΔT, which is both safer and
  // preserves the first-law identity without hiding cancellation error.
  const magnitudeWork=deltaTemperatureK===0 ? 0 : productPositive(amountMol,GAS_CONSTANT_J_PER_MOL_K,Math.abs(deltaTemperatureK),'workBy_J');
  const workBy_J=Math.sign(deltaTemperatureK)*magnitudeWork;
  const heat_J=deltaU_J+workBy_J;
  if(!Number.isFinite(deltaU_J)||!Number.isFinite(workBy_J)||!Number.isFinite(heat_J)) throw new RangeError('process energy outside finite numeric range');
  return {progress:p,initial,final,current,deltaTemperatureK,deltaVolumeM3,deltaU_J,workBy_J,heat_J};
}
