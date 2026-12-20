import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT, SENIOR_PHYSICS_TOPIC_COUNT } from './test-baselines';

const topicUrl = '/#/topic/senior-transverse-string-traveling-wave';

test.describe('senior transverse string traveling wave', () => {
  test('目录统计、默认物理读数与权威来源', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
    await expect(page.locator('.hero-stat').filter({ hasText: '高中物理首批' }).locator('strong')).toHaveText(String(SENIOR_PHYSICS_TOPIC_COUNT));
    await page.goto(topicUrl);
    const stage = page.getByTestId('traveling-wave-stage');
    const waveSvg = page.locator('svg.transverse-string-traveling-wave-svg');
    await expect(page.getByRole('heading', { name: '均匀弦上的横向正弦行波', level: 1 })).toBeVisible();
    await expect(stage).toHaveAttribute('data-phase-speed-m-per-s', '2.000000');
    await expect(stage).toHaveAttribute('data-transverse-velocity-m-per-s', '-0.12566371');
    await expect(stage).toHaveAttribute('data-string-tension-n', '0.02000000');
    await expect(waveSvg).toHaveAccessibleName(/波形相速 \+2\.000 米每秒.*横向速度 −0\.126 米每秒/);
    await expect(page.getByTestId('traveling-wave-readouts')).toContainText('0.0200 N');
    await expect(page.getByRole('link', { name: /Mathematics of Waves/ })).toBeVisible();
    await expect(page.getByRole('link', { name: /Wave Speed on a Stretched String/ })).toBeVisible();
  });

  test('改变方向与周期进度会联动波形和同一空间坐标的质点状态', async ({ page }) => {
    await page.goto(topicUrl);
    const stage = page.getByTestId('traveling-wave-stage');
    const progress = page.getByRole('slider', { name: '动画进度' });
    await page.getByRole('button', { name: '−x' }).click();
    await expect(stage).toHaveAttribute('data-direction', '-1');
    await expect(stage).toHaveAttribute('data-phase-speed-m-per-s', '-2.000000');
    await expect(stage).toHaveAttribute('data-transverse-velocity-m-per-s', '0.12566371');
    await progress.fill('0.25');
    await expect(stage).toHaveAttribute('data-time-s', '0.125000');
    await expect(stage).toHaveAttribute('data-displacement-m', '0.01000000');
    await expect(stage).toHaveAttribute('data-transverse-acceleration-m-per-s2', '-1.57913670');
  });

  test('练习可提交且 320px 窄屏无页面横向溢出', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.goto(topicUrl);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    const question = page.locator('.practice-question').first();
    await question.getByRole('textbox', { name: '练习答案' }).fill('1.20');
    await question.getByRole('button', { name: '检查答案' }).click();
    await expect(question.locator('.practice-feedback')).toContainText('答对了');
    await expect(page.getByRole('region', { name: /均匀弦横向行波交互舞台/ })).toBeVisible();
  });
});
