import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const topicPath = '/#/topic/junior-common-factor';
const title = '提取公因式（两个正系数单项式）';

test.describe('junior common factor', () => {
  test('首页入口、默认表达式、来源和草稿状态正确', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
    await page.locator('a[href*="junior-common-factor"]').first().click();
    await expect(page).toHaveURL(/#\/topic\/junior-common-factor$/);
    await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
    await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
    await expect(page.getByRole('link', { name: /OpenStax.*7\.1/i })).toBeVisible();
    await expect(page.getByTestId('junior-common-factor-stage').getByRole('img')).toHaveAttribute('aria-label', /6x \+ 9x².*公因式是 3x.*3x\(2 \+ 3x\)/);
  });

  test('正整数控件驱动最大公约数、公因式和三阶段动画', async ({ page }) => {
    await page.goto(topicPath);
    const stage = page.getByTestId('junior-common-factor-stage');
    await expect(stage.getByTestId('common-factor-input')).toContainText('6x + 9x²');
    await page.locator('#parameter-a').fill('8');
    await page.locator('#parameter-b').fill('12');
    await expect(stage.getByTestId('junior-common-factor-readout')).toContainText('4x(2 + 3x)');
    await expect(stage.getByTestId('junior-common-factor-readout')).toContainText('8x + 12x²');
    const progress = page.getByRole('slider', { name: '动画进度' });
    await progress.fill('0');
    await expect(stage.getByTestId('junior-common-factor-progress')).toContainText('第 1 步');
    await progress.fill('0.5');
    await expect(stage.getByTestId('junior-common-factor-status')).toContainText('提出公因式');
    await progress.fill('1');
    await expect(stage.getByTestId('junior-common-factor-status')).toContainText('乘回');
  });

  test('320px 窄屏无横向溢出，练习可提交且刷新恢复 6、9', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.goto(topicPath);
    await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    const question = page.locator('.practice-question').first();
    await question.getByRole('textbox', { name: '练习答案' }).fill('4x(2+3x)');
    await question.getByRole('button', { name: '检查答案' }).click();
    await expect(question.locator('.practice-feedback')).toContainText('答对了');
    await page.reload();
    await expect(page.locator('#parameter-a')).toHaveValue('6');
    await expect(page.locator('#parameter-b')).toHaveValue('9');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  });
});
