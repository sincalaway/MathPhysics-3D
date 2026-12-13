import { expect, test, type Page } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const topicUrl = '/#/topic/senior-hypergeometric-urn-red-count';
const stageFor = (page: Page) => page.getByTestId('hypergeometric-urn-stage');

test('首页计数、超几何主题、草稿状态与来源可见', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '高中数学首批' }).locator('strong')).toHaveText('53');
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: '无放回抽球中红球数的超几何分布', level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(page.getByText('OpenStax Introductory Statistics 2e · 4.5 Hypergeometric Distribution')).toBeVisible();
  await expect(page.getByText('Penn State STAT 414 · Lesson 7: Discrete Random Variables')).toBeVisible();
});

test('十个无序球对按 X=0、1、2 分组，概率分别为1/10、6/10、3/10', async ({ page }) => {
  await page.goto(topicUrl);
  const stage = stageFor(page);
  await expect(stage.locator('g[data-urn-outcome]')).toHaveCount(10);
  await expect(stage.locator('g[data-distribution-value]')).toHaveCount(3);
  for (const [value, count, probability] of [[0, '1', '1/10'], [1, '6', '6/10'], [2, '3', '3/10']] as const) {
    const group = stage.locator(`g[data-distribution-value="${value}"]`);
    await expect(group).toHaveAttribute('data-favorable-count', count);
    await expect(group).toHaveAttribute('data-probability', probability);
  }
  await expect(stage).toContainText('C(3,x)C(2,2−x) / C(5,2)');
  await expect(stage).toContainText('1/10 + 6/10 + 3/10 = 10/10 = 1');
});

test('进度可遍历首尾球对，播放暂停、重置与练习均可用', async ({ page }) => {
  await page.goto(topicUrl);
  const stage = stageFor(page);
  const progress = page.getByRole('slider', { name: '动画进度' });
  await progress.press('Home');
  await expect(stage).toHaveAttribute('data-current-pair', 'R1-R2');
  await expect(stage).toHaveAttribute('data-current-value', '2');
  await progress.press('End');
  await expect(stage).toHaveAttribute('data-current-pair', 'B1-B2');
  await expect(stage).toHaveAttribute('data-current-value', '0');
  await page.getByRole('button', { name: '播放动画' }).click();
  await expect(page.getByRole('button', { name: '暂停动画' })).toBeVisible();
  await page.getByRole('button', { name: '暂停动画' }).click();
  await page.getByRole('button', { name: '重置动画和参数' }).click();
  await expect(progress).toHaveValue('0');
  await page.getByRole('textbox', { name: '练习答案' }).fill('3/10');
  await page.getByRole('button', { name: '检查答案' }).click();
  await expect(page.getByText('答对了')).toBeVisible();
});

test('320px窄屏无页面横向溢出，专属动画舞台可用方向键滚动', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto(topicUrl);
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
  const stage = page.getByRole('region', { name: /无放回抽球红球数超几何分布动画/ });
  await stage.focus();
  const dimensions = await stage.evaluate((element) => ({ clientWidth: element.clientWidth, scrollWidth: element.scrollWidth }));
  expect(dimensions.scrollWidth).toBeGreaterThan(dimensions.clientWidth);
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
});
