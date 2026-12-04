import { expect, test, type Locator, type Page } from '@playwright/test';

const topicUrl = '/#/topic/junior-lever-balance';
const title = '杠杆平衡条件与力臂';

async function tabUntilFocused(page: Page, target: Locator): Promise<void> {
  for (let index = 0; index < 100; index += 1) {
    if (await target.evaluate((element) => element === document.activeElement)) return;
    await page.keyboard.press('Tab');
  }
  throw new Error('目标控件在 Tab 顺序中不可达');
}

test('320px 窄屏中杠杆控件按实际 Tab 顺序可达，焦点可见且参数键盘操作联动读数', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(topicUrl);
  await expect(page.getByRole('heading', { name: title, level: 1 })).toBeVisible();
  expect(await page.locator('body').evaluate((element) => element.scrollWidth)).toBeLessThanOrEqual(320);

  const stage = page.getByRole('region', { name: '杠杆平衡示意图，可横向滚动查看；聚焦后使用左右方向键' });
  const play = page.getByRole('button', { name: '播放动画' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });
  const speed = page.locator('.speed-control select');
  const progress = page.getByRole('slider', { name: '动画进度' });
  const leftForce = page.getByRole('slider', { name: '左侧向下力 F₁' });
  const leftArm = page.getByRole('slider', { name: '左侧力臂 l₁' });
  const rightForce = page.getByRole('slider', { name: '右侧向下力 F₂' });
  const rightArm = page.getByRole('slider', { name: '右侧力臂 l₂' });

  await tabUntilFocused(page, stage);
  await expect(stage).toBeFocused();
  await expect(stage).toHaveCSS('outline-style', 'solid');
  const dimensions = await stage.evaluate((element) => ({ clientWidth: element.clientWidth, scrollWidth: element.scrollWidth }));
  expect(dimensions.scrollWidth).toBeGreaterThan(dimensions.clientWidth);
  await page.keyboard.press('ArrowRight');
  await expect.poll(() => stage.evaluate((element) => element.scrollLeft)).toBeGreaterThan(0);

  for (const control of [play, reset, speed, progress, leftForce, leftArm, rightForce, rightArm]) {
    await page.keyboard.press('Tab');
    await expect(control).toBeFocused();
  }
  await leftForce.focus();
  await expect(leftForce).toHaveCSS('outline-style', 'solid');
  await leftForce.press('ArrowRight');
  await expect(leftForce).toHaveValue('25');
  await expect(page.getByTestId('lever-balance-readout')).toContainText('37.5 N·m');
  await expect(page.getByTestId('lever-balance-readout')).toContainText('+7.5 N·m');

  await rightArm.press('ArrowRight');
  await expect(rightArm).toHaveValue('1.5');
  await expect(page.getByTestId('lever-balance-readout')).toContainText('45 N·m');
  await expect(page.getByTestId('lever-balance-readout')).toContainText('-7.5 N·m');
});

test('杠杆动画播放、暂停和重置可由键盘激活并恢复默认参数与进度', async ({ page }) => {
  await page.goto(topicUrl);
  const play = page.getByRole('button', { name: '播放动画' });
  const progress = page.getByRole('slider', { name: '动画进度' });
  const leftForce = page.getByRole('slider', { name: '左侧向下力 F₁' });
  const reset = page.getByRole('button', { name: '重置动画和参数' });

  await play.focus();
  await page.keyboard.press('Enter');
  const pause = page.getByRole('button', { name: '暂停动画' });
  await expect(pause).toBeFocused();
  await expect(page.getByText('演示进行中')).toBeVisible();
  await page.keyboard.press('Space');
  await expect(play).toBeFocused();
  await expect(page.getByText('准备就绪')).toBeVisible();

  await leftForce.focus();
  await leftForce.press('ArrowRight');
  await progress.press('End');
  await expect(leftForce).toHaveValue('25');
  await expect(progress).toHaveValue('1');
  await reset.focus();
  await page.keyboard.press('Enter');
  await expect(progress).toHaveValue('0');
  await expect(page.locator('.timeline-control output')).toHaveText('0%');
  await expect(leftForce).toHaveValue('20');
  await expect(page.getByTestId('lever-balance-readout')).toContainText('0 N·m');
});
