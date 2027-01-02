import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT, SENIOR_MATH_TOPIC_COUNT } from './test-baselines';

const topicPath = '/#/topic/senior-standard-error-fixed-integer-sample';
const title = '固定整数样本的样本均值标准误估计';
const animationLabel = '样本均值标准误估计交互动画：固定样本与公式对照';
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

test('首页计数更新，并可进入固定整数样本标准误专题', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '高中数学首批' }).locator('strong')).toHaveText(String(SENIOR_MATH_TOPIC_COUNT));
  const topicLink = page.getByRole('link', { name: title }).first();
  await expect(topicLink).toBeVisible();
  await topicLink.click();
  await expect(page).toHaveURL(/#\/topic\/senior-standard-error-fixed-integer-sample$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
});

test('呈现 σ/√n 与 s/√n 估计，并联动公式对照参数和练习', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicPath);
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(page.getByRole('math').first()).toBeVisible();
  const stage = page.getByTestId('senior-standard-error-stage');
  await expect(stage).toHaveAttribute('data-sample-size', '3');
  await expect(stage).toHaveAttribute('data-sample-mean', '4');
  await expect(stage).toHaveAttribute('data-sample-standard-deviation', '2');
  await expect(stage).toHaveAttribute('data-estimated-standard-error', '1.1547');
  await expect(stage.locator('[data-step]')).toHaveCount(5);
  await expect(stage.locator('[data-step="4"]')).toContainText('2/√3 u≈1.1547 u');
  await expect(stage.getByRole('img', { name: /固定记录不是重复抽样证据/ })).toBeVisible();

  const sampleSize = page.getByRole('slider', { name: '公式对照样本量 n（保持 s=2 u）' });
  await sampleSize.press('End');
  await expect(sampleSize).toHaveValue('12');
  await expect(stage).toHaveAttribute('data-comparison-sample-size', '12');
  await expect(stage).toHaveAttribute('data-comparison-standard-error', '0.5774');
  await expect(stage.locator('[data-comparison-bar="12"]')).toHaveAttribute('data-selected', 'true');

  await page.getByRole('textbox', { name: '练习答案' }).fill('3/√3 u=√3 u≈1.7321 u');
  await page.getByRole('button', { name: '检查答案' }).click();
  await expect(page.getByText('答对了')).toBeVisible();

  await page.getByRole('button', { name: '播放动画' }).click();
  await expect(page.getByText('演示进行中')).toBeVisible();
  await page.getByRole('button', { name: '暂停动画' }).click();
  await page.getByRole('button', { name: '重置动画和参数' }).click();
  await expect(sampleSize).toHaveValue('3');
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
  await expect(page).toHaveURL(/#\/topic\/senior-standard-error-fixed-integer-sample$/);
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
});
