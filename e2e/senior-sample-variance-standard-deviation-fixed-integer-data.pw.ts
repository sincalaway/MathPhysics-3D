import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const topicPath = '/#/topic/senior-sample-variance-standard-deviation-fixed-integer-data';
const title = '固定整数样本的样本方差与样本标准差';
const animationLabel = '固定整数样本的样本方差与样本标准差动画：依次查看样本均值、平方离差、n−1 分母和开平方';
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

test('首页计数更新，并可进入固定整数样本方差专题', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');

  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  const topicLink = page.getByRole('link', { name: title }).first();
  await expect(topicLink).toBeVisible();
  await topicLink.click();
  await expect(page).toHaveURL(/#\/topic\/senior-sample-variance-standard-deviation-fixed-integer-data$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
});

test('呈现 n−1 样本方差推导、标准差结果并可检查练习', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicPath);

  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(page.getByRole('math').first()).toBeVisible();
  const stage = page.getByTestId('senior-sample-variance-stage');
  await expect(stage).toHaveAttribute('data-sample-mean', '4');
  await expect(stage).toHaveAttribute('data-squared-deviation-sum', '8');
  await expect(stage).toHaveAttribute('data-degrees-of-freedom', '2');
  await expect(stage).toHaveAttribute('data-sample-variance', '4');
  await expect(stage).toHaveAttribute('data-sample-standard-deviation', '2');
  await expect(stage.locator('[data-step]')).toHaveCount(5);
  await expect(stage.locator('[data-step="1"]')).toContainText('固定样本 [2、4、6]，样本量 n=3');

  const progress = page.getByRole('slider', { name: '动画进度' });
  await progress.press('End');
  await expect(stage).toHaveAttribute('data-progress', '1.000');
  await expect(stage).toHaveAttribute('data-completed-step-count', '5');
  await expect(stage.locator('[data-step="5"]')).toContainText('样本标准差 s=√s²=√4 = 2（回到原单位）');
  await expect(page.getByRole('img', { name: /不是把样本当作完整总体计算/ })).toBeVisible();

  await page.getByRole('textbox', { name: '练习答案' }).fill('s²=1，s=1');
  await page.getByRole('button', { name: '检查答案' }).click();
  await expect(page.getByText('答对了')).toBeVisible();

  await page.getByRole('button', { name: '播放动画' }).click();
  await expect(page.getByText('演示进行中')).toBeVisible();
  await page.getByRole('button', { name: '暂停动画' }).click();
  await page.getByRole('button', { name: '重置动画和参数' }).click();
  await expect(progress).toHaveValue('0');
});

test('320px 窄屏无页面横溢，动画舞台支持方向键横滚并可刷新深链', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);

  const stage = page.getByRole('region', { name: animationLabel });
  const metrics = await stage.evaluate((element) => ({ scrollWidth: element.scrollWidth, clientWidth: element.clientWidth }));
  expect(metrics.scrollWidth).toBeGreaterThan(metrics.clientWidth);
  await stage.focus();
  expect(await stage.evaluate((element) => document.activeElement === element)).toBe(true);
  await page.keyboard.press('ArrowRight');
  expect(await stage.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
  await page.keyboard.press('ArrowLeft');
  expect(await stage.evaluate((element) => element.scrollLeft)).toBe(0);

  await page.reload();
  await expect(page).toHaveURL(/#\/topic\/senior-sample-variance-standard-deviation-fixed-integer-data$/);
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
});
