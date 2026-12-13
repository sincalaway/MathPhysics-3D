import { expect, test, type Locator, type Page } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const topicUrl = '/#/topic/senior-hyperbola-eccentricity';
const readout = (page: Page) => page.locator('.hyperbola-eccentricity-readout');
const major = (page: Page) => page.getByRole('slider', { name: '半实轴 a' });
const ratio = (page: Page) => page.getByRole('slider', { name: '目标半共轭轴比 b/a' });
const progress = (page: Page) => page.getByRole('slider', { name: '动画进度' });

async function tabUntilFocused(page: Page, target: Locator): Promise<void> {
  for (let index = 0; index < 120; index += 1) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('双曲线离心率动画区域不可达');
}

test('首页统计更新到120项，专题存在且保持草稿未审核', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: '双曲线离心率与半轴比关系', level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
});

test('完成播放后显示 e=c/a=√(1+(b/a)²)>1 与反向关系', async ({ page }) => {
  await page.goto(topicUrl);
  await progress(page).fill('1');
  await expect(readout(page)).toContainText('x²/9 − y²/14.063 = 1');
  await expect(readout(page)).toContainText('a=3，b=3.75，c=4.802');
  await expect(readout(page)).toContainText('b/a=1.250');
  await expect(readout(page)).toContainText('e=c/a=1.601（始终大于 1）');
  await expect(readout(page)).toContainText('b/a=√(e²−1)');
  await expect(page.getByRole('img', { name: /e=c\/a=1\.601，大于 1/ })).toBeVisible();
});

test('水平与竖直实轴切换只交换标准方程变量，不改变 e', async ({ page }) => {
  await page.goto(topicUrl);
  await progress(page).fill('1');
  await page.getByRole('button', { name: '竖直实轴' }).click();
  await expect(readout(page)).toContainText('y²/9 − x²/14.063 = 1');
  await expect(readout(page)).toContainText('e=c/a=1.601（始终大于 1）');
  await page.getByRole('button', { name: '水平实轴' }).click();
  await expect(readout(page)).toContainText('x²/9 − y²/14.063 = 1');
});

test('改变 b/a 改变 e，按比例缩放 a 不改变 e', async ({ page }) => {
  await page.goto(topicUrl);
  await progress(page).fill('1');
  await ratio(page).fill('1.5');
  await expect(readout(page)).toContainText('b/a=1.500');
  await expect(readout(page)).toContainText('e=c/a=1.803（始终大于 1）');
  await major(page).fill('4');
  await expect(readout(page)).toContainText('a=4，b=6，c=7.211');
  await expect(readout(page)).toContainText('e=c/a=1.803（始终大于 1）');
});

test('默认目标比低于1仍为合法双曲线，且所有非退化状态 e>1', async ({ page }) => {
  await page.goto(topicUrl);
  await ratio(page).fill('0.5');
  await progress(page).fill('1');
  await expect(readout(page)).toContainText('b/a=0.500');
  await expect(readout(page)).toContainText('e=c/a=1.118（始终大于 1）');
});

test('320px 窄屏不产生页面横溢出，动画可键盘访问并能播放、重置', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 860 });
  await page.goto(topicUrl);
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
  const stage = page.getByRole('region', { name: /双曲线离心率与半轴比动画/ });
  await tabUntilFocused(page, stage);
  await expect(stage).toBeFocused();
  expect(await stage.evaluate((element) => element.scrollWidth)).toBeGreaterThan(await stage.evaluate((element) => element.clientWidth));
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
  await page.keyboard.press('ArrowLeft');
  await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBe(0);
  const play = page.getByRole('button', { name: '播放动画' });
  await play.focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('button', { name: '暂停动画' })).toBeVisible();
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  await reset.focus();
  await page.keyboard.press('Enter');
  await expect(major(page)).toHaveValue('3');
  await expect(ratio(page)).toHaveValue('1.25');
  await expect(page.getByRole('button', { name: '水平实轴' })).toHaveAttribute('aria-pressed', 'true');
  await expect(progress(page)).toHaveValue('0');
});
