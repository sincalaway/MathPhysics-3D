import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT, PRIMARY_MATH_TOPIC_COUNT } from './test-baselines';

const topicPath = '/#/topic/primary-interquartile-range-fixed-integer-data';
const title = '四分位距：Q₃−Q₁ 表示中间一半数据的跨度';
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

test('首页计数更新，并可进入独立四分位距专题', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');

  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '小学数学首批' }).locator('strong')).toHaveText(String(PRIMARY_MATH_TOPIC_COUNT));
  const topicLink = page.getByRole('link', { name: title }).first();
  await expect(topicLink).toBeVisible();
  await topicLink.click();
  await expect(page).toHaveURL(/#\/topic\/primary-interquartile-range-fixed-integer-data$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
});

test('按约定分半计算 Q₁、Q₃ 和 IQR，并完成固定练习', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicPath);

  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(page.getByRole('math').first()).toBeVisible();
  await expect(page.getByRole('region', { name: '四分位距舞台，可横向滚动查看；聚焦后使用左右方向键' }))
    .toContainText('奇数条排除总中位数');
  const progress = page.getByRole('slider', { name: '动画进度' });
  await progress.press('End');
  await expect(page.getByTestId('primary-iqr-step')).toContainText('第 4 步');
  await expect(page.getByTestId('primary-iqr-case')).toHaveCount(2);
  await expect(page.getByTestId('primary-iqr-record')).toHaveCount(15);
  await expect(page.getByTestId('primary-iqr-q1')).toHaveCount(2);
  await expect(page.getByTestId('primary-iqr-q3')).toHaveCount(2);
  await expect(page.getByTestId('primary-iqr-result')).toHaveCount(2);
  expect(await page.getByTestId('primary-iqr-result').evaluateAll((items) => items.map((item) => [
    item.getAttribute('data-case'), item.getAttribute('data-q1'), item.getAttribute('data-q3'), item.getAttribute('data-iqr'), item.textContent,
  ]))).toEqual([
    ['odd', '5', '14', '9', 'IQR = Q₃ − Q₁ = 14 − 5 = 9'],
    ['even', '5', '11', '6', 'IQR = Q₃ − Q₁ = 11 − 5 = 6'],
  ]);
  await expect(page.getByTestId('primary-iqr-progress')).toContainText('IQR=Q3-Q1，分别为 9 和 6');

  const answers = page.getByRole('textbox', { name: '练习答案' });
  await expect(answers).toHaveCount(3);
  for (const [index, answer] of ['6', '8', '4'].entries()) {
    await answers.nth(index).fill(answer);
    await page.getByRole('button', { name: '检查答案' }).nth(index).click();
  }
  await expect(page.getByText('答对了')).toHaveCount(3);

  await page.getByRole('button', { name: '播放动画' }).click();
  await expect(page.getByText('演示进行中')).toBeVisible();
  await page.getByRole('button', { name: '暂停动画' }).click();
  await page.getByRole('button', { name: '重置动画和参数' }).click();
  await expect(progress).toHaveValue('0');
});

test('320px窄屏页面无横溢，舞台支持方向键横滚并可刷新深链', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);

  const stage = page.getByRole('region', { name: '四分位距舞台，可横向滚动查看；聚焦后使用左右方向键' });
  const metrics = await stage.evaluate((element) => ({ scrollWidth: element.scrollWidth, clientWidth: element.clientWidth }));
  expect(metrics.scrollWidth).toBeGreaterThan(metrics.clientWidth);
  await stage.focus();
  expect(await stage.evaluate((element) => document.activeElement === element)).toBe(true);
  await page.keyboard.press('ArrowRight');
  expect(await stage.evaluate((element) => element.scrollLeft)).toBe(80);
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
  await page.keyboard.press('ArrowLeft');
  expect(await stage.evaluate((element) => element.scrollLeft)).toBe(0);

  await page.reload();
  await expect(page).toHaveURL(/#\/topic\/primary-interquartile-range-fixed-integer-data$/);
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
});
