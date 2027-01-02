import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT, PRIMARY_MATH_TOPIC_COUNT } from './test-baselines';

const topicPath = '/#/topic/primary-angle-classification';
const title = '角的分类：锐角、直角、钝角与平角';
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

test('首页更新计数并可进入独立角分类专题', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '小学数学首批' }).locator('strong')).toHaveText(String(PRIMARY_MATH_TOPIC_COUNT));
  const topicLink = page.getByRole('link', { name: title }).first();
  await expect(topicLink).toBeVisible();
  await topicLink.click();
  await expect(page).toHaveURL(/#\/topic\/primary-angle-classification$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
});

test('比较角度与90°/180°边界，完成四类练习并控制播放', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByRole('math').first()).toBeVisible();
  await expect(page.getByTestId('primary-angle-classification-card')).toHaveCount(4);

  const angle = page.locator('.parameter-grid input[type="range"]').first();
  const category = page.getByTestId('primary-angle-classification-category');
  await angle.focus();
  for (let index = 0; index < 30; index += 1) await angle.press('ArrowRight');
  await expect(angle).toHaveValue('90');
  await expect(category).toHaveText('直角');
  await expect(page.getByTestId('primary-angle-classification-ray')).toHaveAttribute('data-kind', 'right');

  for (let index = 0; index < 45; index += 1) await angle.press('ArrowRight');
  await expect(angle).toHaveValue('135');
  await expect(category).toHaveText('钝角');
  for (let index = 0; index < 45; index += 1) await angle.press('ArrowRight');
  await expect(angle).toHaveValue('180');
  await expect(category).toHaveText('平角');
  await expect(page.getByTestId('primary-angle-classification-ray')).toHaveAttribute('data-angle', '180');

  const progress = page.getByRole('slider', { name: '动画进度' });
  await expect(page.getByTestId('primary-angle-classification-step')).toContainText('第 1 步');
  await progress.focus();
  await progress.press('End');
  await expect(page.getByTestId('primary-angle-classification-step')).toContainText('第 4 步');
  await expect(page.getByTestId('primary-angle-classification-value')).toHaveText('180°');

  const answers = page.getByRole('textbox', { name: '练习答案' });
  await expect(answers).toHaveCount(4);
  for (const [index, answer] of ['锐角', '直角', '钝角', '平角'].entries()) {
    await answers.nth(index).fill(answer);
    await page.getByRole('button', { name: '检查答案' }).nth(index).click();
  }
  await expect(page.getByText('答对了')).toHaveCount(4);

  await page.getByRole('button', { name: '播放动画' }).click();
  await expect(page.getByText('演示进行中')).toBeVisible();
  await page.getByRole('button', { name: '暂停动画' }).click();
  await page.getByRole('button', { name: '重置动画和参数' }).click();
  await expect(progress).toHaveValue('0');
  await expect(angle).toHaveValue('60');
  await expect(category).toHaveText('锐角');
});

test('320px 页面无横向溢出，分类舞台可键盘横滚并可刷新深链', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);

  const stage = page.getByRole('region', { name: '角分类演示区，可横向滚动查看；聚焦后使用左右方向键' });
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
  await expect(page).toHaveURL(/#\/topic\/primary-angle-classification$/);
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
});
