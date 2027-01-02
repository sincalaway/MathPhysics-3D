import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const topicPath = '/#/topic/junior-corresponding-angles-equal';
const title = '平行线被截线所截：同位角相等';

test.describe('junior corresponding angles equal', () => {
  test('homepage entry, source, draft status and default theorem are visible', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
    await expect(page.getByText('当前已有 31 个范围明确的专题')).toBeVisible();
    await page.locator('a[href*="junior-corresponding-angles-equal"]').first().click();
    await expect(page).toHaveURL(/#\/topic\/junior-corresponding-angles-equal$/);
    await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
    await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
    await expect(page.getByRole('link', { name: /OpenStax.*10\.2.*Angles/i })).toBeVisible();
    const stage = page.getByTestId('junior-corresponding-angles-equal-stage');
    await expect(stage.locator('svg[role="img"]')).toHaveAttribute('aria-label', /ℓ₁、ℓ₂.*∠BPR 与 ∠DQP 相等.*60°/);
    await expect(stage).toContainText('m(∠BPR) = m(∠DQP)');
  });

  test('angle control updates both equal angles and the exercise can be answered', async ({ page }) => {
    await page.goto(topicPath);
    await page.getByRole('slider', { name: '同位角 θ' }).press('End');
    const stage = page.getByTestId('junior-corresponding-angles-equal-stage');
    await expect(stage).toContainText('m(∠BPR) = m(∠DQP)');
    await expect(stage).toContainText('θ = 150°');
    await expect(stage.getByTestId('junior-corresponding-angles-equal-readout')).toContainText('m(∠BPR)150°');
    await expect(stage.getByTestId('junior-corresponding-angles-equal-readout')).toContainText('m(∠DQP)150°');

    const question = page.locator('.practice-question').first();
    await question.getByRole('textbox', { name: '练习答案' }).fill('125');
    await question.getByRole('button', { name: '检查答案' }).click();
    await expect(question.locator('.practice-feedback')).toContainText('答对了');
  });

  test('320px viewport, keyboard stage scrolling, explanation progress and deep-link refresh work', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.goto(topicPath);
    const stage = page.getByTestId('junior-corresponding-angles-equal-stage');
    await stage.focus();
    await expect(stage).toBeFocused();
    expect(await stage.evaluate((element) => element.scrollWidth)).toBeGreaterThan(await stage.evaluate((element) => element.clientWidth));
    await stage.press('ArrowRight');
    expect(await stage.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);

    await page.getByRole('slider', { name: '同位角 θ' }).press('End');
    const progress = page.getByRole('slider', { name: '动画进度' });
    await progress.press('End');
    await expect(page.getByTestId('junior-corresponding-angles-equal-step')).toContainText('第 4 步');
    await expect(page.getByTestId('junior-corresponding-angles-equal-step')).toContainText('当前 θ=150°');
    await progress.press('Home');
    await expect(page.getByTestId('junior-corresponding-angles-equal-step')).toContainText('第 1 步');
    await page.reload();
    await expect(page).toHaveURL(/#\/topic\/junior-corresponding-angles-equal$/);
    await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  });
});
