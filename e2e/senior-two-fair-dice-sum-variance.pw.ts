import { expect, test, type Locator, type Page } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const topicUrl = '/#/topic/senior-two-fair-dice-sum-variance';
const readout = (page: Page) => page.getByTestId('fair-two-dice-variance-readout');

async function tabUntilFocused(page: Page, target: Locator): Promise<void> {
  for (let index = 0; index < 141; index += 1) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('两枚公平六面骰点数和方差动画区域不可达');
}

test('首页统计为120 条主题和36 条高中数学，新两骰和方差主题保持草稿', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '高中数学首批' }).locator('strong')).toHaveText('53');
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: '两枚公平六面骰点数和的方差与标准差', level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(page.locator('.topic-title-row p')).toContainText('Var(S)=35/6');
  await expect(page.locator('.katex')).toContainText('35');
});

test('动画显示36个有序结果及11项平方偏差贡献，包含s=7的0贡献', async ({ page }) => {
  await page.goto(topicUrl);
  const stage = page.getByTestId('fair-two-dice-variance-stage');
  await expect(stage.locator('g[data-pair]')).toHaveCount(36);
  await expect(stage.locator('g[data-contribution-sum]')).toHaveCount(11);
  const pairs = await stage.locator('g[data-pair]').evaluateAll((elements) => elements.map((element) => element.getAttribute('data-pair')));
  expect(new Set(pairs).size).toBe(36);
  const expected = [
    [2, '25/36', '25/36', '25'], [3, '32/36', '8/9', '32'], [4, '27/36', '3/4', '27'],
    [5, '16/36', '4/9', '16'], [6, '5/36', '5/36', '5'], [7, '0/36', '0', '0'],
    [8, '5/36', '5/36', '5'], [9, '16/36', '4/9', '16'], [10, '27/36', '3/4', '27'],
    [11, '32/36', '8/9', '32'], [12, '25/36', '25/36', '25'],
  ] as const;
  for (const [sum, raw, reduced, numerator] of expected) {
    const item = stage.locator(`g[data-contribution-sum="${sum}"]`);
    await expect(item).toHaveAttribute('data-raw-contribution', raw);
    await expect(item).toHaveAttribute('data-contribution', reduced);
    await expect(item).toHaveAttribute('data-contribution-numerator', numerator);
  }
  await expect(stage.locator('g[data-contribution-sum="7"]')).toHaveAttribute('data-contribution', '0');
  await expect(stage.getByRole('img')).toHaveAttribute('aria-label', expect.stringContaining('总和210/36=35/6'));
  await expect(readout(page)).toContainText('Var(S) = Σₛ (s−7)²P(S=s)');
});

test('Home、End及中途进度逐项累计平方偏差贡献', async ({ page }) => {
  await page.goto(topicUrl);
  const progress = page.getByRole('slider', { name: '动画进度' });
  const stage = page.getByTestId('fair-two-dice-variance-stage');
  await progress.focus();
  await progress.press('Home');
  await expect(stage).toHaveAttribute('data-completed-contribution-count', '0');
  await expect(stage).toHaveAttribute('data-cumulative-contribution-numerator', '0');
  await expect(stage).toHaveAttribute('data-current-sum', '2');
  for (let index = 0; index < 50; index += 1) await progress.press('ArrowRight');
  await expect(stage).toHaveAttribute('data-completed-contribution-count', '5');
  await expect(stage).toHaveAttribute('data-cumulative-contribution-numerator', '105');
  await expect(stage).toHaveAttribute('data-current-sum', '7');
  await expect(readout(page)).toContainText('105/36 = 35/12');
  await progress.press('End');
  await expect(stage).toHaveAttribute('data-completed-contribution-count', '11');
  await expect(stage).toHaveAttribute('data-cumulative-contribution-numerator', '210');
  await expect(stage.locator('g[data-pair][data-included="true"]')).toHaveCount(36);
  await expect(readout(page)).toContainText('210/36 = 35/6');
});

test('320px窄屏无页面级横溢出，动画区域可聚焦并由方向键横向查看', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto(topicUrl);
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
  const stage = page.getByRole('region', { name: /两枚公平六面骰点数和方差动画/ });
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

test('播放暂停与重置有效，主题练习接受方差35/6', async ({ page }) => {
  await page.goto(topicUrl);
  await page.getByRole('button', { name: '播放动画' }).click();
  await expect(page.getByRole('button', { name: '暂停动画' })).toBeVisible();
  await page.getByRole('button', { name: '暂停动画' }).click();
  await expect(page.getByRole('button', { name: '播放动画' })).toBeVisible();
  await page.getByRole('button', { name: '重置动画和参数' }).click();
  await expect(page.getByRole('slider', { name: '动画进度' })).toHaveValue('0');
  await page.getByRole('textbox', { name: '练习答案' }).fill('35/6');
  await page.getByRole('button', { name: '检查答案' }).click();
  await expect(page.getByText('答对了')).toBeVisible();
});
