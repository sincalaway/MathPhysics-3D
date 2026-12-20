import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const topicPath = '/#/topic/junior-perpendicular-chord-bisector';
const title = '垂径定理：圆心垂线平分弦';

test.describe('junior perpendicular chord bisector', () => {
  test('homepage entry, source, draft state, and default theorem are visible', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
    await expect(page.getByText('当前已有 23 个范围明确的专题')).toBeVisible();
    await page.locator('a[href*="junior-perpendicular-chord-bisector"]').first().click();
    await expect(page).toHaveURL(/#\/topic\/junior-perpendicular-chord-bisector$/);
    await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
    await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
    await expect(page.getByRole('link', { name: /LibreTexts.*Circles/i })).toBeVisible();
    const stage = page.getByTestId('junior-perpendicular-chord-bisector-stage');
    await expect(stage).toContainText('AM = MB = h = 4 cm');
    await expect(stage).toContainText('AB = 2h = 8 cm');
    await expect(stage.locator('svg[role="img"]')).toHaveAttribute('aria-label', /d=OM=3 cm.*AM=MB=4 cm.*AB=8 cm/);
  });

  test('radius and distance ratio update chord lengths; exercise is answerable', async ({ page }) => {
    await page.goto(topicPath);
    await page.getByRole('slider', { name: '弦心距与半径之比 ρ=d/r' }).press('End');
    const stage = page.getByTestId('junior-perpendicular-chord-bisector-stage');
    await expect(stage).toContainText('OM = d = 4 cm');
    await expect(stage).toContainText('AM = MB = h = 3 cm');
    await expect(stage).toContainText('AB = 2h = 6 cm');
    const question = page.locator('.practice-question').first();
    await question.getByRole('textbox', { name: '练习答案' }).fill('6');
    await question.getByRole('button', { name: '检查答案' }).click();
    await expect(question.locator('.practice-feedback')).toContainText('答对了');
  });

  test('320px narrow viewport, keyboard horizontal scroll, and deep-link refresh work', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.goto(topicPath);
    const stage = page.getByTestId('junior-perpendicular-chord-bisector-stage');
    await stage.focus();
    await expect(stage).toHaveAttribute('tabindex', '0');
    expect(await stage.evaluate((element) => element.scrollWidth)).toBeGreaterThan(await stage.evaluate((element) => element.clientWidth));
    await page.keyboard.press('ArrowRight');
    expect(await stage.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    await page.reload();
    await expect(page).toHaveURL(/#\/topic\/junior-perpendicular-chord-bisector$/);
    await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  });
});
