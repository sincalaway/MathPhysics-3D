import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const topicUrl = '/#/topic/senior-three-fair-coin-heads-cumulative';

test('首页计数更新为120个主题、36个高中数学专题，新 CDF 条目保持草稿', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '高中数学首批' }).locator('strong')).toHaveText('53');
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: '三次独立公平抛硬币正面次数的累积分布函数', level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(page.getByText(/固定模型 n=3、p=1\/2/)).toBeVisible();
  await expect(page.getByText('Penn State STAT 414 · Lesson 7, §7.3 The Cumulative Distribution Function (CDF)')).toBeVisible();
  await expect(page.getByText('OpenStax Introductory Statistics 2e · Chapter Review, Chapter 5')).toBeVisible();
});

test('动画展示八个序列、完整四次 CDF 跳跃与五个分段值', async ({ page }) => {
  await page.goto(topicUrl);
  const stage = page.getByTestId('three-fair-coin-cdf-stage');
  await expect(stage.locator('g[data-coin-sequence]')).toHaveCount(8);
  await expect(stage.locator('g[data-cdf-heads]')).toHaveCount(4);
  const expected = [
    ['0', '1', '1/8'],
    ['1', '4', '1/2'],
    ['2', '7', '7/8'],
    ['3', '8', '1'],
  ] as const;
  for (const [heads, count, probability] of expected) {
    const group = stage.locator(`g[data-cdf-heads="${heads}"]`);
    await expect(group).toHaveAttribute('data-cumulative-count', count);
    await expect(group).toHaveAttribute('data-cumulative-probability', probability);
  }
  await expect(stage.getByRole('img')).toHaveAttribute('aria-label', expect.stringContaining('x<0：F(x)=0（累计0/8）'));
  await expect(stage.getByRole('img')).toHaveAttribute('aria-label', expect.stringContaining('0≤x<1：F(x)=1/8（累计1/8）'));
  await expect(stage.getByRole('img')).toHaveAttribute('aria-label', expect.stringContaining('1≤x<2：F(x)=1/2（累计4/8）'));
  await expect(stage.getByRole('img')).toHaveAttribute('aria-label', expect.stringContaining('2≤x<3：F(x)=7/8（累计7/8）'));
  await expect(stage.getByRole('img')).toHaveAttribute('aria-label', expect.stringContaining('x≥3：F(x)=1（累计8/8）'));
});

test('Home、End 与进度中点让累计阈值和序列高亮同步变化', async ({ page }) => {
  await page.goto(topicUrl);
  const progress = page.getByRole('slider', { name: '动画进度' });
  const stage = page.getByTestId('three-fair-coin-cdf-stage');
  await progress.focus();
  await progress.press('Home');
  await expect(stage).toHaveAttribute('data-current-interval', 'x<0');
  await expect(stage.locator('g[data-coin-sequence][data-included="true"]')).toHaveCount(0);
  for (let index = 0; index < 50; index += 1) await progress.press('ArrowRight');
  await expect(stage).toHaveAttribute('data-current-interval', '1≤x<2');
  await expect(stage).toHaveAttribute('data-current-cumulative-count', '4');
  await expect(stage.locator('g[data-coin-sequence][data-included="true"]')).toHaveCount(4);
  await progress.press('End');
  await expect(stage).toHaveAttribute('data-current-interval', 'x≥3');
  await expect(stage).toHaveAttribute('data-current-cumulative-count', '8');
  await expect(stage.locator('g[data-coin-sequence][data-included="true"]')).toHaveCount(8);
});

test('320px 窄屏无页面横溢出，动画舞台可聚焦并由方向键横向查看', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto(topicUrl);
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
  const stage = page.getByRole('region', { name: /三次公平抛硬币正面次数累积分布函数动画/ });
  await stage.focus();
  await expect(stage).toBeFocused();
  const dimensions = await stage.evaluate((element) => ({ clientWidth: element.clientWidth, scrollWidth: element.scrollWidth }));
  expect(dimensions.scrollWidth).toBeGreaterThan(dimensions.clientWidth);
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
  await page.keyboard.press('ArrowLeft');
  await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBe(0);
});

test('播放、暂停、重置和≤/严格小于练习均可使用', async ({ page }) => {
  await page.goto(topicUrl);
  await page.getByRole('button', { name: '播放动画' }).click();
  await expect(page.getByRole('button', { name: '暂停动画' })).toBeVisible();
  await page.getByRole('button', { name: '暂停动画' }).click();
  await expect(page.getByRole('button', { name: '播放动画' })).toBeVisible();
  await page.getByRole('button', { name: '重置动画和参数' }).click();
  await expect(page.getByRole('slider', { name: '动画进度' })).toHaveValue('0');
  const answers = ['7/8', '1/2'];
  for (const [index, answer] of answers.entries()) {
    await page.getByRole('textbox', { name: '练习答案' }).nth(index).fill(answer);
    await page.getByRole('button', { name: '检查答案' }).nth(index).click();
    await expect(page.getByText('答对了').nth(index)).toBeVisible();
  }
});
