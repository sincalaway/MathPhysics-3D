import { describe, expect, it } from 'vitest';
import { seniorUniformFieldInductionState as state } from './seniorUniformFieldInduction';
describe('匀强场电磁感应模型', () => {
  it('计算默认参数', () => { const s=state(20,.02,.1,.5,.5,5,.5); expect(s.emfV).toBeCloseTo(-.32); expect(s.currentA).toBeCloseTo(-.064); });
  it('覆盖正负变化率和零变化', () => { expect(state(1,.1,.5,-.5,1,2,1).currentA).toBeCloseTo(.05); expect(state(1,.1,.2,.2,1,2,.5).currentDirection).toBe('none'); expect(state(1,.1,.5,-.5,1,2,.5).inducedFieldDirection).toBe('positive-normal'); expect(state(1,.1,-.1,.1,1,2,.5).fieldT).toBeCloseTo(0); expect(state(1,.1,-.1,.1,1,2,.5).inducedFieldDirection).toBe('negative-normal'); });
  it('拒绝非法边界', () => { expect(()=>state(0,.1,0,1,1,1,0)).toThrow(); expect(()=>state(1,.1,0,1,0,1,0)).toThrow(); expect(()=>state(1,.1,0,1,1,1,1.1)).toThrow(); });
});
