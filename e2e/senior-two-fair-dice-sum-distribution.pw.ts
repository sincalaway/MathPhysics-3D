import { expect, test, type Locator, type Page } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const topicUrl = '/#/topic/senior-two-fair-dice-sum-distribution';
const readout = (page: Page) => page.locator('.fair-two-dice-sum-readout');

async function tabUntilFocused(page: Page, target: Locator): Promise<void> {
  for (let index = 0; index < 141; index += 1) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('两枚公平骰点数和动画区域不可达');
}

test('首页统计为 124 条主题和 40 条高中数学，新主题标为草稿', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '高中数学首批' }).locator('strong')).toHaveText('54');
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: '两枚公平六面骰点数和的离散概率分布', level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(page.locator('.topic-title-row p')).toContainText('36 个等可能有序结果');
});

test('枚举36个互异有序对并核对和2至12的精确概率质量', async ({ page }) => {
  await page.goto(topicUrl);
  const stage = page.getByTestId('fair-two-dice-sum-stage');
  await expect(stage.locator('g[data-pair]')).toHaveCount(36);
  await expect(stage.locator('g[data-distribution-sum]')).toHaveCount(11);
  const pairIds = await stage.locator('g[data-pair]').evaluateAll((elements) => elements.map((element) => element.getAttribute('data-pair')));
  expect(new Set(pairIds).size).toBe(36);
  const expected = [
    [2, 1, '1/36'], [3, 2, '1/18'], [4, 3, '1/12'], [5, 4, '1/9'], [6, 5, '5/36'],
    [7, 6, '1/6'], [8, 5, '5/36'], [9, 4, '1/9'], [10, 3, '1/12'], [11, 2, '1/18'], [12, 1, '1/36'],
  ] as const;
  for (const [sum, count, probability] of expected) {
    const bar = stage.locator(`g[data-distribution-sum="${sum}"]`);
    await expect(bar).toHaveAttribute('data-favorable-count', String(count));
    await expect(bar).toHaveAttribute('data-probability', probability);
  }
  await expect(readout(page)).toContainText('|Ω| = 6 × 6 = 36');
  await expect(stage.getByRole('img')).toHaveAttribute('aria-label', expect.stringContaining('概率总和为 1'));
});

test('Home 与 End 逐类显示 11 种和，最终覆盖全部36个有序结果', async ({ page }) => {
  await page.goto(topicUrl);
  const progress = page.getByRole('slider', { name: '动画进度' });
  const stage = page.getByTestId('fair-two-dice-sum-stage');
  const visual = page.getByRole('img', { name: /两枚相互独立的公平六面骰点数和 X 的离散概率分布/ });
  await progress.focus();
  await progress.press('Home');
  await expect(stage).toHaveAttribute('data-completed-count', '0');
  await expect(stage).toHaveAttribute('data-completed-pair-count', '0');
  await expect(visual).toHaveAttribute('aria-label', expect.stringContaining('当前正在归类点数和 2'));
  await progress.press('End');
  await expect(stage).toHaveAttribute('data-completed-count', '11');
  await expect(stage).toHaveAttribute('data-completed-pair-count', '36');
  await expect(stage.locator('g[data-distribution-sum][data-completed="true"]')).toHaveCount(11);
  await expect(visual).toHaveAttribute('aria-label', expect.stringContaining('概率总和为 1'));
});

test('320px 窄屏无页面级横溢出，动画舞台可聚焦并由方向键横向查看', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto(topicUrl);
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
  const derivation = await page.locator('.derivation-card').evaluate((element) => ({ clientWidth: element.clientWidth, scrollWidth: element.scrollWidth }));
  expect(derivation.scrollWidth).toBeLessThanOrEqual(derivation.clientWidth);
  const stage = page.getByRole('region', { name: /两枚公平六面骰点数和分布动画/ });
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

test('播放暂停和重置可用，练习正确识别和为9的概率', async ({ page }) => {
  await page.goto(topicUrl);
  await page.getByRole('button', { name: '播放动画' }).click();
  await expect(page.getByRole('button', { name: '暂停动画' })).toBeVisible();
  await page.getByRole('button', { name: '暂停动画' }).click();
  await expect(page.getByRole('button', { name: '播放动画' })).toBeVisible();
  await page.getByRole('button', { name: '重置动画和参数' }).click();
  await expect(page.getByRole('slider', { name: '动画进度' })).toHaveValue('0');
  const answer = page.getByRole('textbox', { name: '练习答案' });
  await answer.fill('1/9');
  await page.getByRole('button', { name: '检查答案' }).click();
  await expect(page.getByText('答对了')).toBeVisible();
});
