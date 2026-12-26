import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const topicPath = '/#/topic/junior-circle-tangent-segments-equal';
const title = '圆外一点引两条切线：切线段相等';

test.describe('junior circle tangent segments equal', () => {
  test('homepage entry, sources, draft status and default theorem are visible', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
    await expect(page.getByText('当前已有 25 个范围明确的专题')).toBeVisible();
    await page.locator('a[href*="junior-circle-tangent-segments-equal"]').first().click();
    await expect(page).toHaveURL(/#\/topic\/junior-circle-tangent-segments-equal$/);
    await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
    await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
    await expect(page.getByRole('link', { name: /LibreTexts.*Tangents to the Circle/i })).toBeVisible();
    const stage = page.getByTestId('junior-circle-tangent-segments-equal-stage');
    await expect(stage).toContainText('OP = r + δ = 5 cm');
    await expect(stage).toContainText('PA=PB=4 cm');
    await expect(stage.locator('svg[role="img"]')).toHaveAttribute('aria-label', /OP=5 cm.*HL\/RHS.*PA=PB=4 cm/);
  });

  test('parameters update both tangent lengths; exercise is answerable', async ({ page }) => {
    await page.goto(topicPath);
    await page.getByRole('slider', { name: '圆半径 r' }).press('End');
    await page.getByRole('slider', { name: '圆外点间隙 δ' }).press('End');
    const stage = page.getByTestId('junior-circle-tangent-segments-equal-stage');
    await expect(stage).toContainText('OA = OB = r = 6 cm');
    await expect(stage).toContainText('OP = r + δ = 10 cm');
    await expect(stage).toContainText('PA=PB=8 cm');
    const question = page.locator('.practice-question').first();
    await question.getByRole('textbox', { name: '练习答案' }).fill('12');
    await question.getByRole('button', { name: '检查答案' }).click();
    await expect(question.locator('.practice-feedback')).toContainText('答对了');
  });

  test('320px viewport, keyboard stage scrolling, proof progress and deep-link refresh work', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.goto(topicPath);
    const stage = page.getByTestId('junior-circle-tangent-segments-equal-stage');
    await stage.focus();
    await expect(stage).toHaveAttribute('tabindex', '0');
    expect(await stage.evaluate((element) => element.scrollWidth)).toBeGreaterThan(await stage.evaluate((element) => element.clientWidth));
    await page.keyboard.press('ArrowRight');
    expect(await stage.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    const progress = page.getByRole('slider', { name: '动画进度' });
    await progress.press('End');
    await expect(page.getByTestId('junior-circle-tangent-segments-equal-step')).toContainText('第 3 步');
    await expect(stage).toContainText('△OAP 与 △OBP 由斜边和一条直角边');
    await progress.press('Home');
    await expect(page.getByTestId('junior-circle-tangent-segments-equal-step')).toContainText('第 1 步');
    await page.reload();
    await expect(page).toHaveURL(/#\/topic\/junior-circle-tangent-segments-equal$/);
    await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  });
});
