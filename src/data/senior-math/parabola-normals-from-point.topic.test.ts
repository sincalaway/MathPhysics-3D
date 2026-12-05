import { describe, expect, it } from 'vitest';
import { TopicSchema } from '../../types/topic';
import { seniorParabolaNormalsFromPointTopic } from './parabola-normals-from-point.topic';
describe('给定点作抛物线法线专题数据', () => { it('结构、范围、来源和草稿状态正确', () => { const t=TopicSchema.parse(seniorParabolaNormalsFromPointTopic); expect(t.id).toBe('senior-parabola-normals-from-point'); expect(t.reviewStatus).toBe('draft'); expect(t.lastReviewed).toBeNull(); expect(t.parameters.map(p=>p.key)).toEqual(['p','h','k']); expect(t.conditions.join(' ')).toContain('不把重数当作法线条数'); expect(t.sources.map(s=>s.url)).toContain('https://amsi.org.au/ESA_Senior_Years/SeniorTopic2/2a/2a_2content_12.html'); }); });
