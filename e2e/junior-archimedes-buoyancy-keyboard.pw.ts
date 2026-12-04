import { expect, test, type Locator, type Page } from '@playwright/test';

const topicUrl = '/#/topic/junior-archimedes-buoyancy';
const title = '浮力与阿基米德原理';

async function tabUntilFocused(page: Page, target: Locator): Promise<void> {
  for (let index = 0; index < 100; index += 1) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('目标控件在 Tab 顺序中不可达');
}

test('浮力控件按实际 Tab 顺序可达，键盘调整浸入进度和参数并同步浮力读数', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();

  const play = page.getByRole('button', { name: '播放动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const speed = page.getByRole('combobox', { name: '播放速度' });
  const progress = page.getByRole('slider', { name: '动画进度' });
  const fluidDensity = page.getByRole('slider', { name: '液体密度 ρ液' });
  const objectVolume = page.getByRole('slider', { name: '物体完全浸没体积' });
  const readout = page.getByTestId('buoyancy-readout');

  await tabUntilFocused(page, play);
  await expect(play).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(reset).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(speed).toBeFocused();
  await page.keyboard.press('ArrowDown');
  await expect(speed).toHaveValue('1.5');
  await page.keyboard.press('Tab');
  await expect(progress).toBeFocused();
  await page.keyboard.press('End');
  await expect(progress).toHaveValue('1');
  await expect(page.locator('.timeline-control output')).toHaveText('100%');
  await expect(readout).toContainText('19.60 N');
  await page.keyboard.press('Tab');
  await expect(fluidDensity).toBeFocused();
  await page.keyboard.press('ArrowLeft');
  await expect(fluidDensity).toHaveValue('900');
  await expect(readout).toContainText('17.64 N');
  await page.keyboard.press('Tab');
  await expect(objectVolume).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(objectVolume).toHaveValue('2.5');
  await expect(readout).toContainText('22.05 N');
  await expect(page.getByRole('img', { name: /浸入 100%，排开液体体积 2\.50 升，浮力 22\.05 牛，排开液体重量 22\.05 牛/ })).toBeVisible();
});

test('浮力动画支持键盘播放、暂停和重置，并恢复进度与参数', async ({ page }) => {
  await page.goto(topicUrl);
  const play = page.getByRole('button', { name: '播放动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const progress = page.getByRole('slider', { name: '动画进度' });
  const fluidDensity = page.getByRole('slider', { name: '液体密度 ρ液' });
  const objectVolume = page.getByRole('slider', { name: '物体完全浸没体积' });

  await fluidDensity.press('ArrowRight');
  await objectVolume.press('ArrowLeft');
  await progress.press('End');
  await expect(progress).toHaveValue('1');
  await play.focus();
  await page.keyboard.press('Enter');
  const pause = page.getByRole('button', { name: '暂停动画' });
  await expect(pause).toBeFocused();
  await expect(page.getByText('演示进行中')).toBeVisible();
  await page.keyboard.press('Space');
  await expect(play).toBeFocused();
  await expect(page.getByText('准备就绪')).toBeVisible();

  await reset.focus();
  await page.keyboard.press('Enter');
  await expect(progress).toHaveValue('0');
  await expect(page.locator('.timeline-control output')).toHaveText('0%');
  await expect(fluidDensity).toHaveValue('1000');
  await expect(objectVolume).toHaveValue('2');
  await expect(page.getByTestId('buoyancy-readout')).toContainText('0.00 N');
});

test('320px 窄屏浮力图按实际实现不增加 Tab 停靠点且页面无横向溢出', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  const image = page.getByRole('img', { name: /阿基米德原理示意/ });
  await expect(image).toBeVisible();
  await expect(image).not.toHaveAttribute('tabindex');
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);

  const play = page.getByRole('button', { name: '播放动画' });
  const controls = [
    page.getByRole('button', { name: '重置动画和参数' }),
    page.getByRole('combobox', { name: '播放速度' }),
    page.getByRole('slider', { name: '动画进度' }),
    page.getByRole('slider', { name: '液体密度 ρ液' }),
    page.getByRole('slider', { name: '物体完全浸没体积' }),
  ];
  await tabUntilFocused(page, play);
  for (const control of controls) {
    await page.keyboard.press('Tab');
    await expect(control).toBeFocused();
  }
});
