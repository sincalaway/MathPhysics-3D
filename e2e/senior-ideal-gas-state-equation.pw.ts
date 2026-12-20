import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT, SENIOR_PHYSICS_TOPIC_COUNT } from './test-baselines';

const topicUrl = '/#/topic/senior-ideal-gas-state-equation';

test.describe('senior ideal gas state equation', () => {
  test('目录计数、默认状态和教材来源', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
    await expect(page.locator('.hero-stat').filter({ hasText: '高中物理首批' }).locator('strong')).toHaveText(String(SENIOR_PHYSICS_TOPIC_COUNT));
    await page.goto(topicUrl);
    const stage = page.getByTestId('ideal-gas-stage');
    await expect(page.getByRole('heading', { name: '理想气体状态方程与状态变化', level: 1 })).toBeVisible();
    await expect(stage).toHaveAttribute('data-reference-pressure-kpa', '124.716939');
    await expect(stage).toHaveAttribute('data-current-temperature-k', '300.000');
    await expect(stage).toHaveAttribute('data-current-volume-l', '10.000');
    await expect(stage).toHaveAttribute('data-current-pressure-kpa', '124.716939');
    await expect(page.getByTestId('ideal-gas-readouts')).toContainText('4.1572 J/K');
    await expect(page.getByRole('link', { name: /The Ideal Gas Law/ })).toBeVisible();
    await expect(page.getByRole('link', { name: /Molecular Model of an Ideal Gas/ })).toBeVisible();
  });

  test('进度插值与温度/体积参数实时更新理想气体压强', async ({ page }) => {
    await page.goto(topicUrl);
    const stage = page.getByTestId('ideal-gas-stage');
    const progress = page.getByRole('slider', { name: '动画进度' });
    await progress.fill('0.5');
    await expect(stage).toHaveAttribute('data-current-temperature-k', '375.000');
    await expect(stage).toHaveAttribute('data-current-volume-l', '12.500');
    await expect(stage).toHaveAttribute('data-current-pressure-kpa', '124.716939');
    await progress.fill('1');
    await expect(stage).toHaveAttribute('data-current-temperature-k', '450.000');
    await expect(stage).toHaveAttribute('data-current-volume-l', '15.000');
    await page.getByRole('slider', { name: '目标体积 V₂' }).fill('10');
    const pressure = Number(await stage.getAttribute('data-current-pressure-kpa'));
    expect(pressure).toBeGreaterThan(124.716939);
    await expect(stage).toHaveAttribute('data-pv-over-t-j-per-k', '4.157231309');
  });

  test('320px 窄屏无页面横向溢出，练习可提交', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.goto(topicUrl);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    await expect(page.getByRole('region', { name: /理想气体状态方程交互舞台/ })).toBeVisible();
    const question = page.locator('.practice-question').first();
    await question.getByRole('textbox', { name: '练习答案' }).fill('97.002');
    await question.getByRole('button', { name: '检查答案' }).click();
    await expect(question.locator('.practice-feedback')).toContainText('答对了');
  });
});
