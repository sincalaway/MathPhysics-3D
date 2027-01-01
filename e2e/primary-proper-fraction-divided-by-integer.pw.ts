import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT, PRIMARY_MATH_TOPIC_COUNT } from './test-baselines';

const topicPath = '/#/topic/primary-proper-fraction-divided-by-integer';
const title = '正真分数除以正整数：平均分成 n 份';

test('首页可进入真分数平均分享专题并显示更新后的目录数量', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '小学数学首批' }).locator('strong')).toHaveText(String(PRIMARY_MATH_TOPIC_COUNT));
  await page.getByRole('link', { name: title }).first().click();
  await expect(page).toHaveURL(/#\/topic\/primary-proper-fraction-divided-by-integer$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
});

test('默认 2/3 ÷ 4 先细分为十二分之一，再显示每份 2/12', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicPath);
  const progress = page.getByRole('slider', { name: '动画进度' });
  await progress.fill('0.5');
  await expect(page.getByTestId('proper-fraction-divided-by-integer-stage')).toContainText('第 2 步');
  await expect(page.getByTestId('proper-fraction-divided-by-integer-subdivision-piece')).toHaveCount(12);
  await expect(page.getByTestId('proper-fraction-divided-by-integer-subdivision-count')).toContainText('共含 8 个 12 分之一');
  await progress.press('End');
  await expect(page.getByTestId('proper-fraction-divided-by-integer-share-row')).toHaveCount(4);
  await expect(page.getByTestId('proper-fraction-divided-by-integer-share-piece')).toHaveCount(8);
  await expect(page.getByTestId('proper-fraction-divided-by-integer-formula')).toHaveText('2/3 ÷ 4 = 2/12');
});

test('输入控件最小值与最大值都维持正真分数并计算未约分结果', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicPath);
  const numerator = page.getByRole('slider', { name: '分子 a', exact: true });
  const denominator = page.getByRole('slider', { name: '分母 b', exact: true });
  const divisor = page.getByRole('slider', { name: '分享份数 n', exact: true });
  await denominator.fill('2');
  await numerator.fill('1');
  await divisor.fill('2');
  await page.getByRole('slider', { name: '动画进度' }).press('End');
  await expect(page.getByTestId('proper-fraction-divided-by-integer-result')).toContainText('1/4');

  await denominator.fill('8');
  await numerator.fill('7');
  await divisor.fill('6');
  await expect(page.getByTestId('proper-fraction-divided-by-integer-result')).toContainText('7/48');
  await expect(page.getByTestId('proper-fraction-divided-by-integer-share-row')).toHaveCount(6);
});

test('练习可提交答案、320px 窄屏不横溢且动画可用方向键横移', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
  const stage = page.getByTestId('proper-fraction-divided-by-integer-scroll');
  await stage.focus();
  await stage.press('ArrowRight');
  expect(await stage.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
  const answer = page.getByRole('textbox', { name: '练习答案' }).first();
  await answer.fill('2/12');
  await page.getByRole('button', { name: '检查答案' }).first().click();
  await expect(page.getByText('答对了')).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
  await page.reload();
  await expect(page).toHaveURL(new RegExp(`${topicPath}$`));
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
});
