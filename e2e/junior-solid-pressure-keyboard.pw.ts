import { expect, test, type Locator, type Page } from '@playwright/test';

const topicUrl = '/#/topic/junior-solid-pressure';
const title = '固体压强与受力面积';

async function tabUntilFocused(page: Page, target: Locator): Promise<void> {
  for (let index = 0; index < 100; index += 1) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('目标控件在 Tab 顺序中不可达');
}

test('320px 窄屏固体压强图可键盘横移，控件焦点顺序与压强读数联动正常', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);

  const region = page.getByRole('region', { name: /左右方向键横向查看/ });
  const play = page.getByRole('button', { name: '播放动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const speed = page.getByRole('combobox', { name: '播放速度' });
  const progress = page.getByRole('slider', { name: '动画进度' });
  const normalForce = page.getByRole('slider', { name: '垂直压力 F⊥' });
  const contactArea = page.getByRole('slider', { name: '接触面积 S' });
  const readout = page.getByTestId('solid-pressure-readout');

  await tabUntilFocused(page, region);
  await expect(region).toBeFocused();
  await expect(region).toHaveCSS('outline-style', 'solid');
  await expect(region.locator('svg')).not.toHaveAttribute('tabindex');
  const dimensions = await region.evaluate((element) => ({ clientWidth: element.clientWidth, scrollWidth: element.scrollWidth }));
  expect(dimensions.scrollWidth).toBeGreaterThan(dimensions.clientWidth);
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => region.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);

  for (const control of [play, reset, speed, progress, normalForce, contactArea]) {
    await page.keyboard.press('Tab');
    await expect(control).toBeFocused();
    await expect(control).toHaveCSS('outline-style', 'solid');
  }

  await normalForce.press('ArrowRight');
  await expect(normalForce).toHaveValue('70');
  await contactArea.press('ArrowRight');
  await expect(contactArea).toHaveValue('30');
  await expect(readout).toContainText('23,333 Pa');
  await expect(page.getByRole('img', { name: /垂直压力 70 牛，实际接触面积 30 平方厘米.*平均压强 23,333 帕.*面积加倍后，平均压强为 11,667 帕/ })).toBeVisible();
});

test('固体压强控制器可用键盘播放暂停与重置，恢复默认参数、进度和读数', async ({ page }) => {
  await page.goto(topicUrl);
  const play = page.getByRole('button', { name: '播放动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const speed = page.getByRole('combobox', { name: '播放速度' });
  const progress = page.getByRole('slider', { name: '动画进度' });
  const normalForce = page.getByRole('slider', { name: '垂直压力 F⊥' });
  const contactArea = page.getByRole('slider', { name: '接触面积 S' });
  const readout = page.getByTestId('solid-pressure-readout');

  await play.focus();
  await page.keyboard.press('Enter');
  const pause = page.getByRole('button', { name: '暂停动画' });
  await expect(pause).toBeFocused();
  await expect(page.getByText('演示进行中')).toBeVisible();
  await page.keyboard.press('Space');
  await expect(play).toBeFocused();
  await expect(page.getByText('准备就绪')).toBeVisible();

  await speed.press('ArrowDown');
  await normalForce.press('ArrowRight');
  await progress.press('End');
  await expect(speed).toHaveValue('1.5');
  await expect(normalForce).toHaveValue('70');
  await expect(contactArea).toHaveValue('20');
  await expect(page.getByTestId('solid-pressure-step')).toContainText('讲解步骤 3/3');
  await expect(readout).toContainText('35,000 Pa');

  await reset.focus();
  await page.keyboard.press('Enter');
  await expect(progress).toHaveValue('0');
  await expect(page.locator('.timeline-control output')).toHaveText('0%');
  await expect(speed).toHaveValue('1');
  await expect(normalForce).toHaveValue('60');
  await expect(contactArea).toHaveValue('20');
  await expect(page.getByTestId('solid-pressure-step')).toContainText('讲解步骤 1/3');
  await expect(readout).toContainText('30,000 Pa');
});
