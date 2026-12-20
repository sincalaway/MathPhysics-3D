import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const topicPath = '/#/topic/junior-rational-multiplication-sign';
const title = '有理数乘法的符号法则';

test.describe('junior rational multiplication sign rule', () => {
  test('首页入口、默认同号正积、草稿状态和公开来源正确', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
    await page.locator('a[href*="junior-rational-multiplication-sign"]').first().click();
    await expect(page).toHaveURL(/#\/topic\/junior-rational-multiplication-sign$/);
    await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
    await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
    const image = page.getByTestId('junior-rational-multiplication-stage').getByRole('img');
    await expect(image).toHaveAttribute('aria-label', /a=-2.*b=-3.*同号 → 积为正.*a×b=6/);
    await expect(page.getByRole('link', { name: /OpenStax/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /CK-12/i })).toBeVisible();
  });

  test('正负因数、半整数、零因数与面积展开联动', async ({ page }) => {
    await page.goto(topicPath);
    const stage = page.getByTestId('junior-rational-multiplication-stage');
    const image = stage.getByRole('img');
    const progress = page.getByRole('slider', { name: '动画进度' });
    const readout = page.getByTestId('junior-rational-multiplication-readout');
    await progress.fill('0.5');
    await expect(readout).toContainText('3 / 6');
    await expect(image).toHaveAttribute('aria-label', /进度 50% 只控制面积展开/);
    await page.locator('#parameter-a').fill('2');
    await expect(image).toHaveAttribute('aria-label', /异号 → 积为负.*a×b=-6/);
    await page.locator('#parameter-a').fill('1.5');
    await expect(image).toHaveAttribute('aria-label', /a×b=-4.5/);
    await page.locator('#parameter-b').fill('0');
    await expect(image).toHaveAttribute('aria-label', /含零因数 → 积为零.*a×b=0/);
    await expect(stage.getByTestId('revealed-product-area')).toHaveCount(0);
  });

  test('320px 窄屏无横向溢出，分数乘法练习可提交且深链刷新恢复默认值', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.goto(topicPath);
    await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    const question = page.locator('.practice-question').first();
    await question.getByRole('textbox', { name: '练习答案' }).fill('-3');
    await question.getByRole('button', { name: '检查答案' }).click();
    await expect(question.locator('.practice-feedback')).toContainText('答对了');
    await page.reload();
    await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
    await expect(page.locator('#parameter-a')).toHaveValue('-2');
    await expect(page.locator('#parameter-b')).toHaveValue('-3');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  });
});
