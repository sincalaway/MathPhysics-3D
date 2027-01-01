import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT, PRIMARY_MATH_TOPIC_COUNT } from './test-baselines';

const topicPath = '/#/topic/primary-pie-chart-fixed-categories';
const title = '扇形统计图：固定分类数据的整体份额';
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

test('首页计数更新，并可进入固定分类扇形图草稿主题', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');

  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '小学数学首批' }).locator('strong')).toHaveText(String(PRIMARY_MATH_TOPIC_COUNT));
  const topicLink = page.getByRole('link', { name: title }).first();
  await expect(topicLink).toBeVisible();
  await topicLink.click();
  await expect(page).toHaveURL(/#\/topic\/primary-pie-chart-fixed-categories$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
});

test('固定数据份额对应四个扇形，展示角度、图例、公式和四步控制', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicPath);

  const progress = page.getByRole('slider', { name: '动画进度' });
  await expect(page.getByTestId('primary-pie-chart-step')).toContainText('第 1 步');
  await expect(page.getByTestId('primary-pie-chart-sector')).toHaveCount(0);
  await progress.press('End');
  await expect(page.getByTestId('primary-pie-chart-step')).toContainText('第 4 步');
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(page.getByRole('math').first()).toBeVisible();
  await expect(page.getByRole('img', { name: /扇形图.*16 名学生.*读书 8 人，占整体 1\/2，圆心角 180 度/ })).toBeVisible();
  await expect(page.getByTestId('primary-pie-chart-sector')).toHaveCount(4);
  await expect(page.getByTestId('primary-pie-chart-sector').evaluateAll((sectors) => sectors.map((sector) => sector.getAttribute('data-angle')))).resolves.toEqual(['180', '90', '45', '45']);
  await expect(page.getByTestId('primary-pie-chart-legend-item')).toHaveCount(4);
  await expect(page.getByTestId('primary-pie-chart-readout')).toContainText('读书 · 8 人');
  await expect(page.getByTestId('primary-pie-chart-readout')).toContainText('整体的 1/2');
  await expect(page.getByTestId('primary-pie-chart-readout')).toContainText('画画 · 2 人');
  await expect(page.getByTestId('topic-curriculum-note')).toHaveText('教材版本说明：小学数学主题参考；具体中国课程、年级、教材版本及单元映射待核验。');

  await progress.press('Home');
  await expect(page.getByTestId('primary-pie-chart-step')).toContainText('第 1 步');
  await expect(page.getByTestId('primary-pie-chart-sector')).toHaveCount(0);
  await progress.press('End');
  await expect(page.getByTestId('primary-pie-chart-step')).toContainText('第 4 步');
  await expect(page.getByTestId('primary-pie-chart-progress')).toContainText('读书 1/2、足球 1/4、画画 1/8、音乐 1/8');
  await expect(page.getByTestId('primary-pie-chart-progress')).toContainText('读书 180°、足球 90°、画画 45°、音乐 45°');

  await page.getByRole('button', { name: '播放动画' }).click();
  await expect(page.getByText('演示进行中')).toBeVisible();
  await page.getByRole('button', { name: '暂停动画' }).click();
  await page.getByRole('button', { name: '重置动画和参数' }).click();
  await expect(progress).toHaveValue('0');
  await expect(page.getByTestId('primary-pie-chart-step')).toContainText('第 1 步');
});

test('320px 窄屏页面无溢出，扇形图可键盘横滚并完成练习和深链刷新', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);

  const chartStage = page.getByRole('region', { name: '饼图舞台，可横向滚动查看；聚焦后使用左右方向键' });
  const chartMetrics = await chartStage.evaluate((element) => ({ scrollWidth: element.scrollWidth, clientWidth: element.clientWidth }));
  expect(chartMetrics.scrollWidth).toBeGreaterThan(chartMetrics.clientWidth);
  await chartStage.focus();
  expect(await chartStage.evaluate((element) => document.activeElement === element)).toBe(true);
  await page.keyboard.press('ArrowRight');
  expect(await chartStage.evaluate((element) => element.scrollLeft)).toBe(48);
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
  await page.keyboard.press('ArrowLeft');
  expect(await chartStage.evaluate((element) => element.scrollLeft)).toBe(0);

  const answers = page.getByRole('textbox', { name: '练习答案' });
  await expect(answers).toHaveCount(3);
  for (const [index, answer] of ['1/4', '180', '画画和音乐'].entries()) {
    await answers.nth(index).fill(answer);
    await page.getByRole('button', { name: '检查答案' }).nth(index).click();
  }
  await expect(page.getByText('答对了')).toHaveCount(3);

  await page.reload();
  await expect(page).toHaveURL(/#\/topic\/primary-pie-chart-fixed-categories$/);
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
});
