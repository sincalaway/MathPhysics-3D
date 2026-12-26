import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const topicPath = '/#/topic/junior-circle-tangent-radius-perpendicular';
const title = '圆的切线性质：切线垂直于切点半径';

test.describe('junior circle tangent radius perpendicular', () => {
  test('homepage entry, source, draft status and default theorem are visible', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
    await expect(page.getByText('当前已有 25 个范围明确的专题')).toBeVisible();
    await page.locator('a[href*="junior-circle-tangent-radius-perpendicular"]').first().click();
    await expect(page).toHaveURL(/#\/topic\/junior-circle-tangent-radius-perpendicular$/);
    await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
    await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
    await expect(page.getByRole('link', { name: /LibreTexts.*Tangent Lines/i })).toBeVisible();
    const stage = page.getByTestId('junior-circle-tangent-radius-perpendicular-stage');
    await expect(stage).toContainText('OT = r = 5 cm');
    await expect(stage).toContainText('OT ⟂ ℓ');
    await expect(stage.locator('svg[role="img"]')).toHaveAttribute('aria-label', /r=5 cm.*θ=60°.*OT 与切线 ℓ 垂直/);
  });

  test('radius and tangent point parameters update geometry; exercise is answerable', async ({ page }) => {
    await page.goto(topicPath);
    await page.getByRole('slider', { name: '圆半径 r' }).press('Home');
    await page.getByRole('slider', { name: '切点位置 θ' }).press('End');
    const stage = page.getByTestId('junior-circle-tangent-radius-perpendicular-stage');
    await expect(stage).toContainText('OT = r = 3 cm');
    await expect(stage).toContainText('切点位置 θ = 150°');
    await expect(stage).toContainText('OT ⟂ ℓ，∠(OT,ℓ) = 90°');
    await expect(stage.locator('svg[role="img"]')).toHaveAttribute('aria-label', /OT·uℓ=0 cm/);
    const question = page.locator('.practice-question').first();
    await question.getByRole('textbox', { name: '练习答案' }).fill('90');
    await question.getByRole('button', { name: '检查答案' }).click();
    await expect(question.locator('.practice-feedback')).toContainText('答对了');
  });

  test('320px viewport, keyboard stage scrolling, step progress and deep-link refresh work', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.goto(topicPath);
    const stage = page.getByTestId('junior-circle-tangent-radius-perpendicular-stage');
    await stage.focus();
    await expect(stage).toHaveAttribute('tabindex', '0');
    expect(await stage.evaluate((element) => element.scrollWidth)).toBeGreaterThan(await stage.evaluate((element) => element.clientWidth));
    await page.keyboard.press('ArrowRight');
    expect(await stage.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    const progress = page.getByRole('slider', { name: '讲解进度' });
    await progress.press('End');
    await expect(progress).toHaveAttribute('aria-valuetext', /第 3 步，共 3 步/);
    await progress.press('Home');
    await expect(progress).toHaveAttribute('aria-valuetext', /第 1 步，共 3 步/);
    await page.reload();
    await expect(page).toHaveURL(/#\/topic\/junior-circle-tangent-radius-perpendicular$/);
    await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  });
});
