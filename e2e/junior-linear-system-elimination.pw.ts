import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const topicPath = '/#/topic/junior-linear-system-elimination';
const title = '二元一次方程组的消元法';

test.describe('junior linear system elimination', () => {
  test('首页入口、草稿来源、默认方程组和键盘进度可用', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
    await expect(page.getByText('当前已有 18 个范围明确的专题')).toBeVisible();
    await expect(page.locator('.curriculum-note').filter({ hasText: '当前 18 条内容仍为草稿' })).toBeVisible();
    await page.locator('a[href*="junior-linear-system-elimination"]').first().click();
    await expect(page).toHaveURL(/#\/topic\/junior-linear-system-elimination$/);
    await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
    await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
    await expect(page.getByRole('link', { name: /OpenStax.*5\.3/i })).toBeVisible();

    const stage = page.getByTestId('junior-linear-system-elimination-stage');
    await expect(stage.getByTestId('junior-linear-system-elimination-line')).toHaveCount(2);
    await expect(stage.getByTestId('junior-linear-system-elimination-line').nth(0)).toHaveText('2x + y = 7');
    await expect(stage.getByTestId('junior-linear-system-elimination-line').nth(1)).toHaveText('x − 2y = 6');
    const progress = page.getByRole('slider', { name: '讲解进度' });
    await expect(progress).toHaveAttribute('aria-valuetext', /第 1 步，共 7 步/);
    await progress.focus();
    await page.keyboard.press('End');
    await expect(progress).toHaveAttribute('aria-valuetext', /第 7 步，共 7 步/);
    await expect(stage).toContainText('两式均成立 ✓');
    await progress.fill('0.15');
    await expect(progress).toHaveAttribute('aria-valuetext', /第 2 步，共 7 步/);
    await expect(stage).toContainText('4x + 2y = 14');
  });

  test('参数变化驱动正确消元、唯一解回代与有序对练习', async ({ page }) => {
    await page.goto(topicPath);
    await page.locator('#parameter-a').fill('3');
    await page.locator('#parameter-k').fill('2');
    await page.locator('#parameter-u').fill('10');
    await page.locator('#parameter-v').fill('8');
    const progress = page.getByRole('slider', { name: '讲解进度' });
    await progress.fill('0.3');

    const stage = page.getByTestId('junior-linear-system-elimination-stage');
    await expect(stage).toContainText('6x + 2y = 20');
    await expect(stage).toContainText('x − 2y = 8');
    await expect(stage).toContainText('7x = 28');
    await progress.fill('0.6');
    await expect(stage).toContainText('y = 10 − 3×(4) = −2');
    await progress.fill('1');
    await expect(stage).toContainText('(4, −2)');
    await expect(stage).toContainText('两式均成立 ✓');

    const question = page.locator('.practice-question').first();
    await question.getByRole('textbox', { name: '练习答案' }).fill('(4,−2)');
    await question.getByRole('button', { name: '检查答案' }).click();
    await expect(question.locator('.practice-feedback')).toContainText('答对了');
  });

  test('精确分数解、320px 窄屏内滚动和深链刷新稳定', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.goto(topicPath);
    await page.locator('#parameter-u').fill('7');
    await page.locator('#parameter-v').fill('5');
    const progress = page.getByRole('slider', { name: '讲解进度' });
    await progress.fill('1');

    const stage = page.getByTestId('junior-linear-system-elimination-stage');
    await expect(stage).toContainText('(19/5, −3/5)');
    await expect(stage).toContainText('2×(19/5) + (−3/5) = 7 ✓');
    expect(await stage.evaluate((element) => element.scrollWidth)).toBeGreaterThan(await stage.evaluate((element) => element.clientWidth));
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);

    await page.reload();
    await expect(page).toHaveURL(/#\/topic\/junior-linear-system-elimination$/);
    await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
    await expect(page.locator('#parameter-v')).toHaveValue('6');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  });
});
