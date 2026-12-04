import { expect, test, type Locator, type Page } from '@playwright/test';

const topicUrl = '/#/topic/senior-elastic-collision-1d';

async function tabUntilFocused(page: Page, target: Locator): Promise<void> {
  for (let index = 0; index < 100; index += 1) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('目标控件在 Tab 顺序中不可达');
}

test('弹性碰撞主题共享控制器与参数滑块按预期 Tab 顺序且可键盘调节', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicUrl);

  const stage = page.getByRole('region', { name: /一维理想弹性碰撞状态对照图/ });
  await tabUntilFocused(page, stage);
  const play = page.getByRole('button', { name: '播放动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const speed = page.getByRole('combobox', { name: '播放速度' });
  const progress = page.getByRole('slider', { name: '动画进度' });
  const mass1 = page.getByRole('slider', { name: '物体 1 质量 m₁' });
  const mass2 = page.getByRole('slider', { name: '物体 2 质量 m₂' });
  const velocity1 = page.getByRole('slider', { name: '物体 1 碰前速度 u₁（+x 向右）' });
  const velocity2 = page.getByRole('slider', { name: '物体 2 碰前速度 u₂（+x 向右）' });

  for (const control of [play, reset, speed, progress, mass1, mass2, velocity1, velocity2]) {
    await page.keyboard.press('Tab');
    await expect(control).toBeFocused();
  }

  await mass1.focus();
  await expect(mass1).toHaveCSS('outline-style', 'solid');
  await expect(mass1).toHaveCSS('outline-width', '2px');
  await page.keyboard.press('ArrowRight');
  await expect(mass1).toHaveValue('2.5');

  await mass2.focus();
  await page.keyboard.press('ArrowRight');
  await expect(mass2).toHaveValue('3.5');

  await velocity1.focus();
  await page.keyboard.press('ArrowRight');
  await expect(velocity1).toHaveValue('6');

  await velocity2.focus();
  await page.keyboard.press('ArrowRight');
  await expect(velocity2).toHaveValue('0');

  await progress.focus();
  await page.keyboard.press('End');
  await expect(progress).toHaveValue('1');
  await expect(page.locator('.timeline-control output')).toHaveText('100%');
});

test('弹性碰撞主题播放和重置按钮响应 Enter 与 Space', async ({ page }) => {
  await page.goto(topicUrl);
  const play = page.getByRole('button', { name: '播放动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const mass1 = page.getByRole('slider', { name: '物体 1 质量 m₁' });
  const progress = page.getByRole('slider', { name: '动画进度' });

  await mass1.focus();
  await page.keyboard.press('ArrowRight');
  await expect(mass1).toHaveValue('2.5');
  await progress.focus();
  await page.keyboard.press('End');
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
  await expect(mass1).toHaveValue('2');
  await expect(page.getByRole('slider', { name: '物体 2 质量 m₂' })).toHaveValue('3');
  await expect(page.getByRole('slider', { name: '物体 1 碰前速度 u₁（+x 向右）' })).toHaveValue('5');
  await expect(page.getByRole('slider', { name: '物体 2 碰前速度 u₂（+x 向右）' })).toHaveValue('-1');
});

test('窄屏弹性碰撞示意图可通过 Tab 聚焦并用左右方向键横向查看', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(topicUrl);
  const stage = page.getByRole('region', { name: /一维理想弹性碰撞状态对照图/ });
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
