import { expect, test, type Locator, type Page } from '@playwright/test';

const topicUrl = '/#/topic/junior-liquid-pressure';
const title = '液体内部压强与深度关系';

async function tabUntilFocused(page: Page, target: Locator): Promise<void> {
  for (let index = 0; index < 100; index += 1) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('目标控件在 Tab 顺序中不可达');
}

test('液体压强控件按实际 Tab 顺序可达，键盘调整进度和参数并联动压强读数', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByText('草稿 · 尚未学科审核')).toBeVisible();

  const play = page.getByRole('button', { name: '播放动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const speed = page.getByRole('combobox', { name: '播放速度' });
  const progress = page.getByRole('slider', { name: '动画进度' });
  const liquidDensity = page.getByRole('slider', { name: '液体密度 ρ' });
  const depth = page.getByRole('slider', { name: '目标深度 h' });
  const readout = page.getByTestId('liquid-pressure-readout');

  await tabUntilFocused(page, play);
  await expect(play).toBeFocused();
  await expect(play).toHaveCSS('outline-style', 'solid');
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
  await expect(readout).toContainText('5.00 m');
  await expect(readout).toContainText('49,000 Pa');

  await page.keyboard.press('Tab');
  await expect(liquidDensity).toBeFocused();
  await page.keyboard.press('ArrowRight');
  await expect(liquidDensity).toHaveValue('1100');
  await expect(readout).toContainText('53,900 Pa');
  await page.keyboard.press('Tab');
  await expect(depth).toBeFocused();
  await page.keyboard.press('ArrowLeft');
  await expect(depth).toHaveValue('4.5');
  await expect(readout).toContainText('48,510 Pa');
});

test('液体压强动画支持键盘播放、暂停和重置，并恢复进度与参数', async ({ page }) => {
  await page.goto(topicUrl);
  const play = page.getByRole('button', { name: '播放动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const progress = page.getByRole('slider', { name: '动画进度' });
  const liquidDensity = page.getByRole('slider', { name: '液体密度 ρ' });
  const depth = page.getByRole('slider', { name: '目标深度 h' });

  await liquidDensity.press('ArrowRight');
  await depth.press('ArrowLeft');
  await progress.press('End');
  await expect(page.getByTestId('liquid-pressure-readout')).toContainText('48,510 Pa');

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
  await expect(liquidDensity).toHaveValue('1000');
  await expect(depth).toHaveValue('5');
  await expect(page.getByTestId('liquid-pressure-readout')).toContainText('0.00 m');
  await expect(page.getByTestId('liquid-pressure-readout')).toContainText('0 Pa');
});

test('320px 窄屏液体压强图保留可见边界、无横向溢出且控件仍按 Tab 顺序可达', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  await expect(page.getByRole('img', { name: /液体压强示意/ })).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);

  const play = page.getByRole('button', { name: '播放动画' });
  const controls = [
    page.getByRole('button', { name: '重置动画和参数' }),
    page.getByRole('combobox', { name: '播放速度' }),
    page.getByRole('slider', { name: '动画进度' }),
    page.getByRole('slider', { name: '液体密度 ρ' }),
    page.getByRole('slider', { name: '目标深度 h' }),
  ];

  await tabUntilFocused(page, play);
  for (const control of controls) {
    await page.keyboard.press('Tab');
    await expect(control).toBeFocused();
  }
});
