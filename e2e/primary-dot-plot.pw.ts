import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT, PRIMARY_MATH_TOPIC_COUNT } from './test-baselines';

const topicPath = '/#/topic/primary-dot-plot-fixed-integer-data';
const title = '点图：在数轴上读取数值频数';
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
  console.log(`[browser-errors] ${testInfo.title}: console=${errors?.consoleError ?? 'none'}; page=${errors?.pageError ?? 'none'}`);
});

test('首页计数更新，并可进入固定整数点图草稿主题', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');

  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '小学数学首批' }).locator('strong')).toHaveText(String(PRIMARY_MATH_TOPIC_COUNT));
  const topicLink = page.getByRole('link', { name: title }).first();
  await expect(topicLink).toBeVisible();
  await topicLink.click();
  await expect(page).toHaveURL(/#\/topic\/primary-dot-plot-fixed-integer-data$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
});

test('固定12条虚构整数记录逐点绘制，最终显示0至4的频数并完成练习', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicPath);

  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(page.getByRole('math').first()).toBeVisible();
  await expect(page.getByText(/只练读数与频数比较/)).toBeVisible();
  const progress = page.getByRole('slider', { name: '动画进度' });
  await progress.press('Home');
  await expect(page.getByTestId('dot-plot-dot')).toHaveCount(0);
  await expect(page.getByTestId('dot-plot-step')).toContainText('第 1 步');

  await progress.press('End');
  await expect(page.getByTestId('dot-plot-step')).toContainText('第 4 步');
  await expect(page.getByTestId('dot-plot-dot')).toHaveCount(12);
  await expect(page.getByRole('img', { name: /点图.*当前显示 12 条.*0 次 1 条；1 次 2 条；2 次 4 条；3 次 2 条；4 次 3 条/ })).toBeVisible();
  await expect(page.getByTestId('dot-plot-frequency')).toHaveCount(5);
  await expect(page.getByTestId('dot-plot-frequency').nth(2)).toHaveAttribute('data-frequency', '4');
  await expect(page.getByTestId('dot-plot-readout')).toContainText('数值 2');
  await expect(page.getByTestId('dot-plot-progress')).toContainText('各数值频数');

  const answers = page.getByRole('textbox', { name: '练习答案' });
  await expect(answers).toHaveCount(3);
  for (const [index, answer] of ['4', '3', '4'].entries()) {
    await answers.nth(index).fill(answer);
    await page.getByRole('button', { name: '检查答案' }).nth(index).click();
  }
  await expect(page.getByText('答对了')).toHaveCount(3);

  await page.getByRole('button', { name: '播放动画' }).click();
  await expect(page.getByText('演示进行中')).toBeVisible();
  await page.getByRole('button', { name: '暂停动画' }).click();
  await page.getByRole('button', { name: '重置动画和参数' }).click();
  await expect(progress).toHaveValue('0');
  await expect(page.getByTestId('dot-plot-dot')).toHaveCount(0);
});

test('320px 窄屏无页面级溢出，可用方向键横向查看点图并刷新深链', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);

  const chartStage = page.getByRole('region', { name: '点图舞台，可横向滚动查看；聚焦后使用左右方向键' });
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
  await expect(page).toHaveURL(/#\/topic\/primary-dot-plot-fixed-integer-data$/);
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
});
