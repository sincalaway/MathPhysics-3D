import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT, PRIMARY_MATH_TOPIC_COUNT } from './test-baselines';

const topicPath = '/#/topic/primary-angle-measurement-protractor';
const title = '用量角器测量和画整度角';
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

test('首页计数更新并可进入独立量角器专题', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '小学数学首批' }).locator('strong')).toHaveText(String(PRIMARY_MATH_TOPIC_COUNT));
  const topicLink = page.getByRole('link', { name: title }).first();
  await expect(topicLink).toBeVisible();
  await topicLink.click();
  await expect(page).toHaveURL(/#\/topic\/primary-angle-measurement-protractor$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
});

test('按 1°小格读数并用滑块切换目标角，检查三道练习和播放控件', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicPath);
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(page.getByRole('math').first()).toBeVisible();
  await expect(page.getByTestId('primary-angle-protractor-tick')).toHaveCount(181);
  await expect(page.getByTestId('primary-angle-protractor-label')).toHaveCount(19);

  const progress = page.getByRole('slider', { name: '动画进度' });
  const step = page.getByTestId('primary-angle-measurement-step');
  await expect(step).toContainText('第 1 步');
  for (let index = 0; index < 34; index += 1) await progress.press('ArrowRight');
  await expect(step).toContainText('第 2 步');
  for (let index = 0; index < 33; index += 1) await progress.press('ArrowRight');
  await expect(progress).toHaveValue('0.67');
  await expect(step).toContainText('第 3 步');
  await expect(page.getByTestId('primary-angle-reading')).toHaveText('60°');
  await expect(page.getByTestId('primary-angle-measurement-value')).toHaveText('60°');

  const targetAngle = page.locator('.parameter-grid input[type="range"]').first();
  await targetAngle.focus();
  for (let index = 0; index < 60; index += 1) await targetAngle.press('ArrowRight');
  await expect(targetAngle).toHaveValue('120');
  await expect(page.getByTestId('primary-angle-reading')).toHaveText('120°');
  await expect(page.getByTestId('primary-angle-ray')).toHaveAttribute('data-angle', '120');

  const answers = page.getByRole('textbox', { name: '练习答案' });
  await expect(answers).toHaveCount(3);
  for (const [index, answer] of ['75', '120', '180'].entries()) {
    await answers.nth(index).fill(answer);
    await page.getByRole('button', { name: '检查答案' }).nth(index).click();
  }
  await expect(page.getByText('答对了')).toHaveCount(3);

  await page.getByRole('button', { name: '播放动画' }).click();
  await expect(page.getByText('演示进行中')).toBeVisible();
  await page.getByRole('button', { name: '暂停动画' }).click();
  await page.getByRole('button', { name: '重置动画和参数' }).click();
  await expect(progress).toHaveValue('0');
  await expect(targetAngle).toHaveValue('60');
});

test('320px 页面无横向溢出，量角器舞台可键盘横滚并可刷新深链', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);

  const stage = page.getByRole('region', { name: '量角器演示区，可横向滚动查看；聚焦后使用左右方向键' });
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
  await expect(page).toHaveURL(/#\/topic\/primary-angle-measurement-protractor$/);
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
});
