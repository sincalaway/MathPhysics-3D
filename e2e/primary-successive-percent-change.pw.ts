import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT, PRIMARY_MATH_TOPIC_COUNT } from './test-baselines';

const topicPath = '/#/topic/primary-successive-percent-change';
const title = '连续两次百分比变化';

const readout = (page: import('@playwright/test').Page) =>
  page.getByTestId('successive-percent-change-readout');

const parameter = (page: import('@playwright/test').Page, key: string) =>
  page.locator(`#parameter-${key}`);

test('首页统计与小学数学 35 条基线正确，并可进入连续百分比变化详情', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');

  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '小学数学首批' }).locator('strong')).toHaveText(String(PRIMARY_MATH_TOPIC_COUNT));
  await expect(page.getByRole('link', { name: title }).first()).toBeVisible();
  await page.getByRole('link', { name: title }).first().click();
  await expect(page).toHaveURL(/#\/topic\/primary-successive-percent-change$/);
});

test('详情标题、草稿、公式、默认连续结果、进度、端点和同尺度 SVG 条', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicPath);

  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(page.getByRole('math').first()).toBeVisible();

  const original = parameter(page, 'original');
  const firstRate = parameter(page, 'firstRate');
  const secondRate = parameter(page, 'secondRate');
  const progress = page.getByRole('slider', { name: '动画进度' });

  await expect(original).toHaveValue('100');
  await expect(firstRate).toHaveValue('20');
  await expect(secondRate).toHaveValue('-20');
  await expect(original).toHaveAttribute('min', '20');
  await expect(original).toHaveAttribute('max', '100');
  await expect(firstRate).toHaveAttribute('min', '-90');
  await expect(firstRate).toHaveAttribute('max', '100');
  await expect(secondRate).toHaveAttribute('min', '-100');
  await expect(secondRate).toHaveAttribute('max', '100');

  await progress.press('End');
  await expect(readout(page)).toContainText('原量100 元');
  await expect(readout(page)).toContainText('第一次后120 元');
  await expect(readout(page)).toContainText('最终96 元');
  await expect(readout(page)).toContainText(/总体变化≈?-4%/);
  await expect(page.getByTestId('successive-percent-change-stage')).toContainText('完成');

  const bars = page.locator('svg.successive-percent-change-svg rect[data-testid$="-fill"]');
  await expect(bars).toHaveCount(3);
  const widths = await bars.evaluateAll((elements) => elements.map((element) => Number(element.getAttribute('width'))));
  expect(widths[0]).toBeCloseTo(284 * 100 / 120, 6);
  expect(widths[1]).toBeCloseTo(284 * 120 / 120, 6);
  expect(widths[2]).toBeCloseTo(284 * 96 / 120, 6);

  await progress.press('Home');
  await expect(page.getByTestId('successive-percent-change-stage')).toContainText('第一步');
  await progress.fill('0.3');
  await expect(page.getByTestId('successive-percent-change-stage')).toContainText('第二步');
  await progress.fill('0.6');
  await expect(page.getByTestId('successive-percent-change-stage')).toContainText('中间值');
  await progress.fill('0.8');
  await expect(page.getByTestId('successive-percent-change-stage')).toContainText('第四步');
  await progress.press('End');
  await expect(page.getByTestId('successive-percent-change-stage')).toContainText('完成');

  await firstRate.focus();
  await page.keyboard.press('Home');
  await secondRate.focus();
  await page.keyboard.press('Home');
  await progress.press('End');
  await expect(firstRate).toHaveValue('-90');
  await expect(secondRate).toHaveValue('-100');
  await expect(readout(page)).toContainText('原量100 元');
  await expect(readout(page)).toContainText('第一次后10 元');
  await expect(readout(page)).toContainText('最终0 元');
  await expect(readout(page)).toContainText('总体变化-100%');

  await firstRate.focus();
  await page.keyboard.press('End');
  await secondRate.focus();
  await page.keyboard.press('End');
  await expect(firstRate).toHaveValue('100');
  await expect(secondRate).toHaveValue('100');
  await expect(readout(page)).toContainText('第一次后200 元');
  await expect(readout(page)).toContainText('最终400 元');
  await expect(readout(page)).toContainText(/总体变化\+?300%/);

  await firstRate.fill('0');
  await secondRate.fill('0');
  await expect(readout(page)).toContainText('第一次后100 元');
  await expect(readout(page)).toContainText('最终100 元');
  await expect(readout(page)).toContainText('总体变化0%');

  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(390);
  const viewport = page.locator('.animation-viewport').first();
  expect(await viewport.evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(await viewport.evaluate((element) => element.clientWidth));
});

test('320px 窄屏、练习错答后三题正确，以及 Hash 深链刷新恢复默认参数', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);

  const answers = page.getByRole('textbox', { name: '练习答案' });
  await expect(answers).toHaveCount(3);
  await answers.nth(0).fill('错误');
  await page.getByRole('button', { name: '检查答案' }).nth(0).click();
  await expect(page.getByText('再想一想')).toBeVisible();
  for (const [index, answer] of ['96', '96', '121'].entries()) {
    await answers.nth(index).fill(answer);
    await page.getByRole('button', { name: '检查答案' }).nth(index).click();
  }
  await expect(page.getByText('答对了')).toHaveCount(3);

  await page.reload();
  await expect(page).toHaveURL(/#\/topic\/primary-successive-percent-change$/);
  await expect(parameter(page, 'original')).toHaveValue('100');
  await expect(parameter(page, 'firstRate')).toHaveValue('20');
  await expect(parameter(page, 'secondRate')).toHaveValue('-20');
  await page.getByRole('slider', { name: '动画进度' }).press('End');
  await expect(readout(page)).toContainText(/总体变化≈?-4%/);
});
