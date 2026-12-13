import { expect, test, type Locator, type Page } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const topicUrl = '/#/topic/senior-classical-probability-die';
const readout = (page: Page) => page.locator('.classical-probability-readout');

async function tabUntilFocused(page: Page, target: Locator): Promise<void> {
  for (let index = 0; index < 120; index += 1) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('公平六面骰概率动画区域不可达');
}

test('首页计数更新到 96 条，概率主题可打开且明确为草稿', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: '古典概型：公平六面骰的事件概率', level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
});

test('默认阈值 5 显示六个等可能结果、事件 {5,6} 与 2/6=1/3', async ({ page }) => {
  await page.goto(topicUrl);
  await expect(readout(page)).toContainText('样本空间 Ω');
  await expect(readout(page)).toContainText('{5, 6}');
  await expect(readout(page)).toContainText('2 / 6');
  await expect(readout(page)).toContainText('2/6 = 1/3');
  await expect(page.getByRole('img', { name: /2 个有利结果共 6 个等可能结果，概率 2\/6 = 1\/3/ })).toBeVisible();
  await expect(page.locator('.classical-probability-face[data-favorable="true"]')).toHaveCount(2);
});

test('阈值 k=1 与 k=6 分别得到必然事件和一个有利结果', async ({ page }) => {
  await page.goto(topicUrl);
  const threshold = page.getByRole('slider', { name: '事件阈值 k（点数 ≥ k）' });
  await threshold.fill('1');
  await expect(readout(page)).toContainText('6 / 6');
  await expect(readout(page)).toContainText('6/6 = 1/1');
  await expect(page.locator('.classical-probability-face[data-favorable="true"]')).toHaveCount(6);
  await threshold.fill('6');
  await expect(readout(page)).toContainText('{6}');
  await expect(readout(page)).toContainText('1 / 6');
  await expect(page.locator('.classical-probability-face[data-favorable="true"]')).toHaveCount(1);
});

test('阈值 4 的读数、逐结果进度、播放暂停及重置均有效', async ({ page }) => {
  await page.goto(topicUrl);
  await page.getByRole('slider', { name: '事件阈值 k（点数 ≥ k）' }).fill('4');
  await expect(readout(page)).toContainText('{4, 5, 6}');
  await expect(readout(page)).toContainText('3/6 = 1/2');
  const progress = page.getByRole('slider', { name: '动画进度' });
  const illustration = page.locator('svg.senior-svg');
  await progress.fill('0');
  await expect(illustration).toHaveAttribute('aria-label', expect.stringContaining('当前进度正在核查结果 1'));
  await progress.fill('1');
  await expect(illustration).toHaveAttribute('aria-label', expect.stringContaining('当前进度正在核查结果 6'));
  await page.getByRole('button', { name: '播放动画' }).click();
  await expect(page.getByRole('button', { name: '暂停动画' })).toBeVisible();
  await page.getByRole('button', { name: '重置动画和参数' }).click();
  await expect(page.getByRole('slider', { name: '事件阈值 k（点数 ≥ k）' })).toHaveValue('5');
});

test('窄屏无页面级横溢出，动画区可聚焦并用方向键滚动', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto(topicUrl);
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
  const stage = page.getByRole('region', { name: /公平六面骰概率动画/ });
  await tabUntilFocused(page, stage);
  await expect(stage).toBeFocused();
  expect(await stage.evaluate((element) => element.scrollWidth)).toBeGreaterThan(await stage.evaluate((element) => element.clientWidth));
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
});

test('练习可按最简分数作答', async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 820 });
  await page.goto(topicUrl);
  const answer = page.getByRole('textbox', { name: '练习答案' });
  await answer.fill('1/2');
  await page.getByRole('button', { name: '检查答案' }).click();
  await expect(page.getByText('答对了')).toBeVisible();
});
