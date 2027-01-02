import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const topicPath = '/#/topic/junior-alternate-interior-angles-equal';
const title = '平行线被截线所截：内错角相等';

test.describe('junior alternate interior angles equal', () => {
  test('homepage entry, source, draft status and default theorem are visible', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
    await expect(page.getByText('当前已有 32 个范围明确的专题')).toBeVisible();
    await page.locator('a[href*="junior-alternate-interior-angles-equal"]').first().click();
    await expect(page).toHaveURL(/#\/topic\/junior-alternate-interior-angles-equal$/);
    await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
    await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
    await expect(page.getByRole('link', { name: /OpenStax.*10\.2.*Angles/i })).toBeVisible();
    const stage = page.getByTestId('junior-alternate-interior-angles-equal-stage');
    await expect(stage.locator('svg[role="img"]')).toHaveAttribute('aria-label', /ℓ₁、ℓ₂.*∠APQ 与 ∠PQR 相等.*60°/);
    await expect(stage).toContainText('m(∠APQ) = m(∠PQR)');
  });

  test('angle control updates both equal angles and the exercise can be answered', async ({ page }) => {
    await page.goto(topicPath);
    await page.getByRole('slider', { name: '内错角 θ' }).press('End');
    const stage = page.getByTestId('junior-alternate-interior-angles-equal-stage');
    await expect(stage).toContainText('m(∠APQ) = m(∠PQR)');
    await expect(stage).toContainText('θ = 150°');
    await expect(stage.getByTestId('junior-alternate-interior-angles-equal-readout')).toContainText('m(∠APQ)150°');
    await expect(stage.getByTestId('junior-alternate-interior-angles-equal-readout')).toContainText('m(∠PQR)150°');

    const question = page.locator('.practice-question').first();
    await question.getByRole('textbox', { name: '练习答案' }).fill('125');
    await question.getByRole('button', { name: '检查答案' }).click();
    await expect(question.locator('.practice-feedback')).toContainText('答对了');
  });

  test('320px viewport, keyboard stage scrolling, explanation progress and deep-link refresh work', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.goto(topicPath);
    const stage = page.getByTestId('junior-alternate-interior-angles-equal-stage');
    await stage.focus();
    await expect(stage).toBeFocused();
    expect(await stage.evaluate((element) => element.scrollWidth)).toBeGreaterThan(await stage.evaluate((element) => element.clientWidth));
    await stage.press('ArrowRight');
    expect(await stage.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);

    await page.getByRole('slider', { name: '内错角 θ' }).press('End');
    const progress = page.getByRole('slider', { name: '动画进度' });
    await progress.press('End');
    await expect(page.getByTestId('junior-alternate-interior-angles-equal-step')).toContainText('第 4 步');
    await expect(page.getByTestId('junior-alternate-interior-angles-equal-step')).toContainText('当前示例 θ=150°');
    await progress.press('Home');
    await expect(page.getByTestId('junior-alternate-interior-angles-equal-step')).toContainText('第 1 步');
    await page.reload();
    await expect(page).toHaveURL(/#\/topic\/junior-alternate-interior-angles-equal$/);
    await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  });
});
