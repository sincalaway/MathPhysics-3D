import { expect, test, type Locator, type Page } from '@playwright/test';

const topicUrl = '/#/topic/senior-plane-vector-dot-product';
const params = (page: Page) => [
  page.getByRole('slider', { name: 'u 的横分量 a' }),
  page.getByRole('slider', { name: 'u 的纵分量 b' }),
  page.getByRole('slider', { name: 'v 的横分量 c' }),
  page.getByRole('slider', { name: 'v 的纵分量 d' }),
];
async function tabUntilFocused(page: Page, target: Locator): Promise<void> {
  for (let index = 0; index < 120; index += 1) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('数量积动画区域不可达');
}

test('默认正交示例、分量读数与 SVG 同步', async ({ page }) => {
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: '平面向量坐标与数量积', level: 1 })).toBeVisible();
  await expect(page.locator('.plane-vector-dot-readout')).toContainText('u·v = 3×-2 + 2×3 = 0');
  await expect(page.locator('.plane-vector-dot-readout')).toContainText('θ = 90°');
  await expect(page.locator('svg[role="img"]')).toHaveAttribute('aria-label', /点积 0；夹角 = 90°；点积为 0，两个非零向量垂直/);
  const uArrow = page.locator('svg line[marker-end="url(#plane-vector-arrow-u)"]');
  const vArrow = page.locator('svg line[marker-end="url(#plane-vector-arrow-v)"]');
  await expect(uArrow).toHaveAttribute('x2', '441');
  await expect(uArrow).toHaveAttribute('y2', '161');
  await expect(vArrow).toHaveAttribute('x2', '306');
  await expect(vArrow).toHaveAttribute('y2', '134');
});

test('正负点积、同向反向、正交和零向量边界', async ({ page }) => {
  await page.goto(topicUrl);
  const [ux, uy, vx, vy] = params(page);
  await ux.fill('1'); await uy.fill('0'); await vx.fill('2'); await vy.fill('0');
  await expect(page.locator('.plane-vector-dot-readout')).toContainText('θ = 0°');
  await expect(page.locator('.plane-vector-dot-readout')).toContainText('两个非零向量同向');
  await vx.fill('-2');
  await expect(page.locator('.plane-vector-dot-readout')).toContainText('θ = 180°');
  await expect(page.locator('.plane-vector-dot-readout')).toContainText('两个非零向量反向');
  await ux.fill('0'); await uy.fill('0'); await vx.fill('2'); await vy.fill('0');
  await expect(page.locator('.plane-vector-dot-readout')).toContainText('θ 未定义');
  await expect(page.locator('.plane-vector-dot-readout')).toContainText('不能判定垂直');
  await ux.fill('3'); await uy.fill('2'); await vx.fill('-2'); await vy.fill('3');
  await expect(page.locator('.plane-vector-dot-readout')).toContainText('两个非零向量垂直');
});

test('真实键盘、播放暂停重置与 320px 窄屏', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto(topicUrl);
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
  const stage = page.getByRole('region', { name: /平面向量数量积图/ });
  await tabUntilFocused(page, stage);
  await expect(stage).toBeFocused();
  const dimensions = await stage.evaluate((element) => ({ clientWidth: element.clientWidth, scrollWidth: element.scrollWidth }));
  expect(dimensions.scrollWidth).toBeGreaterThan(dimensions.clientWidth);
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
  await page.keyboard.press('ArrowLeft');
  await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBe(0);
  const play = page.getByRole('button', { name: '播放动画' });
  const pause = page.getByRole('button', { name: '暂停动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  await play.focus(); await page.keyboard.press('Enter');
  await expect(pause).toBeVisible();
  await page.keyboard.press('Enter');
  await expect(play).toBeVisible();
  await page.getByRole('slider', { name: '动画进度' }).fill('1');
  const [ux] = params(page);
  await ux.focus(); await page.keyboard.press('End');
  await expect(ux).toHaveValue('5');
  await page.keyboard.press('Home');
  await expect(ux).toHaveValue('-5');
  await reset.focus(); await page.keyboard.press('Enter');
  await expect(page.getByRole('slider', { name: 'u 的横分量 a' })).toHaveValue('3');
  await expect(page.getByRole('slider', { name: '动画进度' })).toHaveValue('0');
});

test('非整数长度与角度显示约、0°/180°分类及零向量无箭头', async ({ page }) => {
  await page.goto(topicUrl);
  const [ux, uy, vx, vy] = params(page);
  await ux.fill('1'); await uy.fill('1'); await vx.fill('1'); await vy.fill('0');
  await expect(page.locator('.plane-vector-dot-readout')).toContainText('|u|≈ 1.414');
  await expect(page.locator('.plane-vector-dot-readout')).toContainText('θ ≈ 45°');
  await expect(page.locator('svg[role="img"]')).toHaveAttribute('aria-label', /夹角 约 45°/);
  await expect(page.locator('.plane-vector-dot-readout')).toContainText('点积为正，夹角为锐角');
  await ux.fill('1'); await uy.fill('0'); await vx.fill('2'); await vy.fill('0');
  await expect(page.locator('.plane-vector-dot-readout')).toContainText('两个非零向量同向');
  await vx.fill('-2');
  await expect(page.locator('.plane-vector-dot-readout')).toContainText('两个非零向量反向');
  await ux.fill('0'); await uy.fill('0');
  await expect(page.locator('.plane-vector-dot-readout')).toContainText('θ 未定义');
  await expect(page.locator('svg[role="img"] line[marker-end]')).toHaveCount(1);
});
