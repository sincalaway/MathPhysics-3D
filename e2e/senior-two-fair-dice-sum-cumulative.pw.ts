import { expect, test, type Locator, type Page } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const topicUrl = '/#/topic/senior-two-fair-dice-sum-cumulative';
const readout = (page: Page) => page.locator('.fair-two-dice-cdf-readout');

async function tabUntilFocused(page: Page, target: Locator): Promise<void> {
  for (let index = 0; index < 141; index += 1) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('两枚公平骰点数和CDF动画区域不可达');
}

test('首页统计为120 条主题和36 条高中数学，新CDF主题保持草稿', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '高中数学首批' }).locator('strong')).toHaveText('53');
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: '两枚公平六面骰点数和的累积分布函数', level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(page.locator('.topic-title-row p')).toContainText('右连续阶梯形状');
});

test('CDF动画枚举36个有序结果并核对阈值2至12的11个累计计数', async ({ page }) => {
  await page.goto(topicUrl);
  const stage = page.getByTestId('fair-two-dice-cdf-stage');
  await expect(stage.locator('g[data-pair]')).toHaveCount(36);
  await expect(stage.locator('g[data-cdf-point]')).toHaveCount(11);
  const pairIds = await stage.locator('g[data-pair]').evaluateAll((elements) => elements.map((element) => element.getAttribute('data-pair')));
  expect(new Set(pairIds).size).toBe(36);
  const expected = [
    [2, 1, '1/36'], [3, 3, '1/12'], [4, 6, '1/6'], [5, 10, '5/18'], [6, 15, '5/12'],
    [7, 21, '7/12'], [8, 26, '13/18'], [9, 30, '5/6'], [10, 33, '11/12'], [11, 35, '35/36'], [12, 36, '1'],
  ] as const;
  for (const [threshold, count, probability] of expected) {
    const point = stage.locator(`g[data-cdf-point="${threshold}"]`);
    await expect(point).toHaveAttribute('data-cumulative-count', String(count));
    await expect(point).toHaveAttribute('data-probability', probability);
  }
  await expect(stage.locator('[data-testid="cdf-staircase-path"]')).toBeVisible();
  await expect(stage.getByRole('img')).toHaveAttribute('aria-label', expect.stringContaining('F(x)=P(S≤x)'));
  await expect(readout(page)).toContainText('F(x) = P(S ≤ x)');
});

test('Home与End展示CDF累计阈值，终点覆盖36个有序结果', async ({ page }) => {
  await page.goto(topicUrl);
  const progress = page.getByRole('slider', { name: '动画进度' });
  const stage = page.getByTestId('fair-two-dice-cdf-stage');
  const visual = page.getByRole('img', { name: /两枚相互独立的公平六面骰点数和 S 的离散累积分布函数/ });
  await progress.focus();
  await progress.press('Home');
  await expect(stage).toHaveAttribute('data-completed-threshold-count', '0');
  await expect(stage).toHaveAttribute('data-current-cumulative-count', '1');
  await expect(stage.locator('g[data-pair][data-included="true"]')).toHaveCount(1);
  await expect(visual).toHaveAttribute('aria-label', expect.stringContaining('当前阈值 x=2，累计 1/36 个结果，F(x)=1/36'));
  await progress.press('End');
  await expect(stage).toHaveAttribute('data-completed-threshold-count', '11');
  await expect(stage).toHaveAttribute('data-current-cumulative-count', '36');
  await expect(stage.locator('g[data-pair][data-included="true"]')).toHaveCount(36);
  await expect(visual).toHaveAttribute('aria-label', expect.stringContaining('当前阈值 x=12，累计 36/36 个结果，F(x)=1'));
});

test('320px窄屏无页面级横溢出，动画舞台可聚焦并由方向键横向查看', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto(topicUrl);
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
  const stage = page.getByRole('region', { name: /两枚公平六面骰点数和累积分布函数动画/ });
  await tabUntilFocused(page, stage);
  await expect(stage).toBeFocused();
  await expect(stage).toHaveCSS('outline-style', 'solid');
  const dimensions = await stage.evaluate((element) => ({ clientWidth: element.clientWidth, scrollWidth: element.scrollWidth }));
  expect(dimensions.scrollWidth).toBeGreaterThan(dimensions.clientWidth);
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
  await page.keyboard.press('ArrowLeft');
  await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBe(0);
});

test('播放暂停与重置可用，练习正确识别点数和不超过8的累积概率', async ({ page }) => {
  await page.goto(topicUrl);
  await page.getByRole('button', { name: '播放动画' }).click();
  await expect(page.getByRole('button', { name: '暂停动画' })).toBeVisible();
  await page.getByRole('button', { name: '暂停动画' }).click();
  await expect(page.getByRole('button', { name: '播放动画' })).toBeVisible();
  await page.getByRole('button', { name: '重置动画和参数' }).click();
  await expect(page.getByRole('slider', { name: '动画进度' })).toHaveValue('0');
  const answer = page.getByRole('textbox', { name: '练习答案' });
  await answer.fill('13/18');
  await page.getByRole('button', { name: '检查答案' }).click();
  await expect(page.getByText('答对了')).toBeVisible();
});
