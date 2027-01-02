import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const topicPath = '/#/topic/junior-same-side-interior-angles-supplementary';
const title = '平行线被截线所截：同旁内角互补';
const stageId = 'junior-same-side-interior-angles-supplementary-stage';
const readoutId = 'junior-same-side-interior-angles-supplementary-readout';
const stepId = 'junior-same-side-interior-angles-supplementary-step';

test.describe('junior same-side interior angles supplementary', () => {
  test('homepage entry, source, draft status and default supplementary theorem are visible', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
    await expect(page.getByText('当前已有 32 个范围明确的专题')).toBeVisible();
    await page.locator('a[href*="junior-same-side-interior-angles-supplementary"]').first().click();
    await expect(page).toHaveURL(/#\/topic\/junior-same-side-interior-angles-supplementary$/);
    await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
    await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
    await expect(page.getByRole('link', { name: /CK-12.*Same Side Interior Angles/i })).toBeVisible();
    const stage = page.getByTestId(stageId);
    await expect(stage.locator('svg[role="img"]')).toHaveAttribute('aria-label', /∠APQ 为 60°，∠BQP 为 120°，两角和为 180°/);
    await expect(stage).toContainText('m(∠APQ)+m(∠BQP)=180°');
  });

  test('angle control updates the supplementary pair and the exercise can be answered', async ({ page }) => {
    await page.goto(topicPath);
    await page.getByRole('slider', { name: '同旁内角 θ' }).press('End');
    const stage = page.getByTestId(stageId);
    await expect(stage).toContainText('m(∠APQ)+m(∠BQP)=180°');
    await expect(stage).toContainText('θ = 150°');
    await expect(stage.getByTestId(readoutId)).toContainText('m(∠APQ)150°');
    await expect(stage.getByTestId(readoutId)).toContainText('m(∠BQP)30°');
    await expect(stage.getByTestId(readoutId)).toContainText('两角和180°');

    const question = page.locator('.practice-question').first();
    await question.getByRole('textbox', { name: '练习答案' }).fill('52');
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

    const angleSlider = page.getByRole('slider', { name: '同旁内角 θ' });
    await angleSlider.press('End');
    const progress = page.getByRole('slider', { name: '动画进度' });
    await progress.press('End');
    await expect(page.getByTestId(stepId)).toContainText('第 4 步');
    await expect(page.getByTestId(stepId)).toContainText('150° + 30° = 180°');
    await progress.press('Home');
    await expect(page.getByTestId(stepId)).toContainText('第 1 步');
    await page.reload();
    await expect(page).toHaveURL(/#\/topic\/junior-same-side-interior-angles-supplementary$/);
    await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  });
});
