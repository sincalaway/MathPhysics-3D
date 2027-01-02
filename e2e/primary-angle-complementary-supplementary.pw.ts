import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT, PRIMARY_MATH_TOPIC_COUNT } from './test-baselines';

const topicPath = '/#/topic/primary-angle-complementary-supplementary';
const title = '余角与补角：角度和决定关系';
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

test('首页更新计数并可进入独立余角与补角专题', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '小学数学首批' }).locator('strong')).toHaveText(String(PRIMARY_MATH_TOPIC_COUNT));
  const topicLink = page.getByRole('link', { name: title }).first();
  await expect(topicLink).toBeVisible();
  await topicLink.click();
  await expect(page).toHaveURL(/#\/topic\/primary-angle-complementary-supplementary$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
});

test('按和计算余角与补角，完成四步讲解、练习并控制播放', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByRole('math').first()).toBeVisible();
  await expect(page.getByTestId('primary-angle-relation-known')).toHaveText('30°');
  await expect(page.getByTestId('primary-angle-relation-complement')).toHaveText('60°');
  await expect(page.getByTestId('primary-angle-relation-supplement')).toHaveText('150°');
  await expect(page.getByTestId('primary-angle-relation-complement-first-vertex')).toBeVisible();
  await expect(page.getByTestId('primary-angle-relation-complement-second-vertex')).toBeVisible();
  await expect(page.getByTestId('primary-angle-relation-supplement-first-vertex')).toBeVisible();
  await expect(page.getByTestId('primary-angle-relation-supplement-second-vertex')).toBeVisible();

  const angle = page.locator('.parameter-grid input[type="range"]').first();
  await angle.focus();
  for (let index = 0; index < 15; index += 1) await angle.press('ArrowRight');
  await expect(angle).toHaveValue('45');
  await expect(page.getByTestId('primary-angle-relation-complement')).toHaveText('45°');
  await expect(page.getByTestId('primary-angle-relation-supplement')).toHaveText('135°');
  await expect(page.getByTestId('primary-angle-relation-complement-second-angle')).toHaveAttribute('data-angle', '45');

  for (let index = 0; index < 44; index += 1) await angle.press('ArrowRight');
  await expect(angle).toHaveValue('89');
  await expect(page.getByTestId('primary-angle-relation-complement')).toHaveText('1°');
  await expect(page.getByTestId('primary-angle-relation-supplement')).toHaveText('91°');

  const progress = page.getByRole('slider', { name: '动画进度' });
  await expect(page.getByTestId('primary-angle-relation-step')).toContainText('第 1 步');
  await progress.focus();
  await progress.press('End');
  await expect(page.getByTestId('primary-angle-relation-step')).toContainText('第 4 步');
  await expect(page.getByTestId('primary-angle-relation-complement-equation')).toContainText('89° + 1° = 90°');
  await expect(page.getByTestId('primary-angle-relation-supplement-equation')).toContainText('89° + 91° = 180°');

  const answers = page.getByRole('textbox', { name: '练习答案' });
  await expect(answers).toHaveCount(4);
  for (const [index, answer] of ['55', '140', '互余', '互补'].entries()) {
    await answers.nth(index).fill(answer);
    await page.getByRole('button', { name: '检查答案' }).nth(index).click();
  }
  await expect(page.getByText('答对了')).toHaveCount(4);

  await page.getByRole('button', { name: '播放动画' }).click();
  await expect(page.getByText('演示进行中')).toBeVisible();
  await page.getByRole('button', { name: '暂停动画' }).click();
  await page.getByRole('button', { name: '重置动画和参数' }).click();
  await expect(progress).toHaveValue('0');
  await expect(angle).toHaveValue('30');
  await expect(page.getByTestId('primary-angle-relation-complement')).toHaveText('60°');
});

test('320px 页面无横向溢出，四个独立角可横向查看并可刷新深链', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);

  const stage = page.getByRole('region', { name: '余角与补角演示区，可横向滚动查看；聚焦后使用左右方向键' });
  const metrics = await stage.evaluate((element) => ({ scrollWidth: element.scrollWidth, clientWidth: element.clientWidth }));
  expect(metrics.scrollWidth).toBeGreaterThan(metrics.clientWidth);
  expect(await stage.getByTestId('primary-angle-relation-svg').getByTestId('primary-angle-relation-complement-first-vertex').count()).toBe(1);
  await stage.focus();
  expect(await stage.evaluate((element) => document.activeElement === element)).toBe(true);
  await page.keyboard.press('ArrowRight');
  expect(await stage.evaluate((element) => element.scrollLeft)).toBe(80);
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
  await page.keyboard.press('ArrowLeft');
  expect(await stage.evaluate((element) => element.scrollLeft)).toBe(0);

  await page.reload();
  await expect(page).toHaveURL(/#\/topic\/primary-angle-complementary-supplementary$/);
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
});
