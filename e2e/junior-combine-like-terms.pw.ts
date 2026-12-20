import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const topicPath = '/#/topic/junior-combine-like-terms';
const title = '合并同类项';

test.describe('junior combine like terms', () => {
  test('首页入口、默认表达式、化简结果、草稿状态与公开来源正确', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
    await page.locator('a[href*="junior-combine-like-terms"]').first().click();
    await expect(page).toHaveURL(/#\/topic\/junior-combine-like-terms$/);
    await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
    await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
    const image = page.getByTestId('junior-combine-like-terms-stage').getByRole('img');
    await expect(image).toHaveAttribute('aria-label', /−2x² \+ 3x² \+ 3x \+ 2x − 1 \+ 5.*化简结果 x² \+ 5x \+ 4/);
    await expect(page.getByRole('link', { name: /OpenStax/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /Khan Academy/i })).toBeVisible();
  });

  test('系数滑块分开更新 x²、x 与常数组，讲解进度只切换步骤', async ({ page }) => {
    await page.goto(topicPath);
    const stage = page.getByTestId('junior-combine-like-terms-stage');
    const progress = page.getByRole('slider', { name: '动画进度' });
    await progress.fill('0.5');
    await expect(page.getByTestId('junior-combine-like-terms-status')).toContainText('把每组同类项的系数相加');
    await page.locator('#parameter-a').fill('-3');
    await expect(stage.getByTestId('combined-term-quadratic')).toContainText('待整理');
    await progress.fill('1');
    await expect(stage.getByTestId('combined-term-quadratic')).toContainText('0（该类项抵消）');
    await page.locator('#parameter-b').fill('-4.5');
    await expect(stage.getByTestId('junior-combine-like-terms-readout')).toContainText('−4.5 + 2 = −2.5 → −2.5x');
    await page.locator('#parameter-c').fill('-5');
    await expect(stage.getByTestId('combined-term-constant')).toContainText('0（该类项抵消）');
    await expect(stage.getByTestId('combined-expression')).toContainText('−2.5x');
  });

  test('320px 窄屏无横向溢出，合并练习可提交且深链刷新恢复默认系数', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.goto(topicPath);
    await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    const question = page.locator('.practice-question').first();
    await question.getByRole('textbox', { name: '练习答案' }).fill('5');
    await question.getByRole('button', { name: '检查答案' }).click();
    await expect(question.locator('.practice-feedback')).toContainText('答对了');
    await page.reload();
    await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
    await expect(page.locator('#parameter-a')).toHaveValue('-2');
    await expect(page.locator('#parameter-b')).toHaveValue('3');
    await expect(page.locator('#parameter-c')).toHaveValue('-1');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  });
});
