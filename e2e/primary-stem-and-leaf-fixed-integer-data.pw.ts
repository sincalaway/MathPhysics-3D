import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT, PRIMARY_MATH_TOPIC_COUNT } from './test-baselines';

const topicPath = '/#/topic/primary-stem-and-leaf-fixed-integer-data';
const title = '茎叶图：按位分组并读取固定整数记录';
const browserErrors = new WeakMap<object, { consoleError: string | null; pageError: string | null }>();

test.beforeEach(async ({ page }, testInfo) => {
  const errors = { consoleError: null as string | null, pageError: null as string | null };
  browserErrors.set(testInfo, errors);
  page.on('console', (message) => {
    if (message.type() === 'error' && !errors.consoleError) errors.consoleError = message.text();
  });
  page.on('pageerror', (error) => {
    if (!errors.pageError) errors.pageError = error.message;
  });
});

test.afterEach(async ({}, testInfo) => {
  const errors = browserErrors.get(testInfo);
  expect(errors).toBeDefined();
  expect(errors?.consoleError).toBeNull();
  expect(errors?.pageError).toBeNull();
});

test('首页计数更新，并可进入固定整数茎叶图专题', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');

  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '小学数学首批' }).locator('strong')).toHaveText(String(PRIMARY_MATH_TOPIC_COUNT));
  const topicLink = page.getByRole('link', { name: title }).first();
  await expect(topicLink).toBeVisible();
  await topicLink.click();
  await expect(page).toHaveURL(/#\/topic\/primary-stem-and-leaf-fixed-integer-data$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
});

test('固定20条记录按茎分组、排序并用键还原两位整数', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicPath);

  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(page.getByRole('math').first()).toBeVisible();
  await expect(page.getByRole('complementary').getByText(/同一茎的叶也按升序排列，并保留每条重复记录/)).toBeVisible();
  const progress = page.getByRole('slider', { name: '动画进度' });
  await progress.press('End');
  await expect(page.getByTestId('primary-stem-and-leaf-step')).toContainText('第 4 步');
  await expect(page.getByTestId('primary-stem-and-leaf-record')).toHaveCount(20);
  await expect(page.getByTestId('primary-stem-and-leaf-row')).toHaveCount(4);
  await expect(page.getByTestId('primary-stem-and-leaf-row').nth(0)).toHaveAttribute('data-leaves', '2,3,5,8,8');
  await expect(page.getByTestId('primary-stem-and-leaf-row').nth(1)).toHaveAttribute('data-leaves', '1,2,3,4,5,7,9');
  await expect(page.getByTestId('primary-stem-and-leaf-key')).toContainText('2 | 3 = 23');
  await expect(page.getByTestId('primary-stem-and-leaf-progress')).toContainText('重复记录保留');

  const answers = page.getByRole('textbox', { name: '练习答案' });
  await expect(answers).toHaveCount(3);
  for (const [index, answer] of ['23', '7', '2'].entries()) {
    await answers.nth(index).fill(answer);
    await page.getByRole('button', { name: '检查答案' }).nth(index).click();
  }
  await expect(page.getByText('答对了')).toHaveCount(3);
});

test('320px 窄屏页面无横溢，舞台可用方向键横向查看并刷新深链', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);

  const chartStage = page.getByRole('region', { name: '茎叶图舞台，可横向滚动查看；聚焦后使用左右方向键' });
  const chartMetrics = await chartStage.evaluate((element) => ({ scrollWidth: element.scrollWidth, clientWidth: element.clientWidth }));
  expect(chartMetrics.scrollWidth).toBeGreaterThan(chartMetrics.clientWidth);
  await chartStage.focus();
  expect(await chartStage.evaluate((element) => document.activeElement === element)).toBe(true);
  await page.keyboard.press('ArrowRight');
  expect(await chartStage.evaluate((element) => element.scrollLeft)).toBe(80);
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
  await page.keyboard.press('ArrowLeft');
  expect(await chartStage.evaluate((element) => element.scrollLeft)).toBe(0);

  await page.reload();
  await expect(page).toHaveURL(/#\/topic\/primary-stem-and-leaf-fixed-integer-data$/);
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
});
