import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const topicPath = '/#/topic/junior-triangle-interior-angle-sum';
const title = '三角形内角和：三个内角之和为 180°';
const stageId = 'junior-triangle-interior-angle-sum-stage';
const readoutId = 'junior-triangle-interior-angle-sum-readout';
const stepId = 'junior-triangle-interior-angle-sum-step';

test.describe('junior triangle interior angle sum', () => {
  test('homepage entry, sources, draft status and default theorem are visible', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
    await expect(page.getByText('当前已有 32 个范围明确的专题')).toBeVisible();
    await page.locator('a[href*="junior-triangle-interior-angle-sum"]').first().click();
    await expect(page).toHaveURL(/#\/topic\/junior-triangle-interior-angle-sum$/);
    await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
    await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
    await expect(page.getByRole('link', { name: /OpenStax.*10\.3.*Triangles/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /Khan Academy.*Angles in a triangle sum to 180° proof/i })).toBeVisible();
    const stage = page.getByTestId(stageId);
    await expect(stage.locator('svg[role="img"]')).toHaveAttribute('aria-label', /50°、60°、70°.*180°/);
    await expect(stage).toContainText('α + β + γ = 180°');
    await expect(stage).toContainText('辅助线 ℓ ∥ AB');
  });

  test('angle controls update the triangle and the exercise can be answered', async ({ page }) => {
    await page.goto(topicPath);
    await page.getByRole('slider', { name: '∠A 的度数 α' }).press('End');
    await page.getByRole('slider', { name: '∠B 的度数 β' }).press('Home');
    const stage = page.getByTestId(stageId);
    await expect(stage.getByTestId(readoutId)).toContainText('m(∠A)70°');
    await expect(stage.getByTestId(readoutId)).toContainText('m(∠B)30°');
    await expect(stage.getByTestId(readoutId)).toContainText('m(∠C)80°');
    await expect(stage.getByTestId(readoutId)).toContainText('内角和180°');

    const question = page.locator('.practice-question').first();
    await question.getByRole('textbox', { name: '练习答案' }).fill('53');
    await question.getByRole('button', { name: '检查答案' }).click();
    await expect(question.locator('.practice-feedback')).toContainText('答对了');
  });

  test('320px viewport, keyboard stage scrolling, proof progress and deep-link refresh work', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.goto(topicPath);
    const stage = page.getByTestId(stageId);
    await stage.focus();
    await expect(stage).toBeFocused();
    expect(await stage.evaluate((element) => element.scrollWidth)).toBeGreaterThan(await stage.evaluate((element) => element.clientWidth));
    await stage.press('ArrowRight');
    expect(await stage.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);

    await page.getByRole('slider', { name: '∠A 的度数 α' }).press('End');
    const progress = page.getByRole('slider', { name: '动画进度' });
    await progress.press('End');
    await expect(page.getByTestId(stepId)).toContainText('第 4 步：平角代入得 α + β + γ = 180°');
    await progress.press('Home');
    await expect(page.getByTestId(stepId)).toContainText('第 1 步');
    await page.reload();
    await expect(page).toHaveURL(/#\/topic\/junior-triangle-interior-angle-sum$/);
    await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  });
});
