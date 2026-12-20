import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const topicPath = '/#/topic/junior-number-line-subtraction';
const title = '数轴上的有理数减法';

test.describe('junior number-line subtraction', () => {
  test('首页入口、默认差、草稿状态和公开来源正确', async ({ page }) => {
    await page.goto('/');
    await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
    await page.locator('a[href*="junior-number-line-subtraction"]').first().click();
    await expect(page).toHaveURL(/#\/topic\/junior-number-line-subtraction$/);
    await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
    await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
    const image = page.getByTestId('junior-number-line-subtraction-stage').getByRole('img');
    await expect(image).toHaveAttribute('aria-label', /a=-2.*b=\+3.*a−b=-5/);
    await expect(page.getByRole('link', { name: /OpenStax/i })).toBeVisible();
    await expect(page.getByRole('link', { name: /CK-12/i })).toBeVisible();
  });

  test('减数的正负号决定反向位移，进度、零减数和演示边界生效', async ({ page }) => {
    await page.goto(topicPath);
    const stage = page.getByTestId('junior-number-line-subtraction-stage');
    const image = stage.getByRole('img');
    const progress = page.getByRole('slider', { name: '动画进度' });
    await progress.fill('0');
    await expect(image).toHaveAttribute('aria-label', /当前点 -2/);
    await progress.fill('0.5');
    await expect(image).toHaveAttribute('aria-label', /当前点 -3\.5/);
    await page.locator('#parameter-b').fill('-3');
    await expect(image).toHaveAttribute('aria-label', /b=-3.*相反数 3.*a−b=1.*当前点 -0\.5.*方向向右/);
    await progress.fill('1');
    await expect(image).toHaveAttribute('aria-label', /当前点 1/);
    await page.locator('#parameter-b').fill('0');
    await expect(image).toHaveAttribute('aria-label', /a−b=-2.*方向不移动/);
    await page.locator('#parameter-a').fill('-10');
    await page.locator('#parameter-b').fill('-10');
    await expect(image).toHaveAttribute('aria-label', /a−b=0/);
    expect(await stage.getByTestId('number-line-tick').count()).toBeLessThanOrEqual(30);
  });

  test('320px 窄屏无横向溢出，减负数练习可提交且深链刷新正常', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 844 });
    await page.goto(topicPath);
    await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    const question = page.locator('.practice-question').first();
    await question.getByRole('textbox', { name: '练习答案' }).fill('-2.5');
    await question.getByRole('button', { name: '检查答案' }).click();
    await expect(question.locator('.practice-feedback')).toContainText('答对了');
    await page.reload();
    await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
    await expect(page.locator('#parameter-a')).toHaveValue('-2');
    await expect(page.locator('#parameter-b')).toHaveValue('3');
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
  });
});
