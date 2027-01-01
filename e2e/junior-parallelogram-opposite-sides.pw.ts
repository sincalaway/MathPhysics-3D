import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const topicPath = '/#/topic/junior-parallelogram-opposite-sides';
const title = '平行四边形的对边相等：对角线与 ASA 全等证明';

test.describe('junior parallelogram opposite sides', () => {
  test('homepage entry, source, draft status and default theorem are visible', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
    await expect(page.getByText('当前已有 27 个范围明确的专题')).toBeVisible();
    await page.locator('a[href*="junior-parallelogram-opposite-sides"]').first().click();
    await expect(page).toHaveURL(/#\/topic\/junior-parallelogram-opposite-sides$/);
    await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
    await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
    await expect(page.getByRole('link', { name: /LibreTexts.*Parallelograms/i })).toBeVisible();
    const stage = page.getByTestId('junior-parallelogram-opposite-sides-stage');
    await expect(stage.locator('svg[role="img"]')).toHaveAttribute('aria-label', /AB 平行 CD.*AB=CD=5.*AD=BC/);
    await expect(stage).toContainText('AB=CD=5');
    await expect(stage).toContainText('平行四边形的定义');
  });

  test('parameters update both equal opposite-side pairs and the exercise is answerable', async ({ page }) => {
    await page.goto(topicPath);
    await page.getByRole('slider', { name: '底边 AB 长度' }).press('End');
    await page.getByRole('slider', { name: '垂直高度' }).press('Home');
    const shear = page.getByRole('slider', { name: '顶边水平切变' });
    await shear.press('Home');
    for (let index = 0; index < 4; index += 1) await shear.press('ArrowRight');
    const stage = page.getByTestId('junior-parallelogram-opposite-sides-stage');
    await expect(stage).toContainText('AB=CD=6');
    await expect(stage).toContainText('AD=BC=2');
    const question = page.locator('.practice-question').first();
    await question.getByRole('textbox', { name: '练习答案' }).fill('8');
    await question.getByRole('button', { name: '检查答案' }).click();
    await expect(question.locator('.practice-feedback')).toContainText('答对了');
  });

  test('320px viewport, keyboard stage scrolling, ASA proof progress and deep-link refresh work', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.goto(topicPath);
    const stage = page.getByTestId('junior-parallelogram-opposite-sides-stage');
    await stage.focus();
    await expect(stage).toHaveAttribute('tabindex', '0');
    expect(await stage.evaluate((element) => element.scrollWidth)).toBeGreaterThan(await stage.evaluate((element) => element.clientWidth));
    await page.keyboard.press('ArrowRight');
    expect(await stage.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    const progress = page.getByRole('slider', { name: '动画进度' });
    await progress.press('End');
    await expect(page.getByTestId('junior-parallelogram-opposite-sides-step')).toContainText('第 3 步');
    await expect(stage).toContainText('△ABD ≅ △CDB（ASA）');
    await expect(stage).toContainText('AB = CD');
    await progress.press('Home');
    await expect(page.getByTestId('junior-parallelogram-opposite-sides-step')).toContainText('第 1 步');
    await page.reload();
    await expect(page).toHaveURL(/#\/topic\/junior-parallelogram-opposite-sides$/);
    await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  });
});
