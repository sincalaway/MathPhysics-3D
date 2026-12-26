import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';
const topicPath = '/#/topic/junior-inscribed-central-angle';
const title = '同圆中圆周角与圆心角的关系';
test.describe('junior inscribed and central angle', () => {
  test('首页入口、来源、草稿状态与默认定理可见', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
    await expect(page.getByText('当前已有 25 个范围明确的专题')).toBeVisible();
    await page.locator('a[href*="junior-inscribed-central-angle"]').first().click();
    await expect(page).toHaveURL(/#\/topic\/junior-inscribed-central-angle$/);
    await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
    await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
    await expect(page.getByRole('link', { name: /K12 LibreTexts.*Inscribed Angles in Circles/i })).toBeVisible();
    const stage = page.getByTestId('junior-inscribed-central-angle-stage');
    await expect(stage).toContainText('∠AOB = 80°');
    await expect(stage).toContainText('∠ACB = 40°');
    await expect(stage.locator('svg[role="img"]')).toHaveAttribute('aria-label', /80°.*40°/);
  });
  test('圆心角与顶点位置联动、练习可作答', async ({ page }) => {
    await page.goto(topicPath);
    await page.getByRole('slider', { name: '圆心角 θ' }).press('End');
    const stage = page.getByTestId('junior-inscribed-central-angle-stage');
    await expect(stage).toContainText('∠AOB = 160°');
    await expect(stage).toContainText('∠ACB = 80°');
    await page.getByRole('slider', { name: '顶点位置 C' }).press('Home');
    await expect(stage).toContainText('vertexAngle=140°');
    await expect(stage).toContainText('∠ACB = 80°');
    const question = page.locator('.practice-question').first();
    await question.getByRole('textbox', { name: '练习答案' }).fill('60');
    await question.getByRole('button', { name: '检查答案' }).click();
    await expect(question.locator('.practice-feedback')).toContainText('答对了');
  });
  test('320px 窄屏、键盘横向滚动和深链刷新稳定', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.goto(topicPath);
    const stage = page.getByTestId('junior-inscribed-central-angle-stage');
    await stage.focus();
    await expect(stage).toHaveAttribute('tabindex', '0');
    expect(await stage.evaluate((element) => element.scrollWidth)).toBeGreaterThan(await stage.evaluate((element) => element.clientWidth));
    await page.keyboard.press('ArrowRight');
    expect(await stage.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    await page.reload();
    await expect(page).toHaveURL(/#\/topic\/junior-inscribed-central-angle$/);
    await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  });
});
