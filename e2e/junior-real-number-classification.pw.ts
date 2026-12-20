import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const topicPath = '/#/topic/junior-real-number-classification';
const title = '实数的分类与数轴表示';

test.describe('junior real-number classification and number line', () => {
  test('首页入口、默认无理数示例、草稿状态和课程来源可见', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
    await page.locator('a[href*="junior-real-number-classification"]').first().click();
    await expect(page).toHaveURL(/#\/topic\/junior-real-number-classification$/);
    await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
    await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
    await expect(page.getByRole('link', { name: /华东师范大学出版社.*初中部分/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /OpenStax Elementary Algebra 2e.*1\.8/i })).toBeVisible();
    await expect(page.getByTestId('junior-real-number-stage')).toContainText('√2 ≈ 1.414');
    await expect(page.getByTestId('junior-real-number-classification')).toHaveText('无理数（实数）');
  });

  test('完全平方根切换为有理数，非完全平方根显示无理数区间', async ({ page }) => {
    await page.goto(topicPath);
    const stage = page.getByTestId('junior-real-number-stage');
    const progress = page.getByRole('slider', { name: '动画进度' });
    await expect(stage).toContainText('1 < √2 < 2');
    await page.locator('#parameter-radicand').fill('4');
    await expect(stage).toContainText('√4 = 2');
    await expect(page.getByTestId('junior-real-number-classification')).toHaveText('有理数（实数）');
    await page.locator('#parameter-radicand').fill('7');
    await expect(stage).toContainText('2 < √7 < 3');
    await expect(page.getByTestId('junior-real-number-classification')).toHaveText('无理数（实数）');
    await progress.fill('0');
    await expect(page.getByTestId('junior-real-number-progress')).toContainText('第 1 步');
    await progress.fill('1');
    await expect(page.getByTestId('junior-real-number-progress')).toContainText('第 3 步');
    await expect(page.getByTestId('junior-real-number-progress')).toContainText('不表示真实时间');
  });

  test('320px 窄屏无横向溢出，练习可提交且深链刷新恢复默认根号', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.goto(topicPath);
    await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    const question = page.locator('.practice-question').first();
    await question.getByRole('textbox', { name: '练习答案' }).fill('无理数');
    await question.getByRole('button', { name: '检查答案' }).click();
    await expect(question.locator('.practice-feedback')).toContainText('答对了');
    await page.reload();
    await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
    await expect(page.locator('#parameter-radicand')).toHaveValue('2');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  });
});
