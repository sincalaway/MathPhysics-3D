import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';
const topicPath = '/#/topic/junior-inverse-proportional-function';
const title = '反比例函数 y=k/x 的图像与象限';

test.describe('junior inverse proportional function', () => {
  test('首页入口、草稿来源和默认两支图像可用', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
    await expect(page.getByText('当前已有 20 个范围明确的专题')).toBeVisible();
    await page.locator('a[href*="junior-inverse-proportional-function"]').first().click();
    await expect(page).toHaveURL(/#\/topic\/junior-inverse-proportional-function$/);
    await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
    await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
    await expect(page.getByRole('link', { name: /OpenStax.*5\.8/i })).toBeVisible();
    const stage = page.getByTestId('junior-inverse-proportional-function-stage');
    await expect(stage).toContainText('第一象限（两支：I、III）');
    await expect(stage).toContainText('坐标轴为渐近线');
  });
  test('k 正负和非零 x 参数真实联动到点与象限', async ({ page }) => {
    await page.goto(topicPath);
    await page.getByRole('button', { name: '−2' }).first().click();
    await page.getByRole('button', { name: '3' }).last().click();
    const stage = page.getByTestId('junior-inverse-proportional-function-stage');
    await expect(stage).toContainText('函数y = -2/x');
    await expect(stage).toContainText('(3, -2/3 ≈ -0.666667)');
    await expect(stage).toContainText('第四象限（两支：II、IV）');
    const question = page.locator('.practice-question').first();
    await question.getByRole('textbox', { name: '练习答案' }).fill('第四象限');
    await question.getByRole('button', { name: '检查答案' }).click();
    await expect(question.locator('.practice-feedback')).toContainText('答对了');
  });
  test('320px 窄屏、键盘焦点和深链刷新稳定', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.goto(topicPath);
    const stage = page.getByTestId('junior-inverse-proportional-function-stage');
    await stage.focus();
    await expect(stage).toHaveAttribute('tabindex', '0');
    expect(await stage.evaluate((element) => element.scrollWidth)).toBeGreaterThan(await stage.evaluate((element) => element.clientWidth));
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    await page.reload();
    await expect(page).toHaveURL(/#\/topic\/junior-inverse-proportional-function$/);
    await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  });
});
