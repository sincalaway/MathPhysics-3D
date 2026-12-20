import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const topicPath = '/#/topic/junior-rational-division';
const title = '有理数除法';

test.describe('junior rational division', () => {
  test('首页入口、默认示例、草稿状态与倒数/零规则来源正确', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
    await page.locator('a[href*="junior-rational-division"]').first().click();
    await expect(page).toHaveURL(/#\/topic\/junior-rational-division$/);
    await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
    await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
    await expect(page.getByText('除数 b≠0；b=0 时明示“不能除以 0”，结果未定义。')).toBeVisible();
    await expect(page.getByRole('link', { name: /Mathematics LibreTexts.*9\.2\.4/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /OpenStax Prealgebra 2e.*1\.5/i })).toBeVisible();
    await expect(page.getByTestId('junior-rational-division-stage')).toContainText('−2');
  });

  test('改变参数、除数为零时明示未定义，进度只改变讲解阶段', async ({ page }) => {
    await page.goto(topicPath);
    const stage = page.getByTestId('junior-rational-division-stage');
    const progress = page.getByRole('slider', { name: '动画进度' });
    await expect(stage).toContainText('−3');
    await expect(stage).toContainText('1.5');
    await page.locator('#parameter-a').fill('4');
    await page.locator('#parameter-b').fill('-2');
    await expect(stage).toContainText('−2');
    await page.locator('#parameter-b').fill('0');
    await expect(stage).toContainText('不能除以 0');
    await expect(stage).toContainText('商未定义');
    await progress.fill('0.5');
    await expect(stage).toContainText('进度 50%');
    await progress.fill('1');
    await expect(stage).toContainText('除数为 0');
  });

  test('320px 窄屏无横向溢出，练习可提交且深链刷新恢复默认参数', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.goto(topicPath);
    await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    const question = page.locator('.practice-question').first();
    await question.getByRole('textbox', { name: '练习答案' }).fill('-2');
    await question.getByRole('button', { name: '检查答案' }).click();
    await expect(question.locator('.practice-feedback')).toContainText('答对了');
    await page.reload();
    await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
    await expect(page.locator('#parameter-a')).toHaveValue('-3');
    await expect(page.locator('#parameter-b')).toHaveValue('1.5');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  });
});
