import { expect, test, type Page } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const topicUrl = '/#/topic/senior-negative-binomial-second-head';
const stageFor = (page: Page) => page.getByTestId('negative-binomial-second-head-stage');

test('首页计数、第二次正面负二项主题、草稿状态与来源可见', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '高中数学首批' }).locator('strong')).toHaveText('53');
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: '公平硬币第二次出现正面的试验次数：负二项分布', level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(page.getByText('Penn State STAT 414 · Lesson 11: Geometric and Negative Binomial Distributions')).toBeVisible();
  await expect(page.getByText('Siegrist · 11.4 The Negative Binomial Distribution（LibreTexts）')).toBeVisible();
});

test('n=2至7的点概率、累计概率与未截断的N>7尾部准确', async ({ page }) => {
  await page.goto(topicUrl);
  const stage = stageFor(page);
  await expect(stage.locator('g[data-negative-binomial-n]')).toHaveCount(6);
  for (const [n, probability, cumulative, tail, paths] of [
    [2, '1/4', '1/4', '3/4', '1'],
    [3, '1/4', '1/2', '1/2', '2'],
    [4, '3/16', '11/16', '5/16', '3'],
    [5, '1/8', '13/16', '3/16', '4'],
    [6, '5/64', '57/64', '7/64', '5'],
    [7, '3/64', '15/16', '1/16', '6'],
  ] as const) {
    const point = stage.locator(`g[data-negative-binomial-n="${n}"]`);
    await expect(point).toHaveAttribute('data-probability', probability);
    await expect(point).toHaveAttribute('data-cumulative', cumulative);
    await expect(point).toHaveAttribute('data-tail', tail);
    await expect(point).toHaveAttribute('data-path-count', paths);
  }
  await expect(stage.getByTestId('negative-binomial-tail-bucket')).toHaveAttribute('data-tail-probability', '1/16');
  await expect(stage).toContainText('n=2…7 共 15/16');
  await expect(stage).toContainText('N>7 的剩余尾部 = 1/16；总和 = 1');
});

test('当前n列出所有末次正面且恰有一个前置正面的路径，播放暂停和重置可用', async ({ page }) => {
  await page.goto(topicUrl);
  const stage = stageFor(page);
  const progress = page.getByRole('slider', { name: '动画进度' });
  await progress.press('Home');
  await expect(stage).toHaveAttribute('data-current-n', '2');
  await progress.press('End');
  await expect(stage).toHaveAttribute('data-current-n', '7');
  await expect(stage).toHaveAttribute('data-current-path-count', '6');
  const paths = stage.getByTestId('negative-binomial-current-paths').locator('g[data-event-path]');
  await expect(paths).toHaveCount(6);
  expect(await paths.evaluateAll((elements) => elements.map((element) => element.getAttribute('data-event-path')))).toEqual([
    'HTTTTTH', 'THTTTTH', 'TTHTTTH', 'TTTHTTH', 'TTTTHTH', 'TTTTTHH',
  ]);
  await page.getByRole('button', { name: '播放动画' }).click();
  await expect(page.getByRole('button', { name: '暂停动画' })).toBeVisible();
  await page.getByRole('button', { name: '暂停动画' }).click();
  await page.getByRole('button', { name: '重置动画和参数' }).click();
  await expect(progress).toHaveValue('0');
  await expect(stage).toHaveAttribute('data-current-n', '2');
});

test('练习验证前4次中正面不超过一次的尾概率5/16', async ({ page }) => {
  await page.goto(topicUrl);
  await page.getByRole('textbox', { name: '练习答案' }).fill('5/16');
  await page.getByRole('button', { name: '检查答案' }).click();
  await expect(page.getByText('答对了')).toBeVisible();
  await expect(page.getByText(/前4次中只能有0个或1个正面/)).toBeVisible();
});

test('320px窄屏页面无横向溢出，负二项动画舞台可用方向键横向浏览', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto(topicUrl);
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
  const stage = page.getByRole('region', { name: /公平硬币第二次正面等待时间负二项分布动画/ });
  await stage.focus();
  const dimensions = await stage.evaluate((element) => ({ clientWidth: element.clientWidth, scrollWidth: element.scrollWidth }));
  expect(dimensions.scrollWidth).toBeGreaterThan(dimensions.clientWidth);
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
});
