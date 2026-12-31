import { describe, expect, it } from 'vitest';
import { convertPrimaryLengthUnit } from './primaryLengthUnitConversion';

describe('mm、cm、m、km 长度单位定点换算模型', () => {
  it('用整数微米基准准确换算 123 mm 的四种等值表示', () => {
    expect(convertPrimaryLengthUnit({ value: 123, unit: 'mm' })).toEqual({
      value: 123, unit: 'mm', totalMicrometres: 123_000,
      values: { mm: '123', cm: '12.3', m: '0.123', km: '0.000123' },
    });
  });
  it('覆盖从 km 输入到 mm 的整数关系', () => {
    expect(convertPrimaryLengthUnit({ value: 2, unit: 'km' }).values).toEqual({ mm: '2000000', cm: '200000', m: '2000', km: '2' });
  });
  it('拒绝非整数、零、越界和未知单位（包括继承属性名）', () => {
    expect(() => convertPrimaryLengthUnit({ value: 0, unit: 'mm' })).toThrow(RangeError);
    expect(() => convertPrimaryLengthUnit({ value: 1001, unit: 'cm' })).toThrow(RangeError);
    expect(() => convertPrimaryLengthUnit({ value: 1.5, unit: 'm' })).toThrow(RangeError);
    expect(() => convertPrimaryLengthUnit({ value: 1, unit: 'inch' as never })).toThrow(RangeError);
    expect(() => convertPrimaryLengthUnit({ value: 1, unit: 'toString' as never })).toThrow(RangeError);
  });
});
