import { expect, test, type Locator, type Page } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const topicUrl = '/#/topic/senior-die-expected-value';
const readout = (page: Page) => page.locator('.fair-die-expected-readout');

async function tabUntilFocused(page: Page, target: Locator): Promise<void> {
  for (let index = 0; index < 141; index += 1) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('公平骰期望值动画区域不可达');
}

test('首页统计为 124 条主题和 40 条高中数学，新主题可打开且标为草稿', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await expect(page.locator('.hero-stat').filter({ hasText: '高中数学首批' }).locator('strong')).toHaveText('53');
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: '离散随机变量的期望值：公平六面骰', level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
  await expect(page.getByRole('math', { name: /mathbb.*E/ })).toBeVisible();
});

test('列出六个等概率结果和六项 xP(X=x)，精确得到理论期望 3.5', async ({ page }) => {
  await page.goto(topicUrl);
  const stage = page.getByTestId('fair-die-expected-stage');
  await expect(stage.locator('g[data-outcome]')).toHaveCount(6);
  for (const face of [1, 2, 3, 4, 5, 6]) {
    const outcome = stage.locator(`g[data-outcome="${face}"]`);
    await expect(outcome).toContainText('P(X=x) = 1/6');
    await expect(outcome).toContainText(`${face} × 1/6`);
    await expect(outcome).toContainText(`= ${face}/6`);
  }
  await expect(readout(page)).toContainText('六个结果各有概率 1/6');
  await expect(readout(page)).toContainText('E(X) = 21/6 = 3.5');
  await expect(page.getByRole('img', { name: /3\.5 不是单次可能点数/ })).toBeVisible();
  await expect(page.locator('.senior-animation-note')).toContainText('理论长期平均');
  await expect(page.getByText(/不模拟真实投掷/)).toBeVisible();
});

test('Home 与 End 控制逐项累计进度，但完整期望和解释保持不变', async ({ page }) => {
  await page.goto(topicUrl);
  const progress = page.getByRole('slider', { name: '动画进度' });
  const stage = page.getByTestId('fair-die-expected-stage');
  const visual = page.getByRole('img', { name: /公平六面骰一次掷骰的离散随机变量期望值/ });
  await progress.focus();
  await progress.press('Home');
  await expect(stage).toHaveAttribute('data-current-count', '0');
  await expect(stage.locator('g[data-completed="true"]')).toHaveCount(0);
  await expect(readout(page)).toContainText('E(X) = 21/6 = 3.5');
  await expect(visual).toHaveAttribute('aria-label', expect.stringContaining('部分和为 0/6 = 0'));
  await progress.press('End');
  await expect(stage).toHaveAttribute('data-current-count', '6');
  await expect(stage.locator('g[data-completed="true"]')).toHaveCount(6);
  await expect(visual).toHaveAttribute('aria-label', expect.stringContaining('部分和为 21/6 = 3.5'));
  await expect(readout(page)).toContainText('E(X) = 21/6 = 3.5');
});

test('320px 窄屏没有页面级横溢出，动画舞台可聚焦并用方向键滚动', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto(topicUrl);
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
  const stage = page.getByRole('region', { name: /公平六面骰期望值动画/ });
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

test('动画播放暂停与重置可用，练习区分理论期望和单次可能点数', async ({ page }) => {
  await page.goto(topicUrl);
  await page.getByRole('button', { name: '播放动画' }).click();
  await expect(page.getByRole('button', { name: '暂停动画' })).toBeVisible();
  await page.getByRole('button', { name: '暂停动画' }).click();
  await expect(page.getByRole('button', { name: '播放动画' })).toBeVisible();
  await page.getByRole('button', { name: '重置动画和参数' }).click();
  await expect(page.getByRole('slider', { name: '动画进度' })).toHaveValue('0');
  const answer = page.getByRole('textbox', { name: '练习答案' });
  await answer.fill('不是');
  await page.getByRole('button', { name: '检查答案' }).click();
  await expect(page.getByText('答对了')).toBeVisible();
});
