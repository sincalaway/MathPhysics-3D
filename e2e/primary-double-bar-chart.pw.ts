import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT, PRIMARY_MATH_TOPIC_COUNT } from './test-baselines';

const topicPath = '/#/topic/primary-double-bar-chart';
const title = '双条形统计图：比较两组固定分类数据';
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
  console.log(`[browser-errors] ${testInfo.title}: console=${errors?.consoleError ?? 'none'}; page=${errors?.pageError ?? 'none'}`);
});

test('首页计数更新，并可进入双条形图草稿主题', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');

  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '小学数学首批' }).locator('strong')).toHaveText(String(PRIMARY_MATH_TOPIC_COUNT));
  const topicLink = page.getByRole('link', { name: title }).first();
  await expect(topicLink).toBeVisible();
  await topicLink.click();
  await expect(page).toHaveURL(/#\/topic\/primary-double-bar-chart$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
});

test('双条形图使用同一零基线、刻度、图例和四步动画控制', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicPath);

  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(page.getByRole('math').first()).toBeVisible();
  await expect(page.getByRole('img', { name: /双条形统计图.*纵轴范围 0 到 10 人.*苹果：甲班 9 人，乙班 4 人/ })).toBeVisible();
  await expect(page.getByTestId('double-bar-chart-readout')).toContainText('苹果甲 9 · 乙 4 人');
  await expect(page.getByTestId('double-bar-chart-bar')).toHaveCount(8);
  await expect(page.getByTestId('double-bar-chart-bar').evaluateAll((bars) => bars.map((bar) => bar.getAttribute('data-value')))).resolves.toEqual(['9', '4', '4', '7', '5', '5', '2', '4']);
  await expect(page.getByTestId('topic-curriculum-note')).toHaveText('教材版本说明：小学数学主题参考；具体中国教材、年级、版本及单元映射待核验。');

  const progress = page.getByRole('slider', { name: '动画进度' });
  await progress.press('Home');
  await expect(page.getByTestId('double-bar-chart-stage')).toContainText('第 1 步');
  await progress.press('End');
  await expect(page.getByTestId('double-bar-chart-stage')).toContainText('第 4 步');
  await expect(page.getByTestId('double-bar-chart-progress')).toContainText('乙班喜欢香蕉 7 人');
  await expect(page.getByTestId('double-bar-chart-progress')).toContainText('苹果甲班比乙班多 5 人');
  await expect(page.getByTestId('double-bar-chart-progress')).toContainText('橙子的人数相同，都是 5 人');

  await page.getByRole('button', { name: '播放动画' }).click();
  await expect(page.getByText('演示进行中')).toBeVisible();
  await page.getByRole('button', { name: '暂停动画' }).click();
  await page.getByRole('button', { name: '重置动画和参数' }).click();
  await expect(progress).toHaveValue('0');
  await expect(page.getByTestId('double-bar-chart-stage')).toContainText('第 1 步');
});

test('320px 窄屏无页面溢出，统计图可键盘横滚并完成练习及深链刷新', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);

  const chartStage = page.getByRole('region', { name: '双条形统计图，可横向滚动查看；聚焦后使用左右方向键' });
  const chartMetrics = await chartStage.evaluate((element) => ({ scrollWidth: element.scrollWidth, clientWidth: element.clientWidth }));
  expect(chartMetrics.scrollWidth).toBeGreaterThan(chartMetrics.clientWidth);
  await chartStage.focus();
  expect(await chartStage.evaluate((element) => document.activeElement === element)).toBe(true);
  await page.keyboard.press('ArrowRight');
  expect(await chartStage.evaluate((element) => element.scrollLeft)).toBe(48);
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
  await page.keyboard.press('ArrowLeft');
  expect(await chartStage.evaluate((element) => element.scrollLeft)).toBe(0);
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);

  const answers = page.getByRole('textbox', { name: '练习答案' });
  await expect(answers).toHaveCount(3);
  for (const [index, answer] of ['7', '5', '相同'].entries()) {
    await answers.nth(index).fill(answer);
    await page.getByRole('button', { name: '检查答案' }).nth(index).click();
  }
  await expect(page.getByText('答对了')).toHaveCount(3);

  await page.reload();
  await expect(page).toHaveURL(/#\/topic\/primary-double-bar-chart$/);
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
});
