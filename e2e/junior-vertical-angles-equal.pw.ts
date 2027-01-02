import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const topicPath = '/#/topic/junior-vertical-angles-equal';
const title = '对顶角相等：两条相交直线的角关系';

test.describe('junior vertical angles equal', () => {
  test('homepage entry, sources, draft status and default theorem are visible', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
    await expect(page.getByText('当前已有 28 个范围明确的专题')).toBeVisible();
    await page.locator('a[href*="junior-vertical-angles-equal"]').first().click();
    await expect(page).toHaveURL(/#\/topic\/junior-vertical-angles-equal$/);
    await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
    await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
    await expect(page.getByRole('link', { name: /OpenStax.*10\.2.*Angles/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /Khan Academy.*Vertical angles are equal proof/i })).toBeVisible();

    const stage = page.getByTestId('junior-vertical-angles-equal-stage');
    await expect(stage.locator('svg[role="img"]')).toHaveAttribute('aria-label', /∠BOC=∠DOA=60°.*∠AOB=∠COD=120°/);
    await expect(stage).toContainText('∠AOB 与 ∠COD 是一组对顶角');
  });

  test('angle parameter updates both opposite pairs and the exercise can be answered', async ({ page }) => {
    await page.goto(topicPath);
    await page.getByRole('slider', { name: '对顶角 θ=m(∠BOC)' }).press('End');
    const stage = page.getByTestId('junior-vertical-angles-equal-stage');
    await expect(stage).toContainText('∠BOC = ∠DOA = θ = 150°');
    await expect(stage).toContainText('∠AOB = ∠COD = 180°−θ = 30°');

    const question = page.locator('.practice-question').first();
    await question.getByRole('textbox', { name: '练习答案' }).fill('128');
    await question.getByRole('button', { name: '检查答案' }).click();
    await expect(question.locator('.practice-feedback')).toContainText('答对了');
  });

  test('320px viewport, keyboard stage scrolling, proof progress and deep-link refresh work', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.goto(topicPath);
    const stage = page.getByTestId('junior-vertical-angles-equal-stage');
    await stage.focus();
    await expect(stage).toBeFocused();
    await expect(stage).toHaveAttribute('tabindex', '0');
    expect(await stage.evaluate((element) => element.scrollWidth)).toBeGreaterThan(await stage.evaluate((element) => element.clientWidth));
    await stage.press('ArrowRight');
    expect(await stage.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);

    const progress = page.getByRole('slider', { name: '动画进度' });
    await progress.press('End');
    await expect(page.getByTestId('junior-vertical-angles-equal-step')).toContainText('第 5 步');
    await expect(stage).toContainText('m(∠BOC)=m(∠DOA)');
    await progress.press('Home');
    await expect(page.getByTestId('junior-vertical-angles-equal-step')).toContainText('第 1 步');
    await page.reload();
    await expect(page).toHaveURL(/#\/topic\/junior-vertical-angles-equal$/);
    await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  });
});
