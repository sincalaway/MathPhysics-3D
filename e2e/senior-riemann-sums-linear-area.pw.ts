import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT, SENIOR_MATH_TOPIC_COUNT } from './test-baselines';

const topicPath = '/#/topic/senior-riemann-sums-linear-area';
const title = '定积分入门：用左右矩形和逼近 y=x 的面积';
const animationLabel = '定积分入门交互动画：左右端点矩形和';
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

test('首页计数更新并可进入定积分入门专题', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '高中数学首批' }).locator('strong')).toHaveText(String(SENIOR_MATH_TOPIC_COUNT));
  const topicLink = page.getByRole('link', { name: title }).first();
  await expect(topicLink).toBeVisible();
  await topicLink.click();
  await expect(page).toHaveURL(/#\/topic\/senior-riemann-sums-linear-area$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
});

test('验证分割数联动、左/右和、来源与练习', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicPath);
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(page.getByRole('math').first()).toBeVisible();

  const stage = page.getByTestId('senior-riemann-sums-stage');
  await expect(stage).toHaveAttribute('data-partition-count', '4');
  await expect(stage).toHaveAttribute('data-delta-x', '0.5');
  await expect(stage).toHaveAttribute('data-left-sum', '1.5');
  await expect(stage).toHaveAttribute('data-right-sum', '2.5');
  await expect(stage).toHaveAttribute('data-gap', '1');
  await expect(stage.locator('[data-step]')).toHaveCount(5);
  await expect(stage.getByRole('img', { name: /n=4.*L_n=1\.5.*R_n=2\.5.*曲边区域面积为 2/ })).toBeVisible();

  const partitionCount = page.getByRole('slider', { name: '等分区间数 n' });
  await partitionCount.press('End');
  await expect(partitionCount).toHaveValue('16');
  await expect(stage).toHaveAttribute('data-left-sum', '1.875');
  await expect(stage).toHaveAttribute('data-right-sum', '2.125');
  await expect(stage).toHaveAttribute('data-gap', '0.25');

  await expect(page.getByRole('link', { name: 'OpenStax Calculus Volume 1 · §5.1 Approximating Areas' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'OpenStax Calculus Volume 1 · §5.2 The Definite Integral' })).toBeVisible();
  await page.getByRole('textbox', { name: '练习答案' }).first().fill('1.5');
  await page.getByRole('button', { name: '检查答案' }).first().click();
  await expect(page.getByText('答对了')).toBeVisible();

  await page.getByRole('button', { name: '播放动画' }).click();
  await expect(page.getByText('演示进行中')).toBeVisible();
  await page.getByRole('button', { name: '暂停动画' }).click();
  await page.getByRole('button', { name: '重置动画和参数' }).click();
  await expect(partitionCount).toHaveValue('4');
});

test('320px 窄屏无页面横溢，动画舞台支持方向键横滚且深链可刷新', async ({ page }) => {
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
  await expect(page).toHaveURL(/#\/topic\/senior-riemann-sums-linear-area$/);
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
});
