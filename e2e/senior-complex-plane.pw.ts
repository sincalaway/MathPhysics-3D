import { expect, test, type Locator, type Page } from '@playwright/test';

const topicUrl = '/#/topic/senior-complex-plane';
const real = (page: Page) => page.getByRole('slider', { name: '实部 a' });
const imaginary = (page: Page) => page.getByRole('slider', { name: '虚部 b' });
const readout = (page: Page) => page.locator('.complex-plane-readout');

async function tabUntilFocused(page: Page, target: Locator): Promise<void> {
  for (let index = 0; index < 120; index += 1) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('复数平面动画区域不可达');
}

test('默认 3+4i 映射到复平面，显示共轭、实虚部和精确模长', async ({ page }) => {
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: '复数的代数形式与复平面', level: 1 })).toBeVisible();
  await expect(readout(page)).toContainText('z = 3+4i；z̄ = 3-4i');
  await expect(readout(page)).toContainText('实部 a = 3；虚部 b = 4');
  await expect(readout(page)).toContainText('|z| = 5');
  await expect(readout(page)).toContainText('一般复数');
  const svg = page.getByRole('img', { name: /z=3\+4i，共轭 3-4i；实部 3，虚部 4；模长 等于 5/ });
  await expect(svg).toBeVisible();
  await expect(svg.locator('text', { hasText: '实轴 Re' })).toBeVisible();
  await expect(svg.locator('text', { hasText: '虚轴 Im' })).toBeVisible();
  await expect(svg.locator('circle')).toHaveCount(3);
  await expect(real(page)).toHaveValue('3');
  await expect(imaginary(page)).toHaveValue('4');
});

test('实虚部滑块联动更新复数、镜像点与非整数近似模长', async ({ page }) => {
  await page.goto(topicUrl);
  await real(page).fill('-3');
  await imaginary(page).fill('-2');
  await expect(readout(page)).toContainText('z = -3-2i；z̄ = -3+2i');
  await expect(readout(page)).toContainText('实部 a = -3；虚部 b = -2');
  await expect(readout(page)).toContainText('|z| ≈ 3.606');
  await expect(page.getByRole('img', { name: /实部 -3，虚部 -2；模长 约 3\.606/ })).toBeVisible();
  await expect(page.getByText('z̄=-3+2i')).toBeVisible();
});

test('零复数、纯实数与纯虚数分类正确，b=0 时共轭点重合', async ({ page }) => {
  await page.goto(topicUrl);
  await real(page).fill('0');
  await imaginary(page).fill('0');
  await expect(readout(page)).toContainText('分类零');
  await expect(readout(page)).toContainText('z 与共轭点重合（b=0）');
  await expect(page.getByRole('img', { name: /分类 零；关于实轴镜像，z 与共轭点重合，因为 b=0/ })).toBeVisible();
  await expect(page.locator('.complex-plane-stage svg circle')).toHaveCount(2);

  await real(page).fill('-2');
  await expect(readout(page)).toContainText('z = -2；z̄ = -2');
  await expect(readout(page)).toContainText('分类纯实数');
  await expect(page.locator('.complex-plane-stage svg text', { hasText: 'z=z̄（b=0，点重合）' })).toBeVisible();

  await real(page).fill('0');
  await imaginary(page).fill('-3');
  await expect(readout(page)).toContainText('z = -3i；z̄ = 3i');
  await expect(readout(page)).toContainText('分类纯虚数');
  await expect(readout(page)).toContainText('虚部 b = -3');
});

test('320px 窄屏无页面横溢出，动画区域可聚焦并响应方向键', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 850 });
  await page.goto(topicUrl);
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);
  const stage = page.getByRole('region', { name: /复数平面动画，可横向滚动查看；聚焦后使用左右方向键/ });
  await tabUntilFocused(page, stage);
  await expect(stage).toBeFocused();
  const dimensions = await stage.evaluate((element) => ({ clientWidth: element.clientWidth, scrollWidth: element.scrollWidth }));
  expect(dimensions.scrollWidth).toBeGreaterThan(dimensions.clientWidth);
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);
  await page.keyboard.press('ArrowLeft');
  await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBe(0);

  const progress = page.getByRole('slider', { name: '动画进度' });
  await progress.fill('1');
  await expect(progress).toHaveValue('1');
  await expect(page.getByRole('button', { name: '播放动画' })).toBeVisible();
  await page.getByRole('button', { name: '重置动画和参数' }).click();
  await expect(progress).toHaveValue('0');
  await expect(real(page)).toHaveValue('3');
  await expect(imaginary(page)).toHaveValue('4');
});
