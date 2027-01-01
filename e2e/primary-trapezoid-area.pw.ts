import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT, PRIMARY_MATH_TOPIC_COUNT } from './test-baselines';

const topicPath = '/#/topic/primary-trapezoid-area';
const title = '梯形面积：两底之和乘高的一半';

test('首页可进入梯形面积草稿并显示更新后的主题总数', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '小学数学首批' }).locator('strong')).toHaveText(String(PRIMARY_MATH_TOPIC_COUNT));
  await page.getByRole('link', { name: title }).first().click();
  await expect(page).toHaveURL(/#\/topic\/primary-trapezoid-area$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
});

test('显示两条平行底边和垂直高，并按对角线分解得出面积', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByRole('img', { name: /短底边 a=4 厘米.*长底边 b=8 厘米.*垂直高 h=3 厘米/ })).toBeVisible();
  await expect(page.getByTestId('trapezoid-area-stage')).toContainText('第 1 步');

  const progress = page.getByRole('slider', { name: '讲解进度' });
  await progress.press('End');
  await expect(page.getByTestId('trapezoid-area-stage')).toContainText('第 3 步');
  await expect(page.getByTestId('trapezoid-area-diagonal')).toBeVisible();
  await expect(page.getByTestId('trapezoid-area-formula')).toContainText('S = ½(a+b)h = ½(4+8)×3 = 18 cm²');

  await page.getByRole('slider', { name: '短底边 a' }).press('Home');
  await expect(page.getByTestId('trapezoid-area-formula')).toContainText('S = ½(a+b)h = ½(3+8)×3 = 16.5 cm²');
  await expect(page.getByRole('img', { name: /面积分别为 4.5 和 12 平方厘米/ })).toBeVisible();
});

test('320px窄屏可键盘查看动画并完成半平方厘米面积练习', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);

  const diagram = page.getByTestId('trapezoid-area-scroll');
  await diagram.focus();
  await diagram.press('ArrowRight');
  await expect.poll(() => diagram.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);

  const answer = page.getByRole('textbox', { name: '练习答案' }).first();
  await answer.fill('16.5');
  await page.getByRole('button', { name: '检查答案' }).first().click();
  await expect(page.getByText('答对了')).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
});
