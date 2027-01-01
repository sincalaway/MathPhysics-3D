import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT, PRIMARY_MATH_TOPIC_COUNT } from './test-baselines';

const topicPath = '/#/topic/primary-fraction-subtraction-different-denominators';
const title = '异分母分数减法：先通分再相减';
const formula = 'fraction-subtraction-different-denominators-formula';
const stage = 'fraction-subtraction-different-denominators-stage';
const diagram = 'fraction-subtraction-different-denominators-scroll';
const resultBar = 'fraction-subtraction-different-denominators-result-bar';

test('首页可进入异分母分数减法主题并显示更新后的主题总数', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '小学数学首批' }).locator('strong')).toHaveText(String(PRIMARY_MATH_TOPIC_COUNT));
  await page.getByRole('link', { name: title }).first().click();
  await expect(page).toHaveURL(/#\/topic\/primary-fraction-subtraction-different-denominators$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
});

test('默认示例依次找最小公分母、通分并相减', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByTestId(formula)).toContainText('先找最小公分母，再把两分数改写为等值分数');
  await expect(page.getByTestId(stage)).toContainText('第 1 步');

  const progress = page.getByRole('slider', { name: '讲解进度' });
  await progress.fill('0.5');
  await expect(page.getByTestId(stage)).toContainText('第 2 步');
  await expect(page.getByTestId(formula)).toContainText('3/4 = 9/12；1/3 = 4/12');
  await progress.press('End');
  await expect(page.getByTestId(stage)).toContainText('第 3 步');
  await expect(page.getByTestId(formula)).toContainText('9/12 − 4/12 = 5/12');
  await expect(page.getByText('本专题只显示非负差，并保留最小公分母形式，不演示约分。')).toBeVisible();
});

test('分母必须不同且第一分数不小于第二分数；等值分数可得零差', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicPath);
  const numeratorA = page.getByRole('slider', { name: '第一分子 a', exact: true });
  const denominatorA = page.getByRole('slider', { name: '第一分母 b', exact: true });
  const numeratorB = page.getByRole('slider', { name: '第二分子 c', exact: true });
  const denominatorB = page.getByRole('slider', { name: '第二分母 d', exact: true });
  const progress = page.getByRole('slider', { name: '讲解进度' });
  const play = page.getByRole('button', { name: '播放动画' });

  await progress.press('End');
  await denominatorA.fill('5');
  await denominatorB.fill('6');
  await numeratorA.fill('4');
  await numeratorB.fill('1');
  await expect(page.getByTestId(formula)).toContainText('24/30 − 5/30 = 19/30');

  await denominatorB.fill('5');
  await expect(page.getByRole('status').filter({ hasText: '参数不合法' })).toContainText('分母各在 2 到 10 之间且不同');
  await expect(page.getByTestId(formula)).toHaveCount(0);
  await expect(page.getByTestId(resultBar)).toHaveCount(0);
  await expect(play).toBeDisabled();

  await denominatorB.fill('6');
  await numeratorA.fill('1');
  await numeratorB.fill('2');
  await expect(page.getByRole('status').filter({ hasText: '参数不合法' })).toContainText('第一分数不小于第二分数');
  await expect(page.getByTestId(formula)).toHaveCount(0);
  await expect(page.getByTestId(resultBar)).toHaveCount(0);
  await expect(play).toBeDisabled();

  await denominatorA.fill('2');
  await denominatorB.fill('4');
  await numeratorA.fill('1');
  await numeratorB.fill('2');
  await expect(page.getByTestId(formula)).toContainText('2/4 − 2/4 = 0/4');
});

test('320px 窄屏无页面溢出，可用键盘查看动画并完成练习', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);

  const animation = page.getByTestId(diagram);
  await animation.focus();
  await animation.press('ArrowRight');
  await expect.poll(() => animation.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);

  const answer = page.getByRole('textbox', { name: '练习答案' }).first();
  await answer.fill('1/6');
  await page.getByRole('button', { name: '检查答案' }).first().click();
  await expect(page.getByText('答对了')).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
});
