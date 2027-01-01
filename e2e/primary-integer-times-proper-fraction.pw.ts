import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT, PRIMARY_MATH_TOPIC_COUNT } from './test-baselines';

const topicPath = '/#/topic/primary-integer-times-proper-fraction';
const title = '整数乘正真分数：把同一分数重复 n 组';

test('首页可进入整数乘正真分数专题并显示更新后的目录数量', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '小学数学首批' }).locator('strong')).toHaveText(String(PRIMARY_MATH_TOPIC_COUNT));
  await page.getByRole('link', { name: title }).first().click();
  await expect(page).toHaveURL(/#\/topic\/primary-integer-times-proper-fraction$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
});

test('重复四组 2/5，数出 8 个五分之一并重组为 8/5=1 3/5', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicPath);
  const progress = page.getByRole('slider', { name: '动画进度' });
  await progress.fill('0.5');
  await expect(page.getByTestId('integer-times-proper-fraction-stage')).toContainText('第 2 步');
  await expect(page.getByTestId('integer-times-proper-fraction-repeated-group')).toHaveCount(4);
  await expect(page.getByTestId('integer-times-proper-fraction-count')).toContainText('4 组 × 每组 2 份 = 8 个 5 分之一');
  await progress.press('End');
  await expect(page.getByTestId('integer-times-proper-fraction-formula')).toHaveText('4×2/5 = 2/5 + 2/5 + 2/5 + 2/5 = 8/5 = 1 3/5');
  await expect(page.getByTestId('integer-times-proper-fraction-result')).toContainText('未约分结果：8/5');
});

test('最小和最大控制值均保持整数乘正真分数范围', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicPath);
  await page.getByRole('slider', { name: '整数倍数 n', exact: true }).fill('1');
  await page.getByRole('slider', { name: '分子 a', exact: true }).fill('1');
  await page.getByRole('slider', { name: '分母 b', exact: true }).fill('2');
  await page.getByRole('slider', { name: '动画进度' }).press('End');
  await expect(page.getByTestId('integer-times-proper-fraction-result')).toContainText('未约分结果：1/2');
  await page.getByRole('slider', { name: '整数倍数 n', exact: true }).fill('6');
  await page.getByRole('slider', { name: '分子 a', exact: true }).fill('11');
  await page.getByRole('slider', { name: '分母 b', exact: true }).fill('12');
  await expect(page.getByTestId('integer-times-proper-fraction-result')).toContainText('未约分结果：66/12');
  await expect(page.getByTestId('integer-times-proper-fraction-result')).toContainText('5 6/12');
});

test('练习可提交答案，窄屏主体不横溢且动画支持方向键横移', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
  const stage = page.getByTestId('integer-times-proper-fraction-scroll');
  await stage.focus();
  await stage.press('ArrowRight');
  expect(await stage.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
  const answer = page.getByRole('textbox', { name: '练习答案' }).first();
  await answer.fill('8/5=1 3/5');
  await page.getByRole('button', { name: '检查答案' }).first().click();
  await expect(page.getByText('答对了')).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
  await page.reload();
  await expect(page).toHaveURL(new RegExp(`${topicPath}$`));
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
});
