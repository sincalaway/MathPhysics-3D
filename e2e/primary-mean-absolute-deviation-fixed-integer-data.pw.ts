import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT, PRIMARY_MATH_TOPIC_COUNT } from './test-baselines';

const topicPath = '/#/topic/primary-mean-absolute-deviation-fixed-integer-data';
const title = '平均绝对偏差：平均每条记录离算术平均数多远';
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

test('首页计数更新，并可进入独立平均绝对偏差专题', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');

  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '小学数学首批' }).locator('strong')).toHaveText(String(PRIMARY_MATH_TOPIC_COUNT));
  const topicLink = page.getByRole('link', { name: title }).first();
  await expect(topicLink).toBeVisible();
  await topicLink.click();
  await expect(page).toHaveURL(/#\/topic\/primary-mean-absolute-deviation-fixed-integer-data$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
});

test('展示算术平均数、逐项绝对偏差和 MAD，并完成固定练习', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicPath);

  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(page.getByRole('math').first()).toBeVisible();
  await expect(page.getByRole('region', { name: '平均绝对偏差舞台，可横向滚动查看；聚焦后使用左右方向键' }))
    .toContainText('平均绝对偏差');
  const progress = page.getByRole('slider', { name: '动画进度' });
  await progress.press('End');
  await expect(page.getByTestId('primary-mad-step')).toContainText('第 4 步');
  await expect(page.getByTestId('primary-mad-case')).toHaveCount(2);
  await expect(page.getByTestId('primary-mad-record')).toHaveCount(8);
  await expect(page.getByTestId('primary-mad-mean')).toHaveCount(2);
  await expect(page.getByTestId('primary-mad-deviation')).toHaveCount(8);
  await expect(page.getByTestId('primary-mad-result')).toHaveCount(2);
  expect(await page.getByTestId('primary-mad-result').evaluateAll((items) => items.map((item) => [
    item.getAttribute('data-case'), item.getAttribute('data-mean'), item.getAttribute('data-mad'), item.textContent,
  ]))).toEqual([
    ['even-around-mean', '4', '1', 'MAD = (2 + 0 + 0 + 2) ÷ 4 = 1'],
    ['symmetric-spread', '4', '2', 'MAD = (3 + 1 + 1 + 3) ÷ 4 = 2'],
  ]);
  await expect(page.getByTestId('primary-mad-progress')).toContainText('平均绝对偏差分别为 1 和 2');

  const answers = page.getByRole('textbox', { name: '练习答案' });
  await expect(answers).toHaveCount(3);
  for (const [index, answer] of ['1', '2', '2'].entries()) {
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

test('320px 窄屏无页面横溢，舞台支持方向键横滚并可刷新深链', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);

  const stage = page.getByRole('region', { name: '平均绝对偏差舞台，可横向滚动查看；聚焦后使用左右方向键' });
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
  await expect(page).toHaveURL(/#\/topic\/primary-mean-absolute-deviation-fixed-integer-data$/);
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
});
