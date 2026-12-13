import { expect, test, type Page } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const topicUrl = '/#/topic/senior-hypergeometric-urn-red-count-variance';
const stageFor = (page: Page) => page.getByTestId('hypergeometric-variance-stage');

test('首页计数、方差主题、草稿状态与数学来源可见', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '高中数学首批' }).locator('strong')).toHaveText('53');
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: '无放回抽球红球数的方差与标准差', level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(page.getByText('OpenStax Introductory Statistics 2e · 4.2 Mean or Expected Value and Standard Deviation')).toBeVisible();
  await expect(page.getByText('OpenStax Introductory Statistics 2e · 4.5 Hypergeometric Distribution')).toBeVisible();
});

test('十个等可能球对分成三组并展示平方离差方差项', async ({ page }) => {
  await page.goto(topicUrl);
  const stage = stageFor(page);
  await expect(stage.locator('g[data-urn-outcome]')).toHaveCount(10);
  await expect(stage.locator('g[data-variance-value]')).toHaveCount(3);
  for (const [value, count, probability, deviation, rawContribution, contribution] of [
    [0, '1', '1/10', '0 − 6/5 = −6/5', '36/250', '18/125'],
    [1, '6', '6/10', '1 − 6/5 = −1/5', '6/250', '3/125'],
    [2, '3', '3/10', '2 − 6/5 = 4/5', '48/250', '24/125'],
  ] as const) {
    const group = stage.locator(`g[data-variance-value="${value}"]`);
    await expect(group).toHaveAttribute('data-favorable-count', count);
    await expect(group).toHaveAttribute('data-probability', probability);
    await expect(group).toHaveAttribute('data-deviation', deviation);
    await expect(group).toHaveAttribute('data-raw-variance-contribution', rawContribution);
    await expect(group).toHaveAttribute('data-variance-contribution', contribution);
  }
  await expect(stage).toContainText('Var(X) = Σₓ (x − 6/5)²P(X=x)');
  await expect(stage).toContainText('90/250 = 9/25 = 0.36');
  await expect(stage).toContainText('σₓ = √(9/25) = 3/5 = 0.6');
  await expect(stage).toContainText('0.6 不是单次抽取结果');
});

test('进度、播放、重置与方差练习均能交互', async ({ page }) => {
  await page.goto(topicUrl);
  const stage = stageFor(page);
  const progress = page.getByRole('slider', { name: '动画进度' });
  await progress.press('Home');
  await expect(stage).toHaveAttribute('data-current-value', '0');
  await progress.press('End');
  await expect(stage).toHaveAttribute('data-current-value', '2');
  await expect(stage).toHaveAttribute('data-cumulative-variance-numerator', '90');
  await page.getByRole('button', { name: '播放动画' }).click();
  await expect(page.getByRole('button', { name: '暂停动画' })).toBeVisible();
  await page.getByRole('button', { name: '暂停动画' }).click();
  await page.getByRole('button', { name: '重置动画和参数' }).click();
  await expect(progress).toHaveValue('0');
  await page.getByRole('textbox', { name: '练习答案' }).fill('9/25');
  await page.getByRole('button', { name: '检查答案' }).click();
  await expect(page.getByText('答对了')).toBeVisible();
});

test('320px窄屏无页面横向溢出，方差动画舞台可由方向键横移', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto(topicUrl);
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
  const stage = page.getByRole('region', { name: /红球数方差与标准差动画/ });
  await stage.focus();
  const dimensions = await stage.evaluate((element) => ({ clientWidth: element.clientWidth, scrollWidth: element.scrollWidth }));
  expect(dimensions.scrollWidth).toBeGreaterThan(dimensions.clientWidth);
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
});
