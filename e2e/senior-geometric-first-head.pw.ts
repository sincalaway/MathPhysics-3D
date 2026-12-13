import { expect, test, type Page } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const topicUrl = '/#/topic/senior-geometric-first-head';
const stageFor = (page: Page) => page.getByTestId('geometric-first-head-stage');

test('首页计数、首次正面几何分布主题、草稿状态与来源可见', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '高中数学首批' }).locator('strong')).toHaveText('53');
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: '公平硬币首次出现正面所需抛掷次数的几何分布', level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(page.getByText('OpenStax Introductory Statistics 2e · 4.4 Geometric Distribution')).toBeVisible();
  await expect(page.getByText('Penn State STAT 414 · Lesson 11: Geometric and Negative Binomial Distributions')).toBeVisible();
});

test('六个首成功路径按几何级数递减，显示窗口后仍保留1/64尾部', async ({ page }) => {
  await page.goto(topicUrl);
  const stage = stageFor(page);
  await expect(stage.locator('g[data-geometric-k]')).toHaveCount(6);
  for (const [k, path, probability, cumulative, tail] of [
    [1, 'H', '1/2', '1/2', '1/2'],
    [2, 'TH', '1/4', '3/4', '1/4'],
    [3, 'TTH', '1/8', '7/8', '1/8'],
    [6, 'TTTTTH', '1/64', '63/64', '1/64'],
  ] as const) {
    const point = stage.locator(`g[data-geometric-k="${k}"]`);
    await expect(point).toHaveAttribute('data-event-path', path);
    await expect(point).toHaveAttribute('data-probability', probability);
    await expect(point).toHaveAttribute('data-cumulative', cumulative);
    await expect(point).toHaveAttribute('data-tail', tail);
  }
  await expect(stage.getByTestId('geometric-tail-bucket')).toHaveAttribute('data-tail-probability', '1/64');
  await expect(stage).toContainText('前六项 = 63/64');
  await expect(stage).toContainText('T>6 的剩余尾部 = 1/64；总和 = 1');
  await expect(stage.getByRole('img')).toHaveAttribute('aria-label', expect.stringContaining('P(T=k)=2 的负 k 次方'));
});

test('进度联动更新点、累计与尾概率，播放暂停及重置有效', async ({ page }) => {
  await page.goto(topicUrl);
  const stage = stageFor(page);
  const progress = page.getByRole('slider', { name: '动画进度' });
  await progress.press('Home');
  await expect(stage).toHaveAttribute('data-current-k', '1');
  for (let step = 0; step < 20; step += 1) await progress.press('ArrowRight');
  await expect(stage).toHaveAttribute('data-current-k', '2');
  await expect(stage).toHaveAttribute('data-current-cumulative', '3/4');
  await expect(stage).toHaveAttribute('data-current-tail', '1/4');
  await progress.press('End');
  await expect(stage).toHaveAttribute('data-current-k', '6');
  await page.getByRole('button', { name: '播放动画' }).click();
  await expect(page.getByRole('button', { name: '暂停动画' })).toBeVisible();
  await page.getByRole('button', { name: '暂停动画' }).click();
  await page.getByRole('button', { name: '重置动画和参数' }).click();
  await expect(progress).toHaveValue('0');
  await expect(stage).toHaveAttribute('data-current-k', '1');
});

test('练习验证前三次全为反面的尾概率1/8', async ({ page }) => {
  await page.goto(topicUrl);
  await page.getByRole('textbox', { name: '练习答案' }).fill('1/8');
  await page.getByRole('button', { name: '检查答案' }).click();
  await expect(page.getByText('答对了')).toBeVisible();
  await expect(page.getByText(/首次正面仍可能在第 4 次或更晚出现/)).toBeVisible();
});

test('320px窄屏页面无横向溢出，动画舞台可用方向键横向浏览', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto(topicUrl);
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
  const stage = page.getByRole('region', { name: /首次正面等待时间几何分布动画/ });
  await stage.focus();
  const dimensions = await stage.evaluate((element) => ({ clientWidth: element.clientWidth, scrollWidth: element.scrollWidth }));
  expect(dimensions.scrollWidth).toBeGreaterThan(dimensions.clientWidth);
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
});
