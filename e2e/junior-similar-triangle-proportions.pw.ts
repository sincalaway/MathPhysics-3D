import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const topicPath = '/#/topic/junior-similar-triangle-proportions';
const title = '相似三角形对应边比例求未知边';

test.describe('junior similar triangle proportions', () => {
  test('首页入口、草稿来源与默认对应边比例正确', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
    await expect(page.getByText('当前已有 19 个范围明确的专题')).toBeVisible();
    await page.locator('a[href*="junior-similar-triangle-proportions"]').first().click();
    await expect(page).toHaveURL(/#\/topic\/junior-similar-triangle-proportions$/);
    await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
    await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
    await expect(page.getByRole('link', { name: /OpenStax Contemporary Mathematics §10\.3/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /OpenStax Elementary Algebra 2e §8\.7/i })).toBeVisible();
    const stage = page.getByTestId('junior-similar-triangle-proportions-stage');
    await expect(stage).toContainText('AB=4 cm');
    await expect(stage).toContainText('DE=6 cm');
    await expect(stage).toContainText('EF=x=4.5 cm');
    await expect(stage).toContainText('DF=7.5 cm');
    await expect(stage).toContainText('4/6 = 3/x');
    await expect(page.getByRole('heading', { name: '相似三角形对应边比例讲解' })).toBeVisible();
  });

  test('相似比选择同步更新对应边、求解步骤与练习反馈', async ({ page }) => {
    await page.goto(topicPath);
    const ratioGroup = page.getByRole('group', { name: '相似比 λ（小三角形到大三角形）' });
    await ratioGroup.getByRole('button', { name: '2', exact: true }).click();
    const stage = page.getByTestId('junior-similar-triangle-proportions-stage');
    await expect(stage).toContainText('DE=8 cm');
    await expect(stage).toContainText('EF=x=6 cm');
    await expect(stage).toContainText('DF=10 cm');
    await expect(stage).toContainText('4/8 = 3/x');
    const progress = page.getByRole('slider', { name: '讲解进度' });
    await progress.focus();
    await progress.press('End');
    await expect(progress).toHaveAttribute('aria-valuetext', /第 3 步，共 3 步.*不表示真实时间/);
    await expect(stage).toContainText('4x = 24');
    const question = page.locator('.practice-question').first();
    await question.getByRole('textbox', { name: '练习答案' }).fill('6');
    await question.getByRole('button', { name: '检查答案' }).click();
    await expect(question.locator('.practice-feedback')).toContainText('答对了');
  });

  test('320px 窄屏、键盘横向滚动和深链刷新稳定', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.goto(topicPath);
    const stage = page.getByTestId('junior-similar-triangle-proportions-stage');
    await stage.focus();
    await expect(stage).toHaveAttribute('tabindex', '0');
    expect(await stage.evaluate((element) => element.scrollWidth)).toBeGreaterThan(await stage.evaluate((element) => element.clientWidth));
    await page.keyboard.press('ArrowRight');
    expect(await stage.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    await page.reload();
    await expect(page).toHaveURL(/#\/topic\/junior-similar-triangle-proportions$/);
    await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  });
});
