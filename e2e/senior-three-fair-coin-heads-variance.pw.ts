import { expect, test } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const topicUrl = '/#/topic/senior-three-fair-coin-heads-variance';

test('首页统计为120个主题和36个高中数学专题，新主题保持草稿', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '高中数学首批' }).locator('strong')).toHaveText('53');
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: '三次独立公平抛硬币正面次数的理论方差与标准差', level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(page.getByText(/固定模型 n=3、p=1\/2/)).toBeVisible();
  await expect(page.getByText('OpenStax Introductory Statistics 2e · 4.2 Mean or Expected Value and Standard Deviation')).toBeVisible();
  await expect(page.getByText('OpenStax Introductory Statistics 2e · 4.3 Binomial Distribution')).toBeVisible();
});

test('动画列出八个序列、四组概率与平方离差贡献并得到 3/4 和 √3/2', async ({ page }) => {
  await page.goto(topicUrl);
  const stage = page.getByTestId('three-fair-coin-variance-stage');
  await expect(stage.locator('g[data-coin-outcome]')).toHaveCount(8);
  const expected = [
    ['0', '1', '1/8', '9/32'],
    ['1', '3', '3/8', '3/32'],
    ['2', '3', '3/8', '3/32'],
    ['3', '1', '1/8', '9/32'],
  ] as const;
  for (const [value, count, probability, contribution] of expected) {
    const group = stage.locator(`g[data-variance-heads="${value}"]`);
    await expect(group).toHaveAttribute('data-favorable-count', count);
    await expect(group).toHaveAttribute('data-probability', probability);
    await expect(group).toHaveAttribute('data-raw-variance-contribution', contribution);
  }
  await expect(stage).toContainText('理论均值 E(X)=3/2=1.5（非单次取值）');
  await expect(stage.getByRole('img')).toHaveAttribute('aria-label', expect.stringContaining('24/32=3/4=0.75'));
  await expect(stage).toContainText('σₓ = √(3/4) = √3/2 ≈ 0.8660');
  await expect(stage.getByRole('img')).toHaveAttribute('aria-label', expect.stringContaining('3×1/2×1/2=3/4'));
});

test('Home、End 与中点进度逐项更新平方离差贡献', async ({ page }) => {
  await page.goto(topicUrl);
  const progress = page.getByRole('slider', { name: '动画进度' });
  const stage = page.getByTestId('three-fair-coin-variance-stage');
  await progress.focus();
  await progress.press('Home');
  await expect(stage).toHaveAttribute('data-completed-contribution-count', '0');
  await expect(stage).toHaveAttribute('data-current-heads-count', '0');
  for (let index = 0; index < 50; index += 1) await progress.press('ArrowRight');
  await expect(stage).toHaveAttribute('data-completed-contribution-count', '2');
  await expect(stage).toHaveAttribute('data-cumulative-variance-numerator', '12');
  await expect(stage).toHaveAttribute('data-current-heads-count', '2');
  await progress.press('End');
  await expect(stage).toHaveAttribute('data-completed-contribution-count', '4');
  await expect(stage).toHaveAttribute('data-cumulative-variance-numerator', '24');
  await expect(stage).toHaveAttribute('data-final-variance', '0.75');
});

test('320px 窄屏无页面横溢出，动画舞台可聚焦并由方向键横向查看', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto(topicUrl);
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
  const stage = page.getByRole('region', { name: /三次公平抛硬币正面次数方差与标准差动画/ });
  await stage.focus();
  await expect(stage).toBeFocused();
  const dimensions = await stage.evaluate((element) => ({ clientWidth: element.clientWidth, scrollWidth: element.scrollWidth }));
  expect(dimensions.scrollWidth).toBeGreaterThan(dimensions.clientWidth);
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
  await page.keyboard.press('ArrowLeft');
  await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBe(0);
});

test('播放暂停、重置与方差、标准差、贡献和概率和练习均可使用', async ({ page }) => {
  await page.goto(topicUrl);
  await page.getByRole('button', { name: '播放动画' }).click();
  await expect(page.getByRole('button', { name: '暂停动画' })).toBeVisible();
  await page.getByRole('button', { name: '暂停动画' }).click();
  await expect(page.getByRole('button', { name: '播放动画' })).toBeVisible();
  await page.getByRole('button', { name: '重置动画和参数' }).click();
  await expect(page.getByRole('slider', { name: '动画进度' })).toHaveValue('0');
  const answers = ['3/4', '√3/2', '9/32', '1'];
  for (const [index, answer] of answers.entries()) {
    await page.getByRole('textbox', { name: '练习答案' }).nth(index).fill(answer);
    await page.getByRole('button', { name: '检查答案' }).nth(index).click();
    await expect(page.getByText('答对了').nth(index)).toBeVisible();
  }
});
