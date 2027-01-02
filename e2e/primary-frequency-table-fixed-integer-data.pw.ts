import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT, PRIMARY_MATH_TOPIC_COUNT } from './test-baselines';

const topicPath = '/#/topic/primary-frequency-table-fixed-integer-data';
const title = '固定整数数据的频数表：逐值计数与总数核验';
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

test('首页计数更新，并可进入独立固定整数频数表专题', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');

  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '小学数学首批' }).locator('strong')).toHaveText(String(PRIMARY_MATH_TOPIC_COUNT));
  const topicLink = page.getByRole('link', { name: title }).first();
  await expect(topicLink).toBeVisible();
  await topicLink.click();
  await expect(page).toHaveURL(/#\/topic\/primary-frequency-table-fixed-integer-data$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
});

test('逐步列出升序整数频数，核对总数并检查两道练习', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicPath);

  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(page.getByRole('math').first()).toBeVisible();
  await expect(page.getByTestId('primary-frequency-record')).toHaveCount(15);
  const progress = page.getByRole('slider', { name: '动画进度' });
  const step = page.getByTestId('primary-frequency-table-step');
  await expect(step).toHaveText('第 1 步：逐条查看固定记录');
  for (let index = 0; index < 25; index += 1) await progress.press('ArrowRight');
  await expect(progress).toHaveValue('0.25');
  await expect(step).toHaveText('第 2 步：找出不同整数并按升序排列');
  for (let index = 0; index < 25; index += 1) await progress.press('ArrowRight');
  await expect(progress).toHaveValue('0.5');
  await expect(step).toHaveText('第 3 步：为每个数值逐条计数');
  for (let index = 0; index < 25; index += 1) await progress.press('ArrowRight');
  await expect(progress).toHaveValue('0.75');
  await expect(step).toHaveText('第 4 步：核对频数合计与记录条数');

  await expect(page.getByTestId('primary-frequency-distinct-value')).toHaveCount(5);
  expect(await page.getByTestId('primary-frequency-distinct-value').evaluateAll((items) => items.map((item) => item.getAttribute('data-value'))))
    .toEqual(['1', '2', '3', '4', '5']);
  await expect(page.getByTestId('primary-frequency-row')).toHaveCount(5);
  expect(await page.getByTestId('primary-frequency-row').evaluateAll((items) => items.map((item) => [
    item.getAttribute('data-value'), item.getAttribute('data-frequency'),
  ]))).toEqual([
    ['1', '3'], ['2', '4'], ['3', '3'], ['4', '3'], ['5', '2'],
  ]);

  const total = page.getByTestId('primary-frequency-total');
  await expect(total).toHaveAttribute('data-total', '15');
  await expect(total).toHaveAttribute('data-record-count', '15');
  await expect(total).toContainText('频数合计：3 + 4 + 3 + 3 + 2 = 15');
  await expect(total).toContainText('原记录条数：15；两者相等');

  const answers = page.getByRole('textbox', { name: '练习答案' });
  await expect(answers).toHaveCount(2);
  for (const [index, answer] of ['4', '15'].entries()) {
    await answers.nth(index).fill(answer);
    await page.getByRole('button', { name: '检查答案' }).nth(index).click();
  }
  await expect(page.getByText('答对了')).toHaveCount(2);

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

  const stage = page.getByRole('region', { name: '固定整数频数表舞台，可横向滚动查看；聚焦后使用左右方向键' });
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
  await expect(page).toHaveURL(/#\/topic\/primary-frequency-table-fixed-integer-data$/);
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
});
