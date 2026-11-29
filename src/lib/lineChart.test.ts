import { describe, expect, it } from 'vitest';
import {
  calculateSimpleLineChart,
  SIMPLE_LINE_CHART_MAX_VALUE,
  summarizeSimpleLineChart,
} from './lineChart';

describe('simple line chart data model', () => {
  it('preserves chronological order and uses the illustrative weekday defaults', () => {
    const points = calculateSimpleLineChart({});
    expect(points.map(({ label, value }) => [label, value])).toEqual([
      ['周一', 12], ['周二', 16], ['周三', 14], ['周四', 22], ['周五', 20],
    ]);
    expect(summarizeSimpleLineChart(points)).toEqual({
      highestDays: ['周四'],
      highestValue: 22,
      lowestDays: ['周一'],
      lowestValue: 12,
      firstToLastChange: 8,
    });
  });

  it('rounds finite values and clamps input to the visualized range', () => {
    const points = calculateSimpleLineChart({ mondayValue: -4, tuesdayValue: 30.6, wednesdayValue: 12.4 });
    expect(points.map(({ value }) => value)).toEqual([0, SIMPLE_LINE_CHART_MAX_VALUE, 12, 22, 20]);
  });

  it('falls back for non-finite values and reports tied highs and lows', () => {
    const defaults = calculateSimpleLineChart({ mondayValue: Number.NaN, tuesdayValue: Number.POSITIVE_INFINITY });
    expect(defaults.slice(0, 2).map(({ value }) => value)).toEqual([12, 16]);

    const tied = calculateSimpleLineChart({
      mondayValue: 0, tuesdayValue: 10, wednesdayValue: 0, thursdayValue: 10, fridayValue: 0,
    });
    expect(summarizeSimpleLineChart(tied)).toMatchObject({
      highestDays: ['周二', '周四'], highestValue: 10,
      lowestDays: ['周一', '周三', '周五'], lowestValue: 0,
      firstToLastChange: 0,
    });
  });

  it('returns a neutral summary for an empty point set', () => {
    expect(summarizeSimpleLineChart([])).toEqual({
      highestDays: [], highestValue: 0, lowestDays: [], lowestValue: 0, firstToLastChange: 0,
    });
  });
});
