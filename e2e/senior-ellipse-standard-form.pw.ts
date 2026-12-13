import { expect, test, type Locator, type Page } from '@playwright/test';
import { COURSE_TOTAL_COUNT } from './test-baselines';

const topicUrl = '/#/topic/senior-ellipse-standard-form';
const readout = (page: Page) => page.locator('.ellipse-standard-readout');
const minor = (page: Page) => page.getByRole('slider', { name: '短半轴 b' });

async function tabUntilFocused(page: Page, target: Locator): Promise<void> {
  for (let index = 0; index < 120; index += 1) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('椭圆动画区域不可达');
}

test('首页计数更新到 96 条且能进入椭圆标准方程草稿', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('.hero-stat').filter({ hasText: '结构化知识点' }).locator('strong')).toHaveText(String(COURSE_TOTAL_COUNT));
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: '椭圆标准方程与焦点', level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();
});

test('默认椭圆标准式、焦点与距离和同步呈现', async ({ page }) => {
  await page.goto(topicUrl);
  await expect(readout(page)).toContainText('x²/25 + y²/9 = 1');
  await expect(readout(page)).toContainText('F₁=(-4,0)，F₂=(4,0)；c = 4');
  await expect(readout(page)).toContainText('PF₁+PF₂ ≈ 10；理论值 2a=10');
  await expect(page.getByRole('img', { name: /水平椭圆，a=5，b=3，c = 4/ })).toBeVisible();
});

test('短半轴和长轴方向切换更新到竖直方程与 y 轴焦点', async ({ page }) => {
  await page.goto(topicUrl);
  await minor(page).fill('4');
  await expect(readout(page)).toContainText('x²/25 + y²/16 = 1');
  await expect(readout(page)).toContainText('F₁=(-3,0)，F₂=(3,0)');
  await page.getByRole('button', { name: '竖直长轴' }).click();
  await expect(readout(page)).toContainText('x²/16 + y²/25 = 1');
  await expect(readout(page)).toContainText('F₁=(0,-3)，F₂=(0,3)');
  await expect(page.getByRole('img', { name: /竖直椭圆.*x²\/16 \+ y²\/25 = 1/ })).toBeVisible();
});

test('圆边界 b=a 显示重合焦点，并不重复绘制焦点', async ({ page }) => {
  await page.goto(topicUrl);
  await minor(page).fill('5');
  await expect(readout(page)).toContainText('x²/25 + y²/25 = 1');
  await expect(readout(page)).toContainText('F₁=F₂=O=(0,0)；c = 0');
  await expect(page.locator('.ellipse-focus')).toHaveCount(1);
  await expect(page.locator('svg[role="img"]')).toHaveAttribute('aria-label', /这是圆，两个焦点重合/);
});

test('最小短半轴在两种方向下显示正确焦点和短轴端点标签', async ({ page }) => {
  await page.goto(topicUrl);
  await minor(page).fill('1');
  await expect(readout(page)).toContainText('F₁=(-4.899,0)，F₂=(4.899,0)');
  await expect(page.locator('svg[role="img"]')).toHaveAttribute('aria-label', /水平椭圆，a=5，b=1，c ≈ 4\.899/);
  const shortAxisLabel = page.locator('svg[role="img"] text').filter({ hasText: '短轴端点' });
  await expect(shortAxisLabel).toHaveAttribute('x', '368');
  await expect(shortAxisLabel).toHaveAttribute('y', '172');
  await page.getByRole('button', { name: '竖直长轴' }).click();
  await expect(readout(page)).toContainText('F₁=(0,-4.899)，F₂=(0,4.899)');
  await expect(shortAxisLabel).toHaveAttribute('x', '398');
  await expect(shortAxisLabel).toHaveAttribute('y', '202');
});

test('320px 窄屏无页面横溢出，键盘可横移、播放并重置全部参数', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto(topicUrl);
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
  const stage = page.getByRole('region', { name: /椭圆标准方程与焦点动画/ });
  await tabUntilFocused(page, stage);
  await expect(stage).toBeFocused();
  expect(await stage.evaluate((element) => element.scrollWidth)).toBeGreaterThan(await stage.evaluate((element) => element.clientWidth));
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
  await page.keyboard.press('ArrowLeft');
  await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBe(0);
  await page.getByRole('button', { name: '竖直长轴' }).click();
  await minor(page).fill('5');
  await page.getByRole('slider', { name: '动画进度' }).fill('1');
  const play = page.getByRole('button', { name: '播放动画' });
  await play.focus();
  await page.keyboard.press('Enter');
  await expect(page.getByRole('button', { name: '暂停动画' })).toBeVisible();
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  await reset.focus();
  await page.keyboard.press('Enter');
  await expect(minor(page)).toHaveValue('3');
  await expect(page.getByRole('button', { name: '水平长轴' })).toHaveAttribute('aria-pressed', 'true');
  await expect(page.getByRole('slider', { name: '动画进度' })).toHaveValue('0');
});
