import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT, PRIMARY_MATH_TOPIC_COUNT } from './test-baselines';

const topicPath = '/#/topic/primary-fraction-comparison-different-denominators';
const title = '异分母分数大小比较：先通分再比较';
const liveStatus = 'fraction-comparison-different-denominators-live-status';

test('首页可进入异分母分数比较专题并显示更新后的主题数', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '小学数学首批' }).locator('strong')).toHaveText(String(PRIMARY_MATH_TOPIC_COUNT));
  await page.getByRole('link', { name: title }).first().click();
  await expect(page).toHaveURL(/#\/topic\/primary-fraction-comparison-different-denominators$/);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
});

test('2/3 与 3/5 分三步通过最小公分母 15 得到大于关系', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicPath);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  const progress = page.getByRole('slider', { name: '讲解进度' });
  await expect(page.getByTestId(liveStatus)).toContainText('分母 3 的倍数依次为 3 · 6 · 9 · 12 · 15');
  expect(await page.getByRole('img', { name: /异分母真分数通分比较图/ }).getAttribute('aria-label')).toContain('分母 5 的倍数依次为 5 · 10 · 15');
  await progress.fill('0.5');
  await expect(page.getByTestId('fraction-comparison-different-denominators-formula')).toContainText('2/3 = 10/15；3/5 = 9/15');
  await expect(page.getByTestId(liveStatus)).toContainText('3×5=15，5×3=15');
  await progress.fill('1');
  await expect(page.getByTestId('fraction-comparison-different-denominators-formula')).toContainText('2/3 > 3/5；10/15 > 9/15');
  await expect(page.getByTestId(liveStatus)).toContainText('2/3 > 3/5；10/15 > 9/15');
});

test('交换两组分数顺序后通分数值与比较符号同步反向', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicPath);
  await page.getByRole('slider', { name: '第一分母 b' }).fill('5');
  await page.getByRole('slider', { name: '第一分子 a' }).fill('3');
  await page.getByRole('slider', { name: '第二分子 c' }).fill('2');
  await page.getByRole('slider', { name: '第二分母 d' }).fill('3');
  await page.getByRole('slider', { name: '讲解进度' }).fill('1');
  await expect(page.getByTestId('fraction-comparison-different-denominators-formula')).toContainText('3/5 < 2/3；9/15 < 10/15');
});

test('拒绝相同分母，且 320px 窄屏可完成比较练习', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(topicPath);
  await page.getByRole('slider', { name: '第二分母 d' }).fill('3');
  await expect(page.locator('.animation-loading')).toContainText('两个分母各在 2 到 10 之间且不同');
  await expect(page.getByRole('button', { name: '播放动画' })).toBeDisabled();
  await page.reload();
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
  const answer = page.getByRole('textbox', { name: '练习答案' }).first();
  await answer.fill('>');
  await page.getByRole('button', { name: '检查答案' }).first().click();
  await expect(page.getByText('答对了')).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
  await page.reload();
  await expect(page).toHaveURL(new RegExp(`${topicPath}$`));
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
});
