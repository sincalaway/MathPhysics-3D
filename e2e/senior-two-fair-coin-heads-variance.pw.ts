import { expect, test, type Locator, type Page } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const topicUrl = '/#/topic/senior-two-fair-coin-heads-variance';
const readout = (page: Page) => page.getByTestId('two-fair-coin-variance-readout');

async function tabUntilFocused(page: Page, target: Locator): Promise<void> {
  for (let index = 0; index < 141; index += 1) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('两次公平抛硬币方差动画区域不可由键盘到达');
}

test('首页统计为120个主题和36个高中数学专题，新主题保持草稿', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '高中数学首批' }).locator('strong')).toHaveText('53');
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: '两次独立公平抛硬币正面次数的方差与标准差', level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(page.locator('.topic-title-row p')).toContainText('n=2、p=1/2');
  await expect(page.getByText('OpenStax Introductory Statistics 2e · 4.3 Binomial Distribution')).toBeVisible();
});

test('动画列出四个有序结果、三组概率和 1/4、0、1/4 方差贡献', async ({ page }) => {
  await page.goto(topicUrl);
  const stage = page.getByTestId('two-fair-coin-variance-stage');
  await expect(stage.locator('g[data-coin-outcome]')).toHaveCount(4);
  const expected = [
    [0, 1, '1/4', '1/4'],
    [1, 2, '1/2', '0/4'],
    [2, 1, '1/4', '1/4'],
  ] as const;
  for (const [value, count, probability, contribution] of expected) {
    const group = stage.locator(`g[data-variance-heads="${value}"]`);
    await expect(group).toHaveAttribute('data-favorable-count', String(count));
    await expect(group).toHaveAttribute('data-probability', probability);
    await expect(group).toHaveAttribute('data-raw-variance-contribution', contribution);
  }
  await expect(readout(page)).toContainText('Var(X) = 2/4 = 1/2 = 0.5');
  await expect(readout(page)).toContainText('√2/2 ≈ 0.7071');
  await expect(stage.getByRole('img')).toHaveAttribute('aria-label', expect.stringContaining('Var(X)=1/2'));
});

test('Home、End 与中段进度逐项更新平方离差贡献', async ({ page }) => {
  await page.goto(topicUrl);
  const progress = page.getByRole('slider', { name: '动画进度' });
  const stage = page.getByTestId('two-fair-coin-variance-stage');
  await progress.focus();
  await progress.press('Home');
  await expect(stage).toHaveAttribute('data-completed-contribution-count', '0');
  await expect(stage).toHaveAttribute('data-current-heads-count', '0');
  for (let index = 0; index < 50; index += 1) await progress.press('ArrowRight');
  await expect(stage).toHaveAttribute('data-completed-contribution-count', '1');
  await expect(stage).toHaveAttribute('data-cumulative-variance-numerator', '1');
  await expect(stage).toHaveAttribute('data-current-heads-count', '1');
  await expect(readout(page)).toContainText('1/4');
  await progress.press('End');
  await expect(stage).toHaveAttribute('data-completed-contribution-count', '3');
  await expect(stage).toHaveAttribute('data-cumulative-variance-numerator', '2');
  await expect(readout(page)).toContainText('2/4 = 1/2');
});

test('320px 窄屏无页面横溢出，动画舞台可聚焦并由方向键横向查看', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto(topicUrl);
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
  const stage = page.getByRole('region', { name: /两次公平抛硬币正面次数方差与标准差动画/ });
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

test('播放暂停、重置与方差练习均可使用', async ({ page }) => {
  await page.goto(topicUrl);
  await page.getByRole('button', { name: '播放动画' }).click();
  await expect(page.getByRole('button', { name: '暂停动画' })).toBeVisible();
  await page.getByRole('button', { name: '暂停动画' }).click();
  await expect(page.getByRole('button', { name: '播放动画' })).toBeVisible();
  await page.getByRole('button', { name: '重置动画和参数' }).click();
  await expect(page.getByRole('slider', { name: '动画进度' })).toHaveValue('0');
  await page.getByRole('textbox', { name: '练习答案' }).fill('1/2');
  await page.getByRole('button', { name: '检查答案' }).click();
  await expect(page.getByText('答对了')).toBeVisible();
});
