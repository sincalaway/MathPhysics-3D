import { expect, test, type Locator, type Page } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const topicUrl = '/#/topic/senior-hyperbola-standard-form';
const readout = (page: Page) => page.locator('.hyperbola-standard-readout');
const major = (page: Page) => page.getByRole('slider', { name: '半实轴 a' });
const conjugate = (page: Page) => page.getByRole('slider', { name: '半共轭轴 b' });

async function tabUntilFocused(page: Page, target: Locator): Promise<void> {
  for (let index = 0; index < 120; index += 1) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('双曲线动画区域不可达');
}

test('首页计数更新到 96 条且能进入双曲线标准方程草稿', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: '双曲线标准方程与焦点', level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
});

test('默认水平标准式显示 3-4-5 焦点、渐近线与距离差', async ({ page }) => {
  await page.goto(topicUrl);
  await expect(readout(page)).toContainText('x²/9 − y²/16 = 1');
  await expect(readout(page)).toContainText('F₁=(−5,0)，F₂=(5,0)；中心到焦点距离 c = 5');
  await expect(readout(page)).toContainText('y = ±(4/3)x');
  await expect(readout(page)).toContainText('|PF₁−PF₂| ≈ 6；理论值 2a=6');
  await expect(page.getByRole('img', { name: /水平实轴双曲线.*F₁=\(−5,0\)，F₂=\(5,0\)/ })).toBeVisible();
});

test('切换竖直实轴后更新方程、y轴焦点与渐近线斜率', async ({ page }) => {
  await page.goto(topicUrl);
  await page.getByRole('button', { name: '竖直实轴' }).click();
  await expect(readout(page)).toContainText('y²/9 − x²/16 = 1');
  await expect(readout(page)).toContainText('F₁=(0,−5)，F₂=(0,5)');
  await expect(readout(page)).toContainText('y = ±(3/4)x');
  await expect(page.getByRole('img', { name: /竖直实轴双曲线.*渐近线 y = ±\(3\/4\)x/ })).toBeVisible();
});

test('选择另一支后分支标签与当前点方向同步，焦点距离差不变', async ({ page }) => {
  await page.goto(topicUrl);
  await page.getByRole('slider', { name: '动画进度' }).fill('0.5');
  const point = page.locator('.hyperbola-moving-point');
  await expect(point).toHaveAttribute('cx', '432');
  await page.getByRole('button', { name: '左／下支' }).click();
  await expect(point).toHaveAttribute('cx', '288');
  await expect(page.getByRole('img', { name: /左支.*焦点距离差/ })).toBeVisible();
  await expect(readout(page)).toContainText('|PF₁−PF₂| ≈ 6；理论值 2a=6');
});

test('a 与 b 可独立取值，不错误施加椭圆式大小约束', async ({ page }) => {
  await page.goto(topicUrl);
  await major(page).fill('5');
  await conjugate(page).fill('1');
  await expect(readout(page)).toContainText('x²/25 − y²/1 = 1');
  await expect(readout(page)).toContainText('c ≈ 5.099');
  await expect(readout(page)).toContainText('理论值 2a=10');
  await major(page).fill('1');
  await conjugate(page).fill('5');
  await page.getByRole('button', { name: '竖直实轴' }).click();
  await expect(readout(page)).toContainText('y²/1 − x²/25 = 1');
  await expect(readout(page)).toContainText('c ≈ 5.099');
  await expect(readout(page)).toContainText('y = ±(1/5)x');
});

test('320px 窄屏无页面横溢出，可键盘横移、播放并重置方向和半轴', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto(topicUrl);
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
  const stage = page.getByRole('region', { name: /双曲线标准方程与焦点动画/ });
  await tabUntilFocused(page, stage);
  await expect(stage).toBeFocused();
  expect(await stage.evaluate((element) => element.scrollWidth)).toBeGreaterThan(await stage.evaluate((element) => element.clientWidth));
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
  await page.keyboard.press('ArrowLeft');
  await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBe(0);
  await page.getByRole('button', { name: '竖直实轴' }).click();
  await major(page).fill('5');
  await page.getByRole('slider', { name: '动画进度' }).fill('0.5');
  const play = page.getByRole('button', { name: '播放动画' });
  await play.focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('button', { name: '暂停动画' })).toBeVisible();
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  await reset.focus();
  await page.keyboard.press('Enter');
  await expect(major(page)).toHaveValue('3');
  await expect(conjugate(page)).toHaveValue('4');
  await expect(page.getByRole('button', { name: '水平实轴' })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByRole('button', { name: '右／上支' })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByRole('slider', { name: '动画进度' })).toHaveValue('0');
});
