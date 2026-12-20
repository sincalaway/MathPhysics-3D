import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const topicPath = '/#/topic/junior-congruent-triangle-correspondence';
const title = '全等三角形的对应元素识别';

test.describe('junior congruent triangle correspondence', () => {
  test('首页入口、草稿来源和顶点顺序对应正确', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
    await page.locator('a[href*="junior-congruent-triangle-correspondence"]').first().click();
    await expect(page).toHaveURL(/#\/topic\/junior-congruent-triangle-correspondence$/);
    await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
    await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
    await expect(page.getByRole('link', { name: /CK-12.*Triangle Congruence/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /CK-12.*Congruent Figures/i })).toBeVisible();
    const stage = page.getByTestId('junior-congruent-triangle-correspondence-stage');
    await expect(stage).toContainText('A↔D、B↔E、C↔F');
    await expect(stage).toContainText('AB↔DE、BC↔EF、AC↔DF');
    await expect(stage).toContainText('∠A↔∠D、∠B↔∠E、∠C↔∠F');
  });

  test('讲解进度显示叠合与相等性质，练习按对应边作答', async ({ page }) => {
    await page.goto(topicPath);
    const progress = page.getByRole('slider', { name: '动画进度' });
    await progress.focus();
    await progress.press('End');
    const stage = page.getByTestId('junior-congruent-triangle-correspondence-stage');
    await expect(stage.getByTestId('junior-congruent-triangle-correspondence-overlay')).toBeVisible();
    await expect(stage).toContainText('对应边长相等，对应角度相等');
    const question = page.locator('.practice-question').first();
    await question.getByRole('textbox', { name: '练习答案' }).fill('DF');
    await question.getByRole('button', { name: '检查答案' }).click();
    await expect(question.locator('.practice-feedback')).toContainText('答对了');
  });

  test('320px 窄屏、键盘横向滚动和深链刷新稳定', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.goto(topicPath);
    const stage = page.getByTestId('junior-congruent-triangle-correspondence-stage');
    await stage.focus();
    await expect(stage).toHaveAttribute('tabindex', '0');
    expect(await stage.evaluate((element) => element.scrollWidth)).toBeGreaterThan(await stage.evaluate((element) => element.clientWidth));
    await page.keyboard.press('ArrowRight');
    expect(await stage.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    await page.reload();
    await expect(page).toHaveURL(/#\/topic\/junior-congruent-triangle-correspondence$/);
    await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  });
});
